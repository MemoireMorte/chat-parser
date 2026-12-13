# chat-parser — Project Reference

Personal Twitch streaming tool. Runs on a homelab via Docker/CasaOS (`http://<server-ip>:3000`), or locally with `npm run dev` (`http://localhost:5173`).

## Stack
- **SvelteKit** (Svelte 5 runes) + **TypeScript**, built with `adapter-node`
- **Tailwind v4** with custom CSS design tokens (`@theme` in `src/routes/layout.css`)
- **No database** — JSON files in `data/` are the persistence layer
- **npm**

## Project structure
```
data/                      # Persisted state (mounted as a volume at /app/data in Docker)
  commands.json            # Commands (source of truth)
  ignored.json             # Ignored usernames (lowercase)
  alerts.json              # Sub alert config: { subSound, subVolume, subEnabled }
  settings.json            # Toggles: { commandsEnabled, discordEnabled }
  media/                   # Uploaded sound files (served via /api/media/[filename])
src/
  app.html                 # HTML shell (<html lang="%lang%">)
  hooks.server.ts          # Reads the `lang` cookie into locals.locale, fills %lang%
  lib/
    components/
      ChatPanel.svelte     # Connection, live matches, URL detection, sub alerts, Discord toggle
      CommandsPanel.svelte # Command CRUD + built-in !commands toggle
      MediaPanel.svelte    # Upload / rename / delete sounds, create command from a sound
    twitch/
      auth.ts              # Twitch OAuth implicit flow helpers (token, username, userId in localStorage)
      chatParser.ts        # TwitchChatParser class (IRC over WebSocket) + types
    i18n/
      en.ts                # English messages (reference dictionary, defines the keys)
      fr.ts                # French messages (typed against en.ts — a missing key fails type checking)
      index.ts             # Locales, translate()/translatePlural() — usable on the server
      locale.svelte.ts     # Reactive current locale, t()/tp(), setLocale() (writes the cookie)
    server/
      remote.ts            # In-memory pub/sub relaying /remote presses to open main pages
  routes/
    layout.css             # Tailwind @theme design tokens
    +layout.server.ts      # Passes locals.locale to the client
    +layout.svelte         # Root layout, calls initLocale()
    +page.server.ts        # SSR load: commands, media list, ignored, alerts, settings, hasDiscord
    +page.svelte           # Main page (3 columns: Chat / Commands / Media), listens to /api/remote
    remote/
      +page.server.ts      # Loads enabled sound command triggers
      +page.svelte         # Phone page: one button per sound command
    api/
      commands/+server.ts  # GET / POST (full replace) commands.json
      ignored/+server.ts   # GET / POST (add) / DELETE (remove) a username
      alerts/+server.ts    # GET / POST (merge) alerts.json
      settings/+server.ts  # GET / POST (merge) settings.json
      discord/+server.ts   # POST — forwards a detected URL to DISCORD_WEBHOOK_URL
      remote/+server.ts    # GET ?play=<trigger> (Stream Deck) or POST { trigger } → { listeners }; plain GET = SSE stream for the main page
      media/
        +server.ts         # GET list, POST upload
        [filename]/
          +server.ts       # GET serve (MIME via mrmime), PATCH rename (updates commands), DELETE (409 if used)
Dockerfile                 # Multi-stage node:lts-alpine build, runs `node build` on port 3000
entrypoint.sh              # Creates data/media and default JSON files if missing
docker-compose.yml         # CasaOS app (image ghcr.io/memoiremorte/chat-parser:latest)
docker-compose.dev.yml     # Local build from source, reads .env
.github/workflows/docker.yml  # Builds & pushes amd64/arm64 image to GHCR on push to main
```

## Core types (`src/lib/twitch/chatParser.ts`)
```ts
interface Command {
  trigger: string;    // matched as !<trigger> in chat
  type: 'message' | 'sound';
  cooldown: number;   // seconds between triggers
  content: string;    // message text or media filename
  enabled: boolean;
  permission: 'everyone' | 'moderator' | 'broadcaster';
  volume?: number;    // 0–1, sound commands only (defaults to 1 on load)
}
type RuntimeCommand = Command & { id: string }; // id never persisted
type UserRole = 'broadcaster' | 'moderator' | 'viewer';
type SubEventType = 'sub' | 'resub' | 'subgift' | 'anonsubgift' | 'submysterygift';
```
Other types: `ChatMessage`, `CommandMatch`, `UrlMatch`, `SubEvent`.

