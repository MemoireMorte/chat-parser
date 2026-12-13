/**
 * English messages — the reference dictionary: every other locale must define the same keys.
 * `{name}` placeholders are filled by `t()`. Keys ending in `_one` / `_other` are plural forms, used by `tp()`.
 */
export const en = {
	'lang.label': 'Language',

	// Main page
	'page.interactPrompt': 'Browser requires a first interaction before audio can play.',
	'page.interact': 'Interact',

	// Built-in !commands and mod whisper (sent to Twitch chat)
	'builtin.messages': 'Messages: {list}',
	'builtin.sounds': 'Sounds: {list}',
	'builtin.none': 'No commands available.',
	'builtin.modWhisper': 'Moderators also have: {list}',

	// Discord message (sent by the server)
	'discord.sharedLink': '**{username}** shared a link:',

	// Shared
	'common.volume': 'Volume — {percent}%',
	'common.preview': 'Preview',
	'common.close': 'Close',

	// Chat panel
	'chat.title': 'Chat Parser',
	'chat.logout': 'Log out',
	'chat.login': 'Login with Twitch',
	'chat.channelPlaceholder': 'Channel name',
	'chat.connect': 'Connect',
	'chat.disconnect': 'Disconnect',
	'chat.invalidChannel': 'Invalid channel name: "{channel}"',
	'chat.forwardDiscord': 'Forward links to Discord',
	'chat.alerts': 'Alerts',
	'chat.subscription': 'Subscription',
	'chat.noSound': '— none —',
	'chat.watching': 'Watching for commands:',
	'chat.ignoredUsers': 'Ignored users:',
	'chat.ignore': 'Ignore {username}',
	'chat.unignore': 'Un-ignore {username}',
	'chat.connectedTo': 'Connected to #{channel}',
	'chat.notConnected': 'Not connected',
	'chat.matchCount_one': '{count} command',
	'chat.matchCount_other': '{count} commands',
	'chat.noMatches': 'No command matches yet.',
	'chat.subCount_one': '{count} subscription',
	'chat.subCount_other': '{count} subscriptions',
	'chat.months': '{count} months',
	'chat.subType.sub': 'sub',
	'chat.subType.resub': 'resub',
	'chat.subType.subgift': 'gift sub',
	'chat.subType.anonsubgift': 'anonymous gift sub',
	'chat.subType.submysterygift': 'gift bomb',
	'chat.urlCount_one': '{count} URL detected',
	'chat.urlCount_other': '{count} URLs detected',
	'chat.noUrls': 'No URLs yet.',

	// Commands panel
	'commands.title': 'Commands',
	'commands.add': '+ Add',
	'commands.save': 'Save',
	'commands.saving': 'Saving…',
	'commands.saveFailed': 'Save failed.',
	'commands.auto': 'auto',
	'commands.untitled': 'untitled',
	'commands.expand': 'Expand',
	'commands.collapse': 'Collapse',
	'commands.triggerPlaceholder': 'trigger',
	'commands.delete': 'Delete command',
	'commands.type': 'Type',
	'commands.type.message': 'message',
	'commands.type.sound': 'sound',
	'commands.cooldown': 'Cooldown (seconds)',
	'commands.messagePlaceholder': 'Message text',
	'commands.permission.everyone': 'everyone',
	'commands.permission.moderator': 'moderator',
	'commands.permission.broadcaster': 'broadcaster',

	// Media panel
	'media.title': 'Media',
	'media.upload': '+ Upload file',
	'media.uploading': 'Uploading…',
	'media.empty': 'No media uploaded yet.',
	'media.confirm': 'Confirm',
	'media.cancel': 'Cancel',
	'media.play': 'Play',
	'media.rename': 'Rename',
	'media.addCommand': 'Add command',
	'media.delete': 'Delete',
	'media.confirmDelete': 'Delete "{filename}"?',
	'media.usedBy': 'Cannot delete "{filename}" — used by command(s): {commands}',

	// Remote help dialog
	'remoteHelp.button': 'Remote',
	'remoteHelp.title': 'Remote',
	'remoteHelp.intro': 'Sounds triggered remotely are played by this page: keep it open, with Interact clicked. Remote triggers ignore cooldowns and permissions.',
	'remoteHelp.localhost': 'You opened the dashboard on {host}: on another device, replace it with this server\'s IP address (e.g. 192.168.1.20).',
	'remoteHelp.phone': 'Phone',
	'remoteHelp.phoneHelp': 'Open this address on your phone (same network). It shows one button per enabled sound command.',
	'remoteHelp.streamDeck': 'Stream Deck',
	'remoteHelp.step1': 'Drag a System → Website action onto a key',
	'remoteHelp.step2': 'Paste the sound\'s URL below',
	'remoteHelp.step3': 'Enable the option to open the URL in the background, otherwise a browser opens on each press',
	'remoteHelp.step4': 'Set the key\'s title and icon',
	'remoteHelp.noSounds': 'No enabled sound command yet.',
	'remoteHelp.footer': 'New or renamed commands only work once saved. Opening a URL in a browser tests it.',
	'remoteHelp.copy': 'Copy',
	'remoteHelp.copied': 'Copied',

	// Remote page (phone)
	'remote.title': 'Sounds',
	'remote.idle': 'Tap a sound to play it',
	'remote.sent': '!{trigger} sent',
	'remote.nobody': 'The dashboard isn\'t open',
	'remote.error': 'Failed to send',
	'remote.empty': 'No enabled sound command.'
} as const;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
