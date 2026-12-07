/*
 * Copyright 2026 Element Creations Ltd.
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR GPL-3.0-only OR LicenseRef-Element-Commercial
 * Please see LICENSE files in the repository root for full details.
 */

/**
 * Lets the browser drop a media element's player. A clip that was played keeps a media session in the
 * browser as long as its element still holds a source, even once it is paused and out of the page, and
 * that session is what the system media controls (MPRIS on Linux, the macOS Now Playing widget) show,
 * titled with the tab's title. Clearing the source ends it.
 */
export function releaseMediaElement(element: HTMLMediaElement): void {
    element.pause();
    if (!element.hasAttribute("src") && !element.srcObject) return;
    element.removeAttribute("src");
    element.srcObject = null;
    // load() with no source resets the element and lets go of the media pipeline.
    element.load();
}

/**
 * A callback ref for a <video> or <audio> that React renders: when React removes the element, its
 * player is released (see {@link releaseMediaElement}), so a clip watched in the timeline or a viewer
 * does not stay in the system media controls after it is gone.
 */
export function releaseMediaOnUnmount(element: HTMLMediaElement | null): (() => void) | undefined {
    if (!element) return undefined;
    return () => releaseMediaElement(element);
}