## Features
- **Commands** — sound (played in the browser) or message (sent to chat, requires login), with cooldown and permission level
- **Built-in `!commands`** — derived in `+page.svelte` (id `__built-in-commands__`), lists enabled `everyone` commands; mods/broadcaster also get a whisper listing moderator-only commands. Toggled by `settings.commandsEnabled`
- **URL detection** — only active when `DISCORD_WEBHOOK_URL` is set; forwarding can be toggled with `settings.discordEnabled`
- **Sub alerts** — `USERNOTICE` events play `alerts.subSound` at `alerts.subVolume` when `alerts.subEnabled`
- **URL dedup** — a link already forwarded to Discord is not forwarded again while the page stays open (normalized: host case, trailing slash, #fragment)
- **Sub alert cooldown** — the sub sound plays at most once every 2 s, so gift bombs don't stack it
- **Ignore list** — ignored users can't trigger commands or URL detection
- **Remote (`/remote`)** — phone-friendly page listing enabled sound commands; a press is POSTed to `/api/remote` and relayed via SSE to every open main page, which plays the sound at the command's volume. Bypasses cooldown and permissions; the list is loaded once (reload after adding a command)
- **Stream Deck** — Website action in background mode on `/api/remote?play=<trigger>`; unknown or disabled triggers get a 404 listing the available ones

## Languages (i18n)
- English (default) and French. The `lang` cookie (1 year) stores the choice; the server reads it so pages render directly in the right language (no flash)
- In components: `t('key', { param })`, `tp('pluralKey', count)` from `$lib/i18n/locale.svelte` — reactive, everything re-renders on `setLocale()`
- Strings sent to viewers follow the dashboard language too: the `!commands` reply, the mod whisper, and the Discord message (the client sends `locale` to `/api/discord`)
- API error messages (e.g. `/api/remote?play=` 404) stay in English
- Adding a language: copy `fr.ts`, translate, register it in `LOCALES` / `LOCALE_NAMES` / `dictionaries` in `index.ts`

## Configuration (env, read at runtime)
| Variable | Role |
|---|---|
| `PUBLIC_TWITCH_CLIENT_ID` | Twitch app Client ID |
| `PUBLIC_TWITCH_REDIRECT_URI` | Must exactly match a Redirect URL of the Twitch app |
| `ORIGIN` | URL the app is opened with (production / Docker only) |
| `DISCORD_WEBHOOK_URL` | Optional — enables URL detection + forwarding |

## Twitch OAuth
Implicit grant flow. Requires a Twitch Developer Application (free).
- Scopes: `chat:read chat:edit user:manage:whispers`
- When logged in, the parser connects to the logged-in user's own channel; otherwise anonymously to the channel typed in the UI
- Whispers go through the Helix API (`/helix/users` + `/helix/whispers`) with the user token

## Design tokens
Defined in `src/routes/layout.css` as Tailwind v4 `@theme` variables.
Available as Tailwind utilities: `bg-surface`, `text-fg-muted`, `border-stroke`, `bg-twitch`, etc.

| Token | Role |
|---|---|
| `bg` / `surface` / `surface-raised` | Background hierarchy |
| `stroke` / `stroke-subtle` | Borders |
| `fg` / `fg-muted` / `fg-faint` | Text hierarchy |
| `twitch` / `twitch-dark` / `twitch-deeper` / `twitch-light` | Brand colors |
| `success` / `error` | Status colors |

## Known gotchas
- `localStorage` is not available in SSR — guard with `browser` from `$app/environment`
- `crypto.randomUUID()` unavailable in SSR — use the custom `uid()` helper in `+page.svelte`
- Vite intercepts static-looking URLs (e.g. `./media/file.mp3`) with 403 — always use `/api/media/<filename>`
- Audio autoplay is blocked until user interaction — there is an "Interact" banner on load
- Svelte 5 `$effect` tracks all reactive reads inside called functions — wrap with `untrack()` when calling functions that read unrelated reactive state (e.g. `commands`, `matches`)
- Files starting with `.` in `data/media` (e.g. `.gitkeep`) are hidden from the media list
- The `/api/remote` relay is in-memory — it only works with a single server process (fine for adapter-node / vite dev)
- All `data/*.json` paths are resolved from the process CWD (`/app` in Docker) — the volume must be mounted at `/app/data`
