/**
 * In-memory relay between the remote page (phone) and the main page.
 * Lives in the Node process, so it only works with a single server instance (adapter-node / vite dev).
 */
type Listener = (trigger: string) => void;

const listeners = new Set<Listener>();

export function subscribe(listener: Listener): () => void {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

/** Sends a sound trigger to every open main page and returns how many received it */
export function broadcast(trigger: string): number {
	for (const listener of listeners) listener(trigger);
	return listeners.size;
}
