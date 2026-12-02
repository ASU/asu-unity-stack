import React from "react";
import { expect, userEvent, waitFor } from "storybook/test";

import {
  GA_COMPONENT,
  Harness,
  INTRO,
  SECTION_HEADING,
  SUCCESS_ROWS,
  emulateReducedMotion,
  realKeyboard,
  realPointer,
  resizeViewport,
  yourSuccessHtml,
} from "./your-success-helpers.jsx";
import { walkRules } from "../reimagine/reimagine-helpers.jsx";
import {
  environment,
  getStub,
} from "../video-control/video-control-helpers.jsx";
import * as entry from "../../js/index.js";

export default {
  title: "Homepage/Your success",
  beforeEach: () => async () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    await emulateReducedMotion(false);
  },
  parameters: {
    docs: {
      description: {
        component:
          'Homepage "Your success is how we measure ours" (WWWCMS-239, Figma 13467:58778). A centred heading with the hand-drawn mark and an intro, then one row per story: a media card (video with the shared play/pause control, or a photo with its caption) and an icon, heading and text. From 1024px the rows alternate sides (media 584px; the gap grows from 24px at 1024 to 136px at 1280, the text from 320px to 384px; the rows stay 1200px wide and centred above that, as Figma 1920 draws them) with the network art behind the media. Below 1024px (Figma 393 and 768) the rows are a swipe row of 343px cards with previous/next buttons, and a video that waits for a tap shows a 55px centred play button until it first plays. The first video autoplays muted once 45% is in view; the second waits for a press; each plays three times, never under reduced motion. Without script the swipe row is a focusable scroll region and the buttons stay hidden. `initYourSuccess` and `initVideoControls` wire it. Media are the prototype samples.',
      },
    },
  },
};

const viewport = width => ({
  viewport: { value: `hp${width}`, isRotated: false },
});

const near = (actual, expected, tolerance = 1) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tolerance);

const box = element => element.getBoundingClientRect();
const style = (element, pseudo) => getComputedStyle(element, pseudo);

const parts = canvasElement => {
  const section = canvasElement.querySelector("section.hp-success");
  const list = selector => Array.from(section.querySelectorAll(selector));
  return {
    section,
    heading: section.querySelector(".hp-success__heading"),
    intro: section.querySelector(".hp-success__intro"),
    track: section.querySelector(".hp-success__track"),
    rows: list(".hp-success__row"),
    media: list(".hp-success__media"),
    frames: list(".hp-success__frame"),
    videos: list("video"),
    controls: list(".mbtn"),
    copies: list(".hp-success__copy"),
    titles: list(".hp-success__title"),
    bodies: list(".hp-success__body"),
    icons: list(".hp-success__icon"),
    nets: list(".hp-success__net"),
    photo: section.querySelector(".hp-success__photo"),
    caption: section.querySelector(".hp-success__caption"),
    nav: section.querySelector(".hp-success__nav"),
    prev: section.querySelector(".hp-success__nav-btn--prev"),
    next: section.querySelector(".hp-success__nav-btn--next"),
  };
};

const isDisabled = button =>
  button.classList.contains("is-disabled") &&
  button.getAttribute("aria-disabled") === "true" &&
  button.getAttribute("tabindex") === "-1";

const isEnabled = button =>
  !button.classList.contains("is-disabled") &&
  !button.hasAttribute("aria-disabled") &&
  !button.hasAttribute("tabindex");

