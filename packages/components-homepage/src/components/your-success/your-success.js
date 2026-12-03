// Homepage "Your success is how we measure ours" (WWWCMS-239). Dependency-free progressive enhancement.
// Markup: your-success-helpers.jsx (`yourSuccessHtml`). The server markup is complete: below 1024px the list is a
// focusable scroll region the visitor can swipe or arrow through; this script adds what needs script:
//   - below 1024px: shows the previous/next buttons (one press = one card), keeps their disabled state in step with
//     the scroll position, and drops presses while a scroll is still moving (rankings pattern);
//   - from 1024px: hides them and takes the list out of the tab order (nothing scrolls there); focus on a button that
//     is about to hide moves to the first video control;
//   - a video that waits for a tap (`.hp-success__frame--tap`) gets `data-started` on its first play, which moves its
//     control from Figma's centred 55px ring to the corner (CSS). Playback itself is video-control.js.

const SELECTOR = ".hp-success";
const DESKTOP = "(min-width: 1024px)"; // keep equal to $hp-success-desktop-min in _your-success.scss
const REDUCED = "(prefers-reduced-motion: reduce)";
const DISABLED_CLASS = "is-disabled";
const END_TOLERANCE = 2; // px: sub-pixel scroll positions still count as the start or the end
const SCROLL_IDLE_MS = 700; // releases a press lock in browsers without `scrollend`

const bound = new WeakSet();
const ignore = () => {};

// Records an attribute's server value once so teardown can put it back.
const remember = (log, element, name) => {
  const key = element;
  if (!log.has(key)) log.set(key, new Map());
  const attrs = log.get(key);
  if (!attrs.has(name)) attrs.set(name, element.getAttribute(name));
};

const setAttr = (log, element, name, value) => {
  remember(log, element, name);
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
};

/**
 * Wires every `.hp-success` under `root` (or `root` itself). Safe to call again: a section is bound once.
 * @param {Document|Element} [root=document]
 * @returns {function(): void} Removes everything this call added and restores the server markup.
 */
