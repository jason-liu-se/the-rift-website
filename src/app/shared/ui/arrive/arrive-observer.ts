import { Injectable } from '@angular/core';

type Listener = (entry: IntersectionObserverEntry) => void;

/** One `IntersectionObserver` for everything that arrives. Browser only. */
@Injectable({ providedIn: 'root' })
export class ArriveObserver {
	private readonly listeners = new Map<Element, Listener>();
	private observer: IntersectionObserver | null = null;

	/** Returns how to stop watching. */
	public watch(element: Element, listener: Listener): () => void {
		this.observer ??= new IntersectionObserver((entries) => {
			for (const entry of entries) {
				this.listeners.get(entry.target)?.(entry);
			}
		});
		this.listeners.set(element, listener);
		this.observer.observe(element);
		return () => {
			this.listeners.delete(element);
			this.observer?.unobserve(element);
		};
	}
}