// Contract that holds with or without script and at every width.
const expectContract = async p => {
  await expect(p.section.getAttribute("aria-labelledby")).toBe(p.heading.id);
  await expect(p.section.querySelectorAll("h2")).toHaveLength(1);
  await expect(p.heading.textContent).toBe(SECTION_HEADING);
  await expect(p.intro.textContent).toBe(INTRO);
  await expect(INTRO).toContain("by whom they turn away");

  // one list item per story, in content-doc order
  await expect(p.track.tagName).toBe("UL");
  await expect(p.track.getAttribute("aria-label")).toBe("Your success stories");
  await expect(p.rows).toHaveLength(SUCCESS_ROWS.length);
  await expect(p.rows.every(row => row.tagName === "LI")).toBe(true);
  SUCCESS_ROWS.forEach((row, i) => {
    expect(p.titles[i].tagName).toBe("H3");
    expect(p.titles[i].textContent).toBe(row.title.join(""));
    expect(p.titles[i].querySelectorAll("br")).toHaveLength(
      row.title.length - 1
    );
    expect(p.bodies[i].textContent).toBe(row.body);
    expect(p.rows[i].classList.contains("hp-success__row--flip")).toBe(
      i % 2 === 1
    );
  });
  await expect(p.titles[2].textContent).toContain("‘gold standard’");

  // decorative art is hidden and inert
  [...p.icons, ...p.nets].forEach(element => {
    expect(element.getAttribute("aria-hidden")).toBe("true");
  });
  await expect(p.icons).toHaveLength(SUCCESS_ROWS.length);
  await expect(p.nets).toHaveLength(SUCCESS_ROWS.length);

  // videos: silent, inline, lazy, counted on `ended` (no loop), named and described
  const videoRows = SUCCESS_ROWS.filter(row => row.kind === "video");
  await expect(p.videos).toHaveLength(videoRows.length);
  p.videos.forEach((video, i) => {
    const row = videoRows[i];
    expect(video.muted || video.hasAttribute("muted")).toBe(true);
    expect(video.hasAttribute("playsinline")).toBe(true);
    expect(video.hasAttribute("loop")).toBe(false);
    expect(video.hasAttribute("autoplay")).toBe(false);
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.getAttribute("poster")).toBe(row.poster);
    expect(video.querySelector("source").getAttribute("src")).toBe(row.video);
    expect(video.hasAttribute("data-auto")).toBe(row.auto);
    expect(video.getAttribute("aria-label")).toBe(row.label);
    const description = document.getElementById(
      video.getAttribute("aria-describedby")
    );
    expect(description.textContent).toBe(row.description);
    expect(description.classList.contains("visually-hidden")).toBe(true);
    const control = p.section.querySelector(`.mbtn[data-for="${video.id}"]`);
    expect(control.getAttribute("data-label-play")).toBe(row.control.play);
    expect(control.getAttribute("data-label-pause")).toBe(row.control.pause);
  });

  // the photo row: exact alt, caption once
  const photoRow = SUCCESS_ROWS.find(row => row.kind === "photo");
  await expect(p.photo.getAttribute("alt")).toBe(photoRow.alt);
  await expect(p.section.querySelectorAll("figcaption")).toHaveLength(1);
  await expect(p.caption.textContent).toBe(
    "Dwayne Martin-Gomez, ’19, BS in global healthBarrett, The Honors College"
  );
  await expect(p.caption.querySelector("b").textContent).toBe(
    "Dwayne Martin-Gomez,"
  );

  // navigation names and data layer
  await expect(p.nav.getAttribute("role")).toBe("group");
  await expect(p.nav.getAttribute("aria-label")).toBe(
    "Your success stories navigation"
  );
  await expect(p.prev.getAttribute("aria-label")).toBe("Previous story");
  await expect(p.next.getAttribute("aria-label")).toBe("Next story");
  const clickable = Array.from(p.section.querySelectorAll("button"));
  await expect(clickable).toHaveLength(videoRows.length + 2);
  clickable.forEach(button => {
    const video = button.classList.contains("mbtn");
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("data-ga-name")).toBe("onclick");
    expect(button.getAttribute("data-ga-event")).toBe("select");
    expect(button.getAttribute("data-ga-action")).toBe("click");
    expect(button.getAttribute("data-ga-type")).toBe("internal link");
    expect(button.getAttribute("data-ga-region")).toBe("main content");
    expect(button.getAttribute("data-ga-section")).toBe(
      SECTION_HEADING.toLowerCase()
    );
    expect(button.getAttribute("data-ga-component")).toBe(
      video ? "homepage video control" : GA_COMPONENT
    );
    expect(button.hasAttribute("data-ga")).toBe(false);
  });
  await expect(p.prev.getAttribute("data-ga-text")).toBe("previous story");
  await expect(p.next.getAttribute("data-ga-text")).toBe("next story");
};

// The rendered section is the server markup, byte for byte (Stage B parity source).
const expectParity = async (p, html) => {
  const template = document.createElement("template");
  template.innerHTML = html;
  await expect(p.section.outerHTML).toBe(
    template.content.firstElementChild.outerHTML
  );
};