export function initYourSuccess(root = document) {
  const doc = root.ownerDocument || root;
  const win = doc.defaultView || window;

  const found = Array.from(root.querySelectorAll(SELECTOR));
  if (typeof root.matches === "function" && root.matches(SELECTOR)) {
    found.unshift(root);
  }
  const sections = found.filter(section => {
    if (bound.has(section)) return false;
    return Boolean(
      section.querySelector(".hp-success__track") &&
      section.querySelector(".hp-success__nav")
    );
  });
  if (!sections.length) return ignore;

  const hasMatchMedia = typeof win.matchMedia === "function";
  const desktop = hasMatchMedia ? win.matchMedia(DESKTOP) : null;
  const reduced = hasMatchMedia ? win.matchMedia(REDUCED) : null;
  const log = new Map(); // element -> Map(attribute -> server value)
  const cleanups = [];

  sections.forEach(section => {
    bound.add(section);
    const track = section.querySelector(".hp-success__track");
    const nav = section.querySelector(".hp-success__nav");
    const prev = nav.querySelector(".hp-success__nav-btn--prev");
    const next = nav.querySelector(".hp-success__nav-btn--next");
    let pending = false;
    let idleTimer = null;
    // Set while a nav button has focus; a focusout with no new target (the button was hidden) keeps it set.
    let navHadFocus = false;
    const onNavFocusIn = () => {
      navHadFocus = true;
    };
    const onNavFocusOut = event => {
      if (event.relatedTarget) navHadFocus = false;
    };

    const setDisabled = (button, disabled, other) => {
      if (!button) return;
      const wasFocused = doc.activeElement === button;
      remember(log, button, "class");
      button.classList.toggle(DISABLED_CLASS, disabled);
      setAttr(log, button, "aria-disabled", disabled ? "true" : null);
      setAttr(log, button, "tabindex", disabled ? "-1" : null);
      // the end of the row: focus goes to the button that still does something
      if (
        disabled &&
        wasFocused &&
        other &&
        !other.classList.contains(DISABLED_CLASS)
      ) {
        other.focus();
      }
    };

    const syncButtons = () => {
      if (nav.hidden) return;
      const max = track.scrollWidth - track.clientWidth;
      const atStart = track.scrollLeft <= END_TOLERANCE;
      const atEnd =
        max <= END_TOLERANCE || track.scrollLeft >= max - END_TOLERANCE;
      // enable first, so a focused button that is about to be disabled has somewhere to send focus
      if (!atStart) setDisabled(prev, false);
      if (!atEnd) setDisabled(next, false);
      if (atStart) setDisabled(prev, true, next);
      if (atEnd) setDisabled(next, true, prev);
    };

    const release = () => {
      pending = false;
      if (idleTimer) win.clearTimeout(idleTimer);
      idleTimer = null;
    };

    const step = () => {
      const first = track.querySelector(".hp-success__row");
      if (!first) return 0;
      const gap = parseFloat(win.getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    };

    const move = direction => event => {
      const button = event.currentTarget;
      if (pending || button.classList.contains(DISABLED_CLASS)) return;
      const smooth = !(reduced && reduced.matches);
      pending = smooth;
      track.scrollBy({
        left: direction * step(),
        behavior: smooth ? "smooth" : "auto",
      });
      if (smooth)
        idleTimer = win.setTimeout(() => {
          release();
          syncButtons();
        }, SCROLL_IDLE_MS);
      else syncButtons();
    };
    const onPrev = move(-1);
    const onNext = move(1);
    const onScroll = () => syncButtons();
    const onScrollEnd = () => {
      release();
      syncButtons();
    };

    const sync = () => {
      const isDesktop = Boolean(desktop && desktop.matches);
      if (isDesktop) {
        const active = doc.activeElement;
        if (
          nav.contains(active) ||
          (navHadFocus && (!active || active === doc.body))
        ) {
          const control = section.querySelector(".mbtn:not([hidden])");
          if (control) control.focus();
        }
        navHadFocus = false;
        setAttr(log, nav, "hidden", "");
        setAttr(log, track, "tabindex", null);
        return;
      }
      setAttr(log, track, "tabindex", "0");
      setAttr(log, nav, "hidden", null);
      syncButtons();
    };

    prev.addEventListener("click", onPrev);
    next.addEventListener("click", onNext);
    nav.addEventListener("focusin", onNavFocusIn);
    nav.addEventListener("focusout", onNavFocusOut);
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", onScrollEnd);
    cleanups.push(() => {
      prev.removeEventListener("click", onPrev);
      next.removeEventListener("click", onNext);
      nav.removeEventListener("focusin", onNavFocusIn);
      nav.removeEventListener("focusout", onNavFocusOut);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
      release();
    });

    if (typeof win.ResizeObserver === "function") {
      const resize = new win.ResizeObserver(() => syncButtons());
      resize.observe(track);
      cleanups.push(() => resize.disconnect());
    }
    if (desktop && typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", sync);
      cleanups.push(() => desktop.removeEventListener("change", sync));
    }

    // tap-to-play videos: the centred play button gives way to the corner control on the first play
    section.querySelectorAll(".hp-success__frame--tap").forEach(frame => {
      const video = frame.querySelector("video");
      if (!video) return;
      const onPlay = () => setAttr(log, frame, "data-started", "");
      video.addEventListener("play", onPlay);
      cleanups.push(() => video.removeEventListener("play", onPlay));
    });

    cleanups.push(() => bound.delete(section));
    sync();
  });

  let destroyed = false;
  return () => {
    if (destroyed) return;
    destroyed = true;
    cleanups.forEach(cleanup => cleanup());
    log.forEach((attrs, element) => {
      attrs.forEach((value, name) => {
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
      });
    });
    log.clear();
  };
}