const videoOf = (p, key) => p.section.querySelector(`video[id$="-${key}"]`);
const controlOf = (p, key) =>
  p.section.querySelector(`.mbtn[data-for="${videoOf(p, key).id}"]`);

// --- server markup ---

export const NoScript = {
  name: "No script (server markup)",
  globals: viewport(393),
  render: () => <Harness manual html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    await expectContract(p);
    await expectParity(p, yourSuccessHtml());
    // without script: the swipe row is a focusable scroll region, the buttons that would do nothing are hidden
    await expect(p.track.getAttribute("tabindex")).toBe("0");
    await expect(p.nav.hidden).toBe(true);
    await expect(style(p.nav).display).toBe("none");
    await expect(isDisabled(p.prev)).toBe(true);
    await expect(isEnabled(p.next)).toBe(true);
    await expect(style(p.track).overflowX).toBe("auto");
    // every control is the working corner button until a script says otherwise
    p.controls.forEach(control => {
      expect(control.dataset.state).toBe("paused");
      expect(control.hidden).toBe(false);
    });
    await expect(p.frames.some(f => f.hasAttribute("data-started"))).toBe(
      false
    );
  },
};

// --- phones and tablets (Figma 393 and 768) ---

const expectSwipeRow = async (p, width) => {
  const trackBox = box(p.track);
  // the row bleeds to the window edges; the first card starts at the 32px gutter
  near(trackBox.left, 0);
  near(trackBox.width, width);
  near(box(p.rows[0]).left, 32);
  p.rows.forEach(row => near(box(row).width, 343));
  near(box(p.rows[1]).left - box(p.rows[0]).right, 8);
  p.media.forEach(media => near(box(media).width, 343));
  near(box(p.frames[0]).height, (343 * 329) / 584);
  await expect(style(p.track).scrollSnapType).toContain("x");
  await expect(p.track.scrollWidth).toBeGreaterThan(p.track.clientWidth);
  // Figma 393/768: 36/40 heading, 16 gap to the intro, 48 to the cards, 24 to the buttons
  await expect(style(p.heading).fontSize).toBe("36px");
  await expect(style(p.heading).lineHeight).toBe("40px");
  near(box(p.intro).top - box(p.heading).bottom, 16);
  near(box(p.rows[0]).top - box(p.intro).bottom, 48);
  near(box(p.nav).top - box(p.rows[0]).bottom, 24);
  // the network art is desktop only
  p.nets.forEach(net => expect(style(net).display).toBe("none"));
  // nav: two 52px circles, white, Gray 5 hairline
  [p.prev, p.next].forEach(button => {
    near(box(button).width, 52);
    near(box(button).height, 52);
    expect(style(button).backgroundColor).toBe("rgb(255, 255, 255)");
    expect(style(button).borderTopColor).toBe("rgb(208, 208, 208)");
  });
};

export const Phone393 = {
  name: "Phone 393 (swipe row)",
  globals: viewport(393),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    await expectContract(p);
    await expectSwipeRow(p, 393);
    await expect(p.track.getAttribute("tabindex")).toBe("0");

    // start: previous is disabled; next moves exactly one card (343 + 8)
    await expect(isDisabled(p.prev)).toBe(true);
    await expect(isEnabled(p.next)).toBe(true);
    await userEvent.click(p.next);
    await waitFor(() => near(p.track.scrollLeft, 351));
    await waitFor(() => expect(isEnabled(p.prev)).toBe(true));
    // a press while a scroll is still moving is dropped (no queue), so let it settle
    await new Promise(resolve => setTimeout(resolve, 800));

    // at the end: next is disabled and focus moves to previous instead of being lost
    p.next.focus();
    for (let i = 0; i < 4 && isEnabled(p.next); i += 1) {
      const before = p.track.scrollLeft;
      await realKeyboard.press("{Enter}");
      if (!realPointer.available) await userEvent.click(p.next);
      await waitFor(() => expect(p.track.scrollLeft).toBeGreaterThan(before));
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    near(p.track.scrollLeft, p.track.scrollWidth - p.track.clientWidth, 2);
    await expect(isDisabled(p.next)).toBe(true);
    await expect(document.activeElement).toBe(p.prev);

    // back to the start
    for (let i = 0; i < 4 && isEnabled(p.prev); i += 1) {
      await userEvent.click(p.prev);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    near(p.track.scrollLeft, 0, 2);
    await expect(isDisabled(p.prev)).toBe(true);
    await expect(isEnabled(p.next)).toBe(true);
  },
};

export const TapToPlayPhone = {
  name: "Phone 393: centred play until the video starts",
  globals: viewport(393),
  beforeEach: () => {
    environment.install();
    return () => environment.restore();
  },
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    const control = controlOf(p, "outcomes");
    const frame = control.closest(".hp-success__frame");
    await waitFor(() => expect(getStub(videoOf(p, "outcomes"))).toBeDefined());

    // Figma 13472:62465: a 55px white ring, centred on the poster, full opacity
    await expect(frame.classList.contains("hp-success__frame--tap")).toBe(true);
    near(box(control).width, 55);
    near(box(control).height, 55);
    const frameBox = box(frame);
    near(box(control).left + 27.5, frameBox.left + frameBox.width / 2);
    near(box(control).top + 27.5, frameBox.top + frameBox.height / 2);
    await expect(style(control).borderTopColor).toBe("rgb(255, 255, 255)");
    await expect(style(control).borderTopWidth).toBe("4px");
    await expect(style(control).opacity).toBe("1");
    // the shared 48px hit area still applies
    await expect(
      parseFloat(style(control, "::after").width)
    ).toBeGreaterThanOrEqual(48);

    // the autoplay video never uses the centred state
    const career = controlOf(p, "career");
    near(box(career).width, 32);

    // pressing play: the same button (focus stays) moves to the 32px corner, 16px in
    control.focus();
    await userEvent.click(control);
    await waitFor(() => expect(frame.hasAttribute("data-started")).toBe(true));
    await expect(document.activeElement).toBe(control);
    await expect(control.dataset.state).toBe("playing");
    // (focus scrolled the track, so the frame is measured again)
    const started = box(frame);
    near(box(control).width, 32);
    near(started.right - box(control).right, 16);
    near(started.bottom - box(control).bottom, 16);
  },
};

export const Tablet768 = {
  name: "Tablet 768 (swipe row)",
  globals: viewport(768),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(768, 1024);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    await expectSwipeRow(p, 768);
  },
};

export const Reflow320 = {
  name: "Phone 320 (reflow)",
  globals: viewport(320),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(320, 568);
    const p = parts(canvasElement);
    // only the swipe row scrolls sideways; the page does not
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
    // a card leaves room to see the next one (width - 48px)
    near(box(p.rows[0]).width, 272);
    await expect(p.heading.scrollWidth).toBeLessThanOrEqual(
      p.heading.clientWidth
    );
  },
};

export const Zoom200 = {
  name: "Desktop 1280 at 200% zoom (640px layout)",
  globals: viewport(393),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    // 1280px at 200% zoom lays out at 640 CSS px: the swipe row, no sideways page scroll, every story reachable
    await resizeViewport(640, 400);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      document.documentElement.clientWidth
    );
    near(box(p.rows[0]).width, 343);
    await expect(isEnabled(p.next)).toBe(true);
    await expect(p.heading.scrollWidth).toBeLessThanOrEqual(
      p.heading.clientWidth
    );
  },
};

export const UnsafeInput = {
  name: "Markup escapes editor values",
  globals: viewport(1280),
  render: () => (
    <Harness
      manual
      html={yourSuccessHtml({
        id: 'x" onmouseover="alert(1)',
        rows: [
          { ...SUCCESS_ROWS[0], key: 'k"><b>', icon: "nope" },
          { ...SUCCESS_ROWS[2], width: '1" onerror="alert(1)' },
        ],
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const section = canvasElement.querySelector("section.hp-success");
    // no attribute was injected and no element was created from the values
    [section, ...section.querySelectorAll("*")].forEach(element => {
      expect(element.hasAttribute("onmouseover")).toBe(false);
      expect(element.hasAttribute("onerror")).toBe(false);
    });
    // the hostile key stays a plain id (only the caption's own <b> exists)
    await expect(section.querySelector("video").id).toBe(
      'x" onmouseover="alert(1)-k"><b>'
    );
    await expect(section.querySelectorAll("b")).toHaveLength(1);
    await expect(section.getAttribute("aria-labelledby")).toBe(
      'x" onmouseover="alert(1)-heading'
    );
    // the unknown icon renders nothing; both rows keep their heading
    await expect(section.querySelectorAll(".hp-success__icon")).toHaveLength(1);
    await expect(section.querySelectorAll(".hp-success__title")).toHaveLength(
      2
    );
  },
};

// --- desktop (Figma 1024, 1280, 1920) ---

// The desktop rule (design doc section 6) from the content box width W: gap 24 -> 136 and text 320 -> 384 as W goes
// 928 -> 1184; odd rows start at the box's left edge, even rows end at its right edge. `figma` holds the Figma frame's
// numbers, asserted literally when the window is exactly that frame (no classic scrollbar).
const clamp = (min, value, max) => Math.min(max, Math.max(min, value));
const expectDesktop = async (p, figma) => {
  const cw = document.documentElement.clientWidth;
  const W = Math.min(cw - 96, 1200);
  const left = (cw - W) / 2;
  const gap = clamp(24, 0.4375 * W - 382, 136);
  const textW = clamp(320, 0.25 * W + 88, 384);
  const expected = {
    left,
    text: left + 584 + gap,
    textW,
    row2Media: left + W - 584,
    row2Text: left + W - 584 - gap - textW,
  };
  if (cw === window.innerWidth && figma) {
    Object.entries(figma).forEach(([key, value]) => near(expected[key], value));
  }
  near(box(p.media[0]).left, expected.left);
  near(box(p.media[0]).width, 584);
  near(box(p.media[0]).height, 329);
  near(box(p.copies[0]).left, expected.text);
  near(box(p.copies[0]).width, expected.textW);
  near(box(p.copies[1]).left, expected.row2Text);
  near(box(p.copies[1]).width, expected.textW);
  near(box(p.media[1]).left, expected.row2Media);
  if (p.rows[2]) {
    near(box(p.media[2]).left, expected.left);
    near(box(p.copies[2]).left, expected.text);
  }
  // Figma: 64/57 heading at every desktop width (1920 does not scale it), 16 to the intro, 96 to the rows,
  // rows 96 apart, items centred in each row
  await expect(style(p.heading).fontSize).toBe("64px");
  await expect(style(p.heading).lineHeight).toBe("57px");
  near(box(p.heading).width, 644);
  near(box(p.intro).width, 609);
  near(box(p.intro).top - box(p.heading).bottom, 16);
  near(box(p.rows[0]).top - box(p.intro).bottom, 96);
  near(box(p.rows[1]).top - box(p.rows[0]).bottom, 96);
  if (p.rows[2]) near(box(p.rows[2]).top - box(p.rows[1]).bottom, 96);
  p.rows.forEach((row, i) => {
    const r = box(row);
    const c = box(p.copies[i]);
    near(c.top + c.height / 2, r.top + r.height / 2);
  });
  // photo + caption are one 584x385 block (Figma 1024/1920)
  if (p.photo) {
    near(box(p.photo.closest(".hp-success__media")).height, 385);
    near(box(p.caption).top - box(p.photo).bottom, 16);
  }
  // no swipe row here: the nav is gone, the list is not a tab stop, nothing scrolls sideways
  await expect(style(p.nav).display).toBe("none");
  await expect(p.track.hasAttribute("tabindex")).toBe(false);
  await expect(style(p.track).overflowX).toBe("visible");
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
    document.documentElement.clientWidth
  );
  // network art behind each media card
  p.nets.forEach(net => {
    expect(style(net).display).toBe("block");
    expect(style(net).pointerEvents).toBe("none");
    expect(style(net).zIndex).toBe("-1");
  });
  // the controls: 32px, 24px in from the card's corner
  p.controls.forEach(control => {
    const frame = box(control.closest(".hp-success__frame"));
    near(box(control).width, 32);
    near(frame.right - box(control).right, 24);
    near(frame.bottom - box(control).bottom, 24);
  });
};

export const Desktop1024 = {
  name: "Desktop 1024",
  globals: viewport(1024),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1024, 768);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(true));
    await expectContract(p);
    // Figma 15430:4727: box 48..976, gap 24, text 320
    await expectDesktop(p, {
      left: 48,
      text: 656,
      textW: 320,
      row2Text: 48,
      row2Media: 392,
    });
  },
};

export const Desktop1280 = {
  name: "Desktop 1280",
  globals: viewport(1280),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1280, 800);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(true));
    // Figma 13467:58778: box 48..1232, gap 136, text 384; row 2 ends at the box's right edge
    await expectDesktop(p, {
      left: 48,
      text: 768,
      textW: 384,
      row2Text: 128,
      row2Media: 648,
    });
  },
};

const wideStory = (width, height) => ({
  name: `Wide ${width} (Figma 1920: no scaling)`,
  globals: viewport(width === 1920 ? 1920 : 1440),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(width, height);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(true));
    // the rows stay 1200 wide and centred (Figma 13906:14422 at 1920: box x 360)
    const left = (width - 1200) / 2;
    await expectDesktop(p, {
      left,
      text: left + 720,
      textW: 384,
      row2Text: left + 96,
      row2Media: left + 616,
    });
  },
});

export const Wide1441 = wideStory(1441, 900);
export const Wide1829 = wideStory(1829, 1000);
export const Wide1920 = wideStory(1920, 1080);

// --- video behaviour (shared control, wired by this markup) ---

export const Videos = {
  name: "Videos: autoplay, tap to play, three plays",
  globals: viewport(1280),
  beforeEach: () => {
    environment.install();
    return () => environment.restore();
  },
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1280, 800);
    const p = parts(canvasElement);
    const career = videoOf(p, "career");
    const outcomes = videoOf(p, "outcomes");
    await waitFor(() => expect(getStub(outcomes)).toBeDefined());
    const careerControl = controlOf(p, "career");
    const outcomesControl = controlOf(p, "outcomes");

    // the career video starts once 45% is in view; the outcomes video waits for a press
    environment.emit(career, 0.5);
    await waitFor(() => expect(careerControl.dataset.state).toBe("playing"));
    await expect(careerControl.getAttribute("aria-label")).toBe(
      SUCCESS_ROWS[0].control.pause
    );
    environment.emit(outcomes, 1);
    await expect(getStub(outcomes).calls.play).toBe(0);
    await expect(outcomesControl.getAttribute("aria-label")).toBe(
      SUCCESS_ROWS[1].control.play
    );
    await userEvent.click(outcomesControl);
    await expect(outcomesControl.dataset.state).toBe("playing");

    // scrolled away: both pause; back: only the autoplay video resumes
    environment.emit(career, 0);
    environment.emit(outcomes, 0);
    await expect(careerControl.dataset.state).toBe("paused");
    await expect(outcomesControl.dataset.state).toBe("paused");
    environment.emit(career, 0.6);
    environment.emit(outcomes, 0.6);
    await expect(careerControl.dataset.state).toBe("playing");
    await expect(outcomesControl.dataset.state).toBe("paused");

    // three plays in all, then rest on the first frame
    const stub = getStub(career);
    stub.finish();
    stub.finish();
    stub.finish();
    await expect(careerControl.dataset.state).toBe("paused");
    await expect(career.currentTime).toBe(0);
    environment.emit(career, 0);
    environment.emit(career, 0.8);
    await expect(careerControl.dataset.state).toBe("paused");
  },
};

export const ReducedMotion = {
  name: "Reduced motion: nothing starts on its own",
  globals: viewport(1280),
  beforeEach: () => {
    environment.install({ reducedMotion: true });
    return () => environment.restore();
  },
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1280, 800);
    await emulateReducedMotion(true);
    const p = parts(canvasElement);
    const career = videoOf(p, "career");
    await waitFor(() => expect(getStub(career)).toBeDefined());
    environment.emit(career, 1);
    await expect(getStub(career).calls.play).toBe(0);
    await expect(controlOf(p, "career").dataset.state).toBe("paused");
    // a press still plays it
    await userEvent.click(controlOf(p, "career"));
    await expect(controlOf(p, "career").dataset.state).toBe("playing");
    // the swipe row scrolls without smoothing
    await resizeViewport(393, 852);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    await userEvent.click(p.next);
    near(p.track.scrollLeft, 351);
  },
};

// --- content model (Stage B repeater) ---

export const TwoRows = {
  name: "Two rows (repeater)",
  globals: viewport(1280),
  render: () => (
    <Harness stub html={yourSuccessHtml({ rows: SUCCESS_ROWS.slice(0, 2) })} />
  ),
  play: async ({ canvasElement }) => {
    await resizeViewport(1280, 800);
    const p = parts(canvasElement);
    await expect(p.rows).toHaveLength(2);
    await expect(p.rows[1].classList.contains("hp-success__row--flip")).toBe(
      true
    );
    await expect(p.photo).toBeNull();
    await expectDesktop(p);
  },
};

// --- robustness ---

export const InitTwiceAndTeardown = {
  name: "Init twice, teardown, no IntersectionObserver",
  globals: viewport(393),
  render: () => <Harness manual html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    await expect(typeof entry.initYourSuccess).toBe("function");
    const p = parts(canvasElement);
    const server = p.section.outerHTML;

    const saved = window.IntersectionObserver;
    window.IntersectionObserver = undefined;
    let stopVideo;
    try {
      const stopA = entry.initYourSuccess(canvasElement);
      const stopB = entry.initYourSuccess(canvasElement);
      stopVideo = entry.initVideoControls(canvasElement);
      await expect(p.nav.hidden).toBe(false);

      // bound once: one press moves one card
      await userEvent.click(p.next);
      await waitFor(() => near(p.track.scrollLeft, 351));

      // no observer: nothing autoplays, the controls still work
      const career = controlOf(p, "career");
      await expect(career.dataset.state).toBe("paused");

      stopB();
      stopA();
      stopVideo();
      stopVideo = null;
      p.track.scrollLeft = 0;
      // same elements and attributes as the server markup (a removed and re-added attribute moves to the end of
      // the attribute list, so the serialised string is not compared)
      const template = document.createElement("template");
      template.innerHTML = server;
      await expect(
        p.section.isEqualNode(template.content.firstElementChild)
      ).toBe(true);
    } finally {
      if (stopVideo) stopVideo();
      window.IntersectionObserver = saved;
    }
  },
};

export const FocusAcrossBreakpoint = {
  name: "Focus on a nav button survives the switch to desktop",
  globals: viewport(393),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    p.next.focus();
    await expect(document.activeElement).toBe(p.next);
    await resizeViewport(1280, 800);
    await waitFor(() => expect(p.nav.hidden).toBe(true));
    await expect(document.activeElement).toBe(p.controls[0]);
    await expect(p.track.hasAttribute("tabindex")).toBe(false);
    await resizeViewport(393, 852);
    await waitFor(() => expect(p.track.getAttribute("tabindex")).toBe("0"));
  },
};

export const FocusRings = {
  name: "Focus rings",
  globals: viewport(393),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    // keyboard focus (a real Tab) shows the package's two-tone ring on the track and the buttons
    if (!realPointer.available) return;
    // start from the first card whatever an earlier story left: previous disabled, next enabled
    p.track.scrollLeft = 0;
    p.track.dispatchEvent(new Event("scroll"));
    await waitFor(() => expect(isDisabled(p.prev)).toBe(true));
    document.body.focus();
    await realKeyboard.press("{Tab}");
    await expect(document.activeElement).toBe(p.track);
    await expect(style(p.track).boxShadow).not.toBe("none");
    p.controls[p.controls.length - 1].focus();
    await realKeyboard.press("{Tab}");
    await expect(document.activeElement).toBe(p.next);
    await expect(style(p.next).boxShadow).not.toBe("none");
  },
};

// Forced colors drop backgrounds and box-shadow. Emulating it is page-wide and leaks into story files running in
// parallel, so this checks what survives instead: solid borders on every control, and the section's
// `@media (forced-colors: active)` rule for the nav buttons.
export const ForcedColors = {
  name: "Forced colors (borders and system colours)",
  globals: viewport(393),
  render: () => <Harness stub html={yourSuccessHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    await waitFor(() => expect(p.nav.hidden).toBe(false));
    [p.prev, p.next, controlOf(p, "outcomes")].forEach(button => {
      expect(style(button).borderTopStyle).toBe("solid");
      expect(parseFloat(style(button).borderTopWidth)).toBeGreaterThan(0);
    });
    const forced = [];
    walkRules((rule, conditions) => {
      if (
        conditions.some(c => c.includes("forced-colors: active")) &&
        rule.selectorText.includes(".hp-success__nav-btn")
      ) {
        forced.push(rule.style.cssText);
      }
    });
    await expect(forced.join(" ").toLowerCase()).toContain("buttontext");
    await expect(forced.join(" ").toLowerCase()).toContain("graytext");
  },
};
