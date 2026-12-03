import React from "react";
import { expect, waitFor, within } from "storybook/test";

import { initStories } from "./stories-grid.js";
import {
  GA_SECTION,
  Harness,
  MORE_HREF,
  PROMO_ALT,
  SCRIM_REST_START,
  STORIES,
  emulateForcedColors,
  emulateReducedMotion,
  forceHover,
  maxPhotoGray,
  photoSrc,
  openingProgress,
  realKeyboard,
  realPointer,
  requiredRatio,
  resizeViewport,
  scrimMultiplier,
  storiesHtml,
  storyHref,
  walkRules,
} from "./stories-grid-helpers.jsx";
import { initDataLayer } from "@asu/unity-bootstrap-theme/src/js/data-layer.js";
import * as entry from "../../js/index.js";
import { emulateTouchInput } from "../reimagine/reimagine-helpers.jsx";

export default {
  title: "Homepage/Stories grid",
  // Every story leaves the page where it found it: scrolled to the top, no motion emulation.
  beforeEach: () => async () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    await emulateReducedMotion(false);
  },
  parameters: {
    docs: {
      description: {
        component:
          'Homepage stories of excellence: an even 4x2 grid, edge to edge, of a Gray 1 heading tile ("Stories of excellence", "This is ASU innovation.", "More stories") and seven photo cards (six stories and one gold promo in row 2, cell 2). On desktop the grid starts inset by the 48px gutter with 4px corners and opens to full width with square corners as it scrolls into view (`initStories` writes `--hp-stories-progress` from the scroll position; the section\'s height never changes, so nothing below it moves). Hover and keyboard focus reveal the subhead (0.4s), darken the whole photo (the scrim starts at the top instead of at 50%) and lift the card with a shadow and invert the arrow chip. Tablets (768px to 900px, Figma 768 frame 15230:9792, brand 2026-11-10) show the grid 4 across (the heading tile and seven cards in 2 rows of 192 x 222 tiles) with the phone type and no dek; from 601px to 767px it is two columns with the heading tile as the first cell and the subhead always shown; phones (600px and under, Figma 375) keep two columns with smaller type and no dek. DACW-810 (WCAG 1.4.10; Brand 2026-12-02 declined showing it at rest at every width): at 900px and under and on touch screens (no hover) of any width every subhead, the promo\'s included, is shown at rest (14/20 on phones and tablets) and a card grows to fit it; desktops with a mouse keep the hover/focus reveal. Reduced motion and no script show the grid at full width. Above 1920px the grid is capped and centered (no topo band; brand 2026-11-10). Photos are the prototype sample photos; `href`s are placeholders (`#story-N`, `#stories-more`).',
      },
    },
  },
};

const viewport = width => ({
  viewport: { value: `hp${width}`, isRotated: false },
});

const GRAY_1 = "rgb(25, 25, 25)";
const WHITE = "rgb(255, 255, 255)";
const GRAY_3 = "rgb(116, 116, 116)";
const GOLD = "rgb(255, 198, 39)";
const LIFT_SHADOW = "rgba(0, 0, 0, 0.32) 0px 2px 10px 0px";
const RING_SHADOW =
  "rgb(255, 255, 255) 0px 0px 0px 2px inset, rgb(25, 25, 25) 0px 0px 0px 4px inset";

const near = (actual, expected, tolerance = 1) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tolerance);

const box = element => element.getBoundingClientRect();
const style = (element, pseudo) => getComputedStyle(element, pseudo);
const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
const px = value => parseFloat(value);

// The "alt text" annotations of the seven News card-V3 instances in the Figma 1920 frame (13906:15852 .. 15858), in
// card order, verbatim. The promo's text is ours (it carries the quote baked into the artwork, WCAG 1.1.1).
const CARD_ALT = [
  "ASU physician-engineering students wearing white coats at a university event.",
  "Students smiling and participating in an event celebrating ASU's game degree program in Los Angeles.",
  "A person in a white coat working outdoors among debris in a documentary featuring ASU students.",
  "An ASU student wearing an honor shirt poses beside aerospace equipment.",
  PROMO_ALT,
  "ASU researchers in white lab coats gathered around equipment in a university laboratory.",
  "Aerial view of Arizona State University's West Valley campus, showing academic buildings and surrounding green spaces.",
];

const parts = canvasElement => {
  const section = canvasElement.querySelector("section.hp-stories");
  const find = selector => section.querySelector(selector);
  return {
    section,
    grid: find(".hp-stories__grid"),
    lead: find(".hp-stories__lead"),
    eyebrow: find(".hp-stories__eyebrow"),
    heading: find(".hp-stories__heading"),
    dek: find(".hp-stories__dek"),
    more: find(".hp-stories__more"),
    list: find(".hp-stories__cards"),
    items: Array.from(section.querySelectorAll(".hp-stories__cards > li")),
    cards: Array.from(section.querySelectorAll(".hp-stories__card")),
  };
};

const card = (p, index) => {
  const element = p.cards[index];
  return {
    element,
    img: element.querySelector("img"),
    scrim: element.querySelector(".hp-stories__scrim"),
    arrow: element.querySelector(".hp-stories__arrow"),
    text: element.querySelector(".hp-stories__text"),
    title: element.querySelector(".hp-stories__title"),
    wrap: element.querySelector(".hp-stories__sub-wrap"),
    sub: element.querySelector(".hp-stories__sub"),
  };
};

// The resting geometry the CSS derives (design doc D5): container width, row height and the type unit.
const metrics = section => {
  const width = box(section).width;
  const reserve = window.innerWidth <= 1079 ? 69 : 123;
  const cell = Math.min(width * 0.25, 480);
  const row = Math.min(
    (cell * 37) / 32,
    (window.innerHeight - reserve - 24) / 2,
    370
  );
  const unit = Math.max(0.875, Math.min(cell / 320, row / 370));
  return { width, row, unit, cell };
};

const progressOf = grid =>
  parseFloat(grid.style.getPropertyValue("--hp-stories-progress"));

// The scrim is a full-height gradient scaled from the bottom: scaleY(k) starts it at (1 - k) of the card height.
const scrimStart = scrim => {
  const { d } = new DOMMatrixReadOnly(style(scrim).transform);
  return `${Math.round((1 - d) * 1000) / 10}%`;
};

// Everything the markup contract fixes, with or without script.
const expectContract = async p => {
  await expect(p.section.getAttribute("aria-labelledby")).toBe(p.heading.id);
  await expect(p.section.querySelectorAll("h2")).toHaveLength(1);
  await expect(p.heading.textContent).toBe("Stories of excellence");
  await expect(p.heading.querySelector("img")).toBeNull(); // no underline mark on this heading
  await expect(p.eyebrow.textContent).toBe("ASU news");
  await expect(p.dek.textContent).toBe("This is ASU innovation.");
  await expect(p.more.tagName).toBe("A");
  await expect(p.more.getAttribute("href")).toBe(MORE_HREF);
  for (const name of ["btn", "btn-outline-gold", "btn-medium"]) {
    await expect(p.more.classList.contains(name)).toBe(true);
  }
  await expect(p.list.getAttribute("role")).toBe("list");
  await expect(p.items).toHaveLength(7);
  await expect(p.cards).toHaveLength(7);
  p.items.forEach(item => expect(item.getAttribute("role")).toBe("listitem"));
  // data layer attributes (UDS general click convention)
  const ga = (element, text) => {
    expect(element.getAttribute("data-ga")).toBe(text);
    expect(element.getAttribute("data-ga-name")).toBe("onclick");
    expect(element.getAttribute("data-ga-event")).toBe("link");
    expect(element.getAttribute("data-ga-action")).toBe("click");
    expect(element.getAttribute("data-ga-type")).toBe("internal link");
    expect(element.getAttribute("data-ga-region")).toBe("main content");
    expect(element.getAttribute("data-ga-section")).toBe(GA_SECTION);
  };
  ga(p.more, "More stories");
  STORIES.forEach((story, index) => ga(p.cards[index], story.title));
  // DOM order = visual order; the promo is the 5th card (row 2, cell 2)
  const promos = p.cards.filter(c =>
    c.classList.contains("hp-stories__card--promo")
  );
  await expect(promos).toHaveLength(1);
  await expect(p.cards.indexOf(promos[0])).toBe(4);
  STORIES.forEach((story, index) => {
    const c = card(p, index);
    expect(p.cards[index].getAttribute("href")).toBe(storyHref(index));
    expect(c.title.tagName).toBe("H3");
    expect(c.title.textContent).toBe(story.title);
    expect(c.sub.textContent).toBe(story.sub);
    expect(c.arrow.getAttribute("aria-hidden")).toBe("true");
    expect(c.scrim.getAttribute("aria-hidden")).toBe("true");
    expect(c.img.getAttribute("alt")).toBe(CARD_ALT[index]);
  });
};

// The geometry of the 4x2 desktop grid at the current viewport.
const expectDesktopGrid = async p => {
  const m = metrics(p.section);
  const g = box(p.grid);
  const columns = style(p.grid).gridTemplateColumns.split(" ");
  await expect(columns).toHaveLength(4);
  const cellWidth = Math.min(m.width, 1920) / 4;
  await near(g.width, Math.min(m.width, 1920), 1);
  const lead = box(p.lead);
  await near(lead.width, cellWidth, 1);
  await near(lead.height, m.row, 1);
  await near(lead.left, g.left, 1);
  p.cards.forEach((element, index) => {
    const b = box(element);
    const col = (index + 1) % 4;
    const rowIndex = index < 3 ? 0 : 1;
    near(b.width, cellWidth, 1);
    near(b.height, m.row, 1);
    near(b.left - g.left, col * cellWidth, 1);
    near(b.top - g.top, rowIndex * m.row, 1);
  });
  await near(g.height, 2 * m.row, 1);
  return m;
};

// --- server markup ---

// DACW-810: a subhead shown at rest - opaque, unclipped, at least one line tall and inside its card; 14/20 in the
// compact ranges (600px and under, 768 to 900px). 601 to 767px keeps the 16/24 it already showed.
const expectSubShown = (c, { compact = true } = {}) => {
  const s = style(c.sub);
  expect(s.opacity).toBe("1");
  expect(s.clip).not.toBe("rect(0px, 0px, 0px, 0px)");
  expect(box(c.sub).height).toBeGreaterThanOrEqual(19);
  if (compact) {
    expect(px(s.fontSize)).toBe(14);
    expect(px(s.lineHeight)).toBe(20);
  }
  expect(box(c.sub).bottom).toBeLessThanOrEqual(box(c.element).bottom + 0.5);
  // the card grows to fit: the title starts inside the card, below the corner chip
  expect(box(c.title).top).toBeGreaterThanOrEqual(box(c.arrow).bottom);
};

export const NoScript = {
  name: "No script (server markup)",
  globals: viewport(1440),
  render: () => <Harness manual html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    await expectContract(p);
    // parity: the story markup is the contract (the handoff's markup.html)
    const template = document.createElement("template");
    template.innerHTML = storiesHtml();
    await expect(p.section.outerHTML).toBe(
      template.content.firstElementChild.outerHTML
    );
    // no script: the grid is full width and square
    await expect(p.grid.style.getPropertyValue("--hp-stories-progress")).toBe(
      ""
    );
    await near(box(p.grid).width, box(p.section).width, 1);
    await expect(style(p.grid).borderRadius).toBe("0px");
    await expect(style(p.grid).overflow).toBe("visible");
    // the subheads are clipped but still in the accessibility tree
    p.cards.forEach((_, index) => {
      const c = card(p, index);
      expect(style(c.sub).display).not.toBe("none");
      expect(style(c.sub).visibility).toBe("visible");
      expect(style(c.sub).opacity).toBe("0");
      expect(box(c.sub).height).toBe(0);
    });
  },
};

// --- desktop ---

export const Default = {
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    await expectContract(p);
    await waitFor(() => expect(progressOf(p.grid)).toBe(1));
    // every card shows its prototype photo (568x660), not a broken image
    await waitFor(() =>
      p.cards.forEach((_, index) => {
        const { img } = card(p, index);
        expect(img.complete && img.naturalWidth).toBe(568);
        expect(img.naturalHeight).toBe(660);
      })
    );
    const m = await expectDesktopGrid(p);
    // heading tile (design doc D9)
    await expect(style(p.lead).backgroundColor).toBe(GRAY_1);
    await near(px(style(p.heading).fontSize), 32 * m.unit, 0.5);
    await expect(style(p.heading).color).toBe(WHITE);
    await expect(style(p.eyebrow).backgroundColor).toBe(GOLD);
    await expect(style(p.eyebrow).color).toBe(GRAY_1);
    await expect(style(p.more).borderTopColor).toBe(GOLD);
    // cards: flush, square, no shadow, photo overscan, in-flow bottom text
    p.cards.forEach((_, index) => {
      const c = card(p, index);
      const s = style(c.element);
      expect(s.borderRadius).toBe("0px");
      expect(s.boxShadow).toBe("none");
      expect(s.overflow).toBe("hidden");
      expect(style(c.img).position).toBe("absolute");
      near(box(c.img).width, box(c.element).width + 12, 1);
      expect(style(c.title).color).toBe(WHITE);
      expect(style(c.title).fontWeight).toBe("700");
      near(px(style(c.title).fontSize), 24 * m.unit, 0.5);
      expect(style(c.sub).opacity).toBe("0");
      expect(scrimStart(c.scrim)).toBe("50%");
      expect(style(c.arrow).borderTopColor).toBe(WHITE);
      expect(style(c.arrow).backgroundColor).not.toBe(WHITE);
      near(box(c.arrow).width, 24 * m.unit, 0.5);
      // text sits bottom-left, 24px (scaled) from the edges
      near(box(c.element).bottom - box(c.text).bottom, 0, 1);
      near(box(c.title).left - box(c.element).left, 24 * m.unit, 1);
    });
    await expect(entry.initStories === initStories).toBe(true);
  },
};

export const Hover = {
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const c = card(p, 1);
    const before = box(c.element);
    await expect(style(c.sub).opacity).toBe("0");
    forceHover(c.element);
    await waitFor(() => expect(style(c.sub).opacity).toBe("1"));
    await waitFor(() => expect(scrimStart(c.scrim)).toBe("0%"));
    await waitFor(() => expect(box(c.sub).height).toBeGreaterThan(20));
    // the chip inverts: white fill, Gray 3 arrow
    await waitFor(() => expect(style(c.arrow).backgroundColor).toBe(WHITE));
    await expect(style(c.arrow).color).toBe(GRAY_3);
    // the card box does not move or resize, and stays flush and square
    const after = box(c.element);
    await near(after.top, before.top, 0.5);
    await near(after.height, before.height, 0.5);
    await near(after.width, before.width, 0.5);
    // the hovered card rises above its flush neighbours with the Figma hover shadow; still square
    await expect(style(c.element).boxShadow).toBe(LIFT_SHADOW);
    await expect(style(c.element).zIndex).toBe("4");
    await expect(style(c.element).borderRadius).toBe("0px");
    // the title rose by the subhead's height
    await near(
      box(c.element).bottom - box(c.sub).bottom,
      px(style(c.text).paddingBottom),
      1
    );
    forceHover(c.element, false);
    await waitFor(() => expect(style(c.sub).opacity).toBe("0"));
    await waitFor(() => expect(scrimStart(c.scrim)).toBe("50%"));
    await waitFor(() => expect(style(c.element).boxShadow).toBe("none"));
    // the shadow of an edge card is not clipped at full width
    await expect(style(p.grid).overflow).toBe("visible");
    // a real pointer reveals the same state (only where the test runner provides one)
    if (realPointer.available) {
      await realPointer.hover(c.element);
      await waitFor(() => expect(style(c.sub).opacity).toBe("1"));
      await waitFor(() => expect(scrimStart(c.scrim)).toBe("0%"));
      await realPointer.unhover(c.element);
      await waitFor(() => expect(style(c.sub).opacity).toBe("0"));
    }
    // end on the hover state, as the story shows it
    forceHover(c.element);
    await waitFor(() => expect(style(c.sub).opacity).toBe("1"));
  },
};

export const ScrollOpening = {
  name: "Scroll opening",
  globals: viewport(1440),
  render: () => <Harness before="120vh" after="120vh" html={storiesHtml()} />,
  parameters: {
    docs: {
      description: {
        story:
          "The section sits between blank spacers so the real motion can be scrolled: the grid is inset 48px with 4px corners when it enters at the bottom of the window and reaches full width with square corners as it rises under the header. It reverses on scroll up.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    await waitFor(() => expect(progressOf(p.grid)).toBe(0));
    await near(box(p.grid).width, box(p.section).width - 96, 1);
    await expect(style(p.grid).borderRadius).toBe("4px");
  },
};

export const FocusVisible = {
  name: "Focus visible",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const c = card(p, 2);
    c.element.focus();
    await expect(c.element.matches(":focus-visible")).toBe(true);
    // the ring is drawn above the photo (a pseudo-element), the theme's global ring is cancelled
    await expect(style(c.element, "::after").boxShadow).toBe(RING_SHADOW);
    await expect(style(c.element, "::after").zIndex).toBe("3");
    await waitFor(() => expect(style(c.element).boxShadow).toBe(LIFT_SHADOW));
    await expect(style(c.element).outlineStyle).toBe("none");
    await expect(style(c.element, "::after").outlineColor).toBe(
      "rgba(0, 0, 0, 0)"
    );
    // focus reveals exactly what hover reveals
    await waitFor(() => expect(style(c.sub).opacity).toBe("1"));
    await waitFor(() => expect(scrimStart(c.scrim)).toBe("0%"));
    await waitFor(() => expect(style(c.arrow).backgroundColor).toBe(WHITE));
    // visited links keep white text
    await expect(style(c.title).color).toBe(WHITE);
    c.element.blur();
    await waitFor(() => expect(style(c.sub).opacity).toBe("0"));
    // no ring after a pointer click (brand QA precedent)
    if (!realPointer.available) return;
    await realPointer.hover(c.element);
    await realPointer.unhover(c.element);
    await expect(style(c.element, "::after").boxShadow).toBe("none");
    await realKeyboard.press("Tab");
  },
};

export const Desktop1280 = {
  name: "Desktop 1280",
  tags: ["!dev"],
  globals: viewport(1280),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1280, 800);
    const p = parts(canvasElement);
    await waitFor(() => expect(progressOf(p.grid)).toBe(1));
    const m = await expectDesktopGrid(p);
    // (800 - 123 - 24) / 2: shorter than Figma's 370 because both rows fit the window
    await near(m.row, 326.5, 0.5);
  },
};

export const Desktop1024 = {
  name: "Desktop 1024",
  tags: ["!dev"],
  globals: viewport(1024),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1024, 768);
    const p = parts(canvasElement);
    await waitFor(() => expect(progressOf(p.grid)).toBe(1));
    const m = await expectDesktopGrid(p);
    // narrower reserve (69px) below 1080px
    await near(
      m.row,
      Math.min((m.cell * 37) / 32, (768 - 69 - 24) / 2, 370),
      0.5
    );
    await expect(
      style(p.section).getPropertyValue("--hp-stories-header-used").trim()
    ).toBe("69px");
  },
};

export const Large1920 = {
  name: "Large 1920",
  globals: viewport(1920),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1920, 1080);
    const p = parts(canvasElement);
    await waitFor(() => expect(progressOf(p.grid)).toBe(1));
    const m = await expectDesktopGrid(p);
    await near(m.row, 370, 0.5);
  },
};

export const UltraWide2560 = {
  name: "Ultra-wide 2560",
  globals: viewport(2560),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(2560, 1440);
    const p = parts(canvasElement);
    await waitFor(() => expect(progressOf(p.grid)).toBe(1));
    const m = await expectDesktopGrid(p);
    // the grid stops at 1920 (cards 480x370) and is centered
    await near(box(p.grid).width, 1920, 1);
    await near(box(p.cards[0]).width, 480, 1);
    await near(box(p.cards[0]).height, 370, 1);
    const g = box(p.grid);
    await near(g.left, (m.width - 1920) / 2, 1);
    // no topo band (brand 2026-11-10): the page shows beside the capped grid
    await expect(p.section.querySelector(".hp-topo")).toBeNull();
    await expect(style(p.lead).backgroundColor).toBe(GRAY_1);
  },
};

// --- opening (design doc D6) ---

export const OpeningProgress = {
  name: "Opening progress",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness before="150vh" after="150vh" html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const spacer = canvasElement.lastElementChild;
    const header = px(
      style(p.section).getPropertyValue("--hp-stories-header-used")
    );
    const vh = window.innerHeight;
    const docTop = () => box(p.section).top + window.scrollY;
    const after = () => box(spacer).top + window.scrollY;
    const settle = async target => {
      window.scrollTo({ top: docTop() - target, behavior: "instant" });
      await frame();
      await frame();
    };
    const measure = async top => {
      await settle(top);
      const expected = openingProgress(box(p.section).top, vh, header);
      await waitFor(() => expect(progressOf(p.grid)).toBeCloseTo(expected, 1));
      return {
        p: progressOf(p.grid),
        width: box(p.grid).width,
        radius: px(style(p.grid).borderRadius),
        height: box(p.section).height,
        next: after(),
        section: box(p.section).width,
        clip: style(p.grid).overflow,
      };
    };
    const start = vh * 0.9;
    const end = header + 48;
    const a = await measure(start); // p = 0
    const b = await measure((start + end) / 2); // p = .5
    const c = await measure(end); // p = 1
    await near(a.p, 0, 0.02);
    await near(b.p, 0.5, 0.05);
    await near(c.p, 1, 0.02);
    await near(a.width, a.section - 96, 1);
    await near(c.width, c.section, 1);
    await expect(a.clip).toBe("hidden");
    await expect(c.clip).toBe("visible");
    await near(a.radius, 4, 0.1);
    await near(c.radius, 0, 0.1);
    await expect(b.width).toBeGreaterThan(a.width);
    await expect(b.width).toBeLessThan(c.width);
    // the opening cannot move anything: same section height, same next-sibling position (no layout shift)
    await near(b.height, a.height, 0.5);
    await near(c.height, a.height, 0.5);
    await near(b.next, a.next, 0.5);
    await near(c.next, a.next, 0.5);
    // reversible
    const back = await measure((start + end) / 2);
    await near(back.p, b.p, 0.05);
    // one write per frame under an event burst
    let writes = 0;
    const original = p.grid.style.setProperty.bind(p.grid.style);
    p.grid.style.setProperty = (...args) => {
      writes += 1;
      return original(...args);
    };
    window.scrollTo({ top: docTop() - start + 20, behavior: "instant" });
    for (let i = 0; i < 20; i += 1) window.dispatchEvent(new Event("scroll"));
    await frame();
    await frame();
    await expect(writes).toBeLessThanOrEqual(2);
    delete p.grid.style.setProperty;
  },
};

export const OpeningOff = {
  name: "Opening off",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness before="150vh" after="150vh" html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const full = () => {
      near(box(p.grid).width, box(p.section).width, 1);
      expect(style(p.grid).borderRadius).toBe("0px");
    };
    // on: the grid below the fold is inset
    await waitFor(() => expect(progressOf(p.grid)).toBe(0));
    // reduced motion: full width, the property is removed, scrolling writes nothing
    await emulateReducedMotion(true);
    await waitFor(() =>
      expect(p.grid.style.getPropertyValue("--hp-stories-progress")).toBe("")
    );
    full();
    window.scrollTo({
      top: box(p.section).top + window.scrollY - 300,
      behavior: "instant",
    });
    await frame();
    await frame();
    await expect(p.grid.style.getPropertyValue("--hp-stories-progress")).toBe(
      ""
    );
    await emulateReducedMotion(false);
    await waitFor(() =>
      expect(p.grid.style.getPropertyValue("--hp-stories-progress")).not.toBe(
        ""
      )
    );
    // tablet (900px and under): full width, no property
    await resizeViewport(900, 900);
    await waitFor(() =>
      expect(p.grid.style.getPropertyValue("--hp-stories-progress")).toBe("")
    );
    full();
    await resizeViewport(901, 900);
    await waitFor(() =>
      expect(p.grid.style.getPropertyValue("--hp-stories-progress")).not.toBe(
        ""
      )
    );
    window.scrollTo({ top: 0, behavior: "instant" });
  },
};

// --- tablet and phone ---

export const Tablet768 = {
  name: "Tablet 768",
  globals: viewport(768),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(768, 1024);
    const p = parts(canvasElement);
    await waitFor(() =>
      expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(4)
    );
    const width = box(p.section).width;
    const cellWidth = width / 4;
    const cellHeight = (cellWidth * 37) / 32;
    const g = box(p.grid);
    // brand 2026-11-10 (Figma 768 frame 15230:9792): 4 across, 192 x 222 tiles, the heading tile first and the
    // seven cards filling the rest of 2 rows
    await near(cellWidth, 192, 0.5);
    const lead = box(p.lead);
    await near(lead.width, cellWidth, 1);
    await near(lead.height, cellHeight, 1);
    await near(lead.left, g.left, 1);
    p.cards.forEach((element, index) => {
      const b = box(element);
      near(b.width, cellWidth, 1);
      near(b.height, cellHeight, 1);
      near(b.left - g.left, ((index + 1) % 4) * cellWidth, 1);
      near(b.top - g.top, Math.floor((index + 1) / 4) * cellHeight, 1);
    });
    await near(g.height, 2 * cellHeight, 1);
    // the gold promo is row 2, second column
    await near(box(p.cards[4]).top - g.top, cellHeight, 1);
    await near(box(p.cards[4]).left - g.left, cellWidth, 1);
    // no opening, no gaps, square; the page background is white; QA row 60: nothing under the grid, so the
    // next section's background meets it
    await expect(style(p.grid).borderRadius).toBe("0px");
    await near(g.width, width, 1);
    await expect(style(p.section).backgroundColor).toBe(WHITE);
    await near(box(p.section).bottom - box(p.grid).bottom, 0, 0.5);
    // the Figma 768 type: 24/24 heading, no dek, 16/20 titles; DACW-810: every subhead (the promo's too) is shown at
    // rest, 14/20, inside its card (touch and narrow screens have no hover to reveal it)
    await expect(px(style(p.heading).fontSize)).toBe(24);
    await expect(px(style(p.heading).lineHeight)).toBe(24);
    await expect(style(p.dek).display).toBe("none");
    p.cards.forEach((_, index) => {
      const c = card(p, index);
      expect(px(style(c.title).fontSize)).toBe(16);
      expect(px(style(c.title).lineHeight)).toBe(20);
      expectSubShown(c);
      expect(scrimStart(c.scrim)).toBe("0%");
    });
    // the More stories button stays inside its 192px tile
    await expect(box(p.more).right).toBeLessThanOrEqual(box(p.lead).right);
  },
};

export const Phone393 = {
  name: "Phone 393",
  globals: viewport(393),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(393, 852);
    const p = parts(canvasElement);
    await waitFor(() =>
      expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(2)
    );
    const width = box(p.section).width;
    const cellWidth = width / 2;
    const cellHeight = (cellWidth * 37) / 32;
    const g = box(p.grid);
    // Figma 375 (brand-confirmed): the heading tile is the first cell and the seven cards fill 4 rows of 2
    // (no swipe row); flush, square, no shadow at rest
    const lead = box(p.lead);
    await near(lead.width, cellWidth, 1);
    await near(lead.height, cellHeight, 1);
    await near(lead.left, g.left, 1);
    p.cards.forEach((element, index) => {
      const b = box(element);
      near(b.width, cellWidth, 1);
      near(b.height, cellHeight, 1);
      near(b.left - g.left, ((index + 1) % 2) * cellWidth, 1);
      near(b.top - g.top, Math.floor((index + 1) / 2) * cellHeight, 1);
      expect(style(element).borderRadius).toBe("0px");
      expect(style(element).boxShadow).toBe("none");
    });
    await near(g.height, 4 * cellHeight, 1);
    await expect(
      canvasElement.querySelector(".hp-stories__controls")
    ).toBeNull();
    // the tile: 32px/16px padding, 16px gap, 24/24 heading, no dek
    await near(px(style(p.lead).paddingLeft), 16, 0.5);
    await near(px(style(p.lead).paddingTop), 32, 0.5);
    await near(px(style(p.lead).rowGap), 16, 0.5);
    await expect(style(p.lead).backgroundColor).toBe(GRAY_1);
    await expect(px(style(p.heading).fontSize)).toBe(24);
    await expect(px(style(p.heading).lineHeight)).toBe(24);
    await expect(style(p.dek).display).toBe("none");
    // the cards: 16px padding, 16/20 title, chip 16px from the corner, full-height scrim; DACW-810: the subhead is
    // shown at rest
    p.cards.forEach((element, index) => {
      const c = card(p, index);
      expect(px(style(c.text).paddingLeft)).toBe(16);
      expect(px(style(c.text).paddingBottom)).toBe(16);
      expect(px(style(c.title).fontSize)).toBe(16);
      expect(px(style(c.title).lineHeight)).toBe(20);
      near(box(element).right - box(c.arrow).right, 16, 1);
      near(box(c.arrow).top - box(element).top, 16, 1);
      expect(scrimStart(c.scrim)).toBe("0%");
      expectSubShown(c);
    });
    // the promo's artwork sits whole on its gold
    const promo = card(p, 4);
    await expect(style(promo.element).backgroundColor).toBe(GOLD);
    await expect(style(promo.img).objectFit).toBe("contain");
    // white page behind, nothing under the grid (QA row 60), no opening
    await expect(style(p.section).backgroundColor).toBe(WHITE);
    await near(box(p.section).bottom - box(p.grid).bottom, 0, 0.5);
    await expect(p.grid.style.getPropertyValue("--hp-stories-progress")).toBe(
      ""
    );
  },
};

export const BreakpointCrossing = {
  name: "Breakpoint crossing",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness before="150vh" after="150vh" html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const progress = () =>
      p.grid.style.getPropertyValue("--hp-stories-progress");
    await waitFor(() => expect(progress()).not.toBe(""));
    // 901 -> 900: opening off, 4 across at tablet with the phone type (Figma 768)
    await resizeViewport(900, 900);
    await waitFor(() => expect(progress()).toBe(""));
    await expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(4);
    await expect(style(p.dek).display).toBe("none");
    await expect(px(style(card(p, 0).title).fontSize)).toBe(16);
    await resizeViewport(768, 900);
    await expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(4);
    // 767: two columns with the full-size type (601 to 767)
    await resizeViewport(767, 900);
    await waitFor(() => expect(style(p.dek).display).not.toBe("none"));
    await expect(px(style(card(p, 0).title).fontSize)).toBe(24);
    await expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(2);
    // 767 -> 600 -> 601: the phone step (Figma 375) has smaller type and no dek, in the same two columns
    await resizeViewport(600, 900);
    await waitFor(() => expect(style(p.dek).display).toBe("none"));
    await expect(px(style(card(p, 0).title).fontSize)).toBe(16);
    await expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(2);
    await resizeViewport(601, 900);
    await waitFor(() => expect(style(p.dek).display).not.toBe("none"));
    await expect(px(style(card(p, 0).title).fontSize)).toBe(24);
    await expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(2);
    // back up: the opening returns
    await resizeViewport(901, 900);
    await waitFor(() => expect(progress()).not.toBe(""));
    await expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(4);
  },
};

// --- data layer ---

export const DataLayer = {
  name: "Data layer",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    // a click on a fragment link must not change the location of the test page
    const stop = e => e.preventDefault();
    canvasElement.addEventListener("click", stop);
    window.dataLayer = [];
    initDataLayer(); // the theme's handler: one click listener per [data-ga] element
    const event = text => ({
      name: "onclick",
      event: "link",
      action: "click",
      type: "internal link",
      region: "main content",
      section: GA_SECTION,
      text,
    });
    // nothing is pushed by hover, focus or the reveal
    forceHover(p.cards[0]);
    p.cards[1].focus();
    await frame();
    await expect(window.dataLayer).toEqual([]);
    forceHover(p.cards[0], false);
    // one event per click, lower-cased title as the text; the promo like every other card
    p.cards[0].click();
    await expect(window.dataLayer).toEqual([
      event(STORIES[0].title.toLowerCase()),
    ]);
    p.cards[4].click();
    await expect(window.dataLayer).toHaveLength(2);
    await expect(window.dataLayer[1]).toEqual(
      event(STORIES[4].title.toLowerCase())
    );
    p.more.click();
    await expect(window.dataLayer).toHaveLength(3);
    await expect(window.dataLayer[2]).toEqual(event("more stories"));
    canvasElement.removeEventListener("click", stop);
    window.dataLayer = [];
    window.scrollTo({ top: 0, behavior: "instant" });
  },
};

// --- script contract ---

export const InitContract = {
  name: "Init contract",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => (
    <>
      <Harness manual html={storiesHtml({ id: "stories-a" })} />
      <Harness manual before="150vh" html={storiesHtml({ id: "stories-b" })} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const sections = Array.from(
      canvasElement.querySelectorAll("section.hp-stories")
    );
    await expect(sections).toHaveLength(2);
    await expect(sections[0].getAttribute("aria-labelledby")).toBe("stories-a");
    await expect(sections[1].getAttribute("aria-labelledby")).toBe("stories-b");
    await expect(document.querySelectorAll("#stories-a")).toHaveLength(1);
    const [first, second] = sections.map(section =>
      section.querySelector(".hp-stories__grid")
    );
    const value = grid => grid.style.getPropertyValue("--hp-stories-progress");
    // idempotent: a second call binds nothing new
    const cleanup = initStories(canvasElement);
    const again = initStories(canvasElement);
    await waitFor(() => expect(value(first)).not.toBe(""));
    await waitFor(() => expect(value(second)).not.toBe(""));
    // two instances are independent: the first is at the top (open), the second is below the fold (inset)
    await expect(parseFloat(value(first))).toBe(1);
    await expect(parseFloat(value(second))).toBe(0);
    again();
    // cleanup removes the properties
    cleanup();
    await expect(value(first)).toBe("");
    await expect(value(second)).toBe("");
    // calling cleanup twice is harmless
    cleanup();
    // and the public entry exports it
    await expect(entry.initStories === initStories).toBe(true);
  },
};

export const StylesheetContract = {
  name: "Stylesheet contract",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const c = card(p, 0);
    // durations from the Figma hover spec and the ticket (0.4s height, 0.3s opacity, 0.25s chip); the easing is ours:
    // one decelerating curve for the whole reveal so it starts at once (the Material curve read as a lag)
    const EASE = "cubic-bezier(0.33, 1, 0.68, 1)";
    await expect(style(c.wrap).transitionProperty).toBe("grid-template-rows");
    await expect(style(c.wrap).transitionDuration).toBe("0.4s");
    await expect(style(c.wrap).transitionTimingFunction).toBe(EASE);
    await expect(style(c.sub).transitionProperty).toBe("opacity");
    await expect(style(c.sub).transitionDuration).toBe("0.3s");
    await expect(style(c.sub).transitionTimingFunction).toBe(EASE);
    await expect(style(c.arrow).transitionProperty).toBe(
      "background-color, color"
    );
    await expect(style(c.arrow).transitionDuration).toBe("0.25s, 0.25s");
    await expect(style(c.scrim).transitionProperty).toBe("transform");
    await expect(style(c.scrim).transitionDuration).toBe("0.4s");
    await expect(style(c.scrim).transitionTimingFunction).toBe(EASE);
    // containment keeps the width change inside the grid; the section is the size container
    await expect(style(p.grid).contain).toContain("layout");
    await expect(style(p.section).containerType).toBe("inline-size");
    // the scrim is an alpha gradient (no blend mode)
    await expect(style(c.scrim).mixBlendMode).toBe("normal");
    await expect(style(c.scrim).backgroundImage).toContain("linear-gradient");
    // desktop-first: no min-width rule for this component (design doc D17 of the hero, D7 here)
    const offenders = [];
    walkRules((rule, conditions) => {
      if (
        /\.hp-stories/.test(rule.selectorText) &&
        conditions.some(condition =>
          condition
            .split(",")
            .some(
              part =>
                /min-width/.test(part) &&
                part.trim() !== "(min-width: 768px) and (max-width: 900px)"
            )
        )
      ) {
        offenders.push(`${conditions.join(" and ")} ${rule.selectorText}`);
      }
    });
    // nothing to hover (touch screens of any width, tablets, phones): the subhead is always shown and the
    // scrim is full height. A story cannot emulate touch input here (the runner's emulation session is shared
    // by parallel files), so the media query itself is asserted.
    let touchRule = false;
    walkRules((rule, conditions) => {
      if (
        rule.selectorText === ".hp-stories__card .hp-stories__sub" &&
        conditions.some(
          condition =>
            condition.includes("hover: none") &&
            condition.includes("max-width: 900px")
        )
      ) {
        touchRule = rule.style.opacity === "1";
      }
    });
    await expect(touchRule).toBe(true);
    // the 768px tablet band (4 across) is the one documented exception: it is bounded by max-width 900px, so no width falls between two layouts
    await expect(offenders).toEqual([]);
  },
};

export const Fallbacks = {
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness manual before="150vh" html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const progress = () =>
      p.grid.style.getPropertyValue("--hp-stories-progress");
    const { IntersectionObserver: observer, matchMedia } = window;
    try {
      // no IntersectionObserver: stay static (full width), never a permanent scroll listener
      window.IntersectionObserver = undefined;
      let cleanup = initStories(canvasElement);
      await expect(progress()).toBe("");
      await near(box(p.grid).width, box(p.section).width, 1);
      cleanup();
      window.IntersectionObserver = observer;
      // no matchMedia: counts as a phone (no opening)
      window.matchMedia = undefined;
      cleanup = initStories(canvasElement);
      await expect(progress()).toBe("");
      cleanup();
    } finally {
      window.IntersectionObserver = observer;
      window.matchMedia = matchMedia;
    }
  },
};

// --- promo, zoom and contrast ---

export const PromoCard = {
  name: "Promo card",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const promo = card(p, 4);
    await expect(promo.img.getAttribute("alt")).toBe(PROMO_ALT);
    await expect(promo.img.getAttribute("src")).toBe(photoSrc(6));
    await expect(promo.arrow).toBeTruthy();
    await expect(promo.scrim).toBeTruthy();
    // the same hover pattern as the news cards
    await expect(style(promo.sub).opacity).toBe("0");
    forceHover(promo.element);
    await waitFor(() => expect(style(promo.sub).opacity).toBe("1"));
    await waitFor(() => expect(scrimStart(promo.scrim)).toBe("0%"));
    forceHover(promo.element, false);
    // the link's text (its accessible name) does not change with the width
    const name = `${promo.img.alt} ${promo.element.textContent}`;
    await resizeViewport(768, 1024);
    await waitFor(() =>
      expect(style(p.grid).gridTemplateColumns.split(" ")).toHaveLength(4)
    );
    await expect(`${promo.img.alt} ${promo.element.textContent}`).toBe(name);
    // DACW-810: at tablet width the promo's subhead is shown at rest like the others
    await waitFor(() => expectSubShown(promo));
  },
};

export const ZoomAndSpacing = {
  name: "Zoom and text spacing",
  tags: ["!dev"],
  globals: viewport(1024),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(901, 600);
    const p = parts(canvasElement);
    const c = card(p, 0);
    await waitFor(() => expect(progressOf(p.grid)).toBe(1));
    // the type unit never falls below the .875 floor: the title stays >= 21px (large text), the subhead >= 14px
    await expect(px(style(c.title).fontSize)).toBeGreaterThanOrEqual(20.99);
    // DACW-814: the gold ASU news chip is 12px in the design and never drops below it (it fell to 10.5px here), and
    // keeps its 28px height: 12px line + 2 x 8px padding
    const chip = style(p.eyebrow);
    await expect(px(chip.fontSize)).toBeGreaterThanOrEqual(11.99);
    await expect(px(chip.lineHeight)).toBeGreaterThanOrEqual(11.99);
    await expect(box(p.eyebrow).height).toBeGreaterThanOrEqual(27.99);
    forceHover(c.element);
    await expect(px(style(c.sub).fontSize)).toBeGreaterThanOrEqual(13.99);
    // WCAG 1.4.12 overrides: a long title grows its card instead of being clipped
    const override = document.createElement("style");
    override.textContent =
      ".hp-stories * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } .hp-stories p { margin-bottom: 2em !important; }";
    document.head.appendChild(override);
    try {
      c.title.textContent =
        "A new generation of physician-engineers begins at ASU and reshapes how medicine is taught";
      await waitFor(() => {
        const t = box(c.text);
        const e = box(c.element);
        expect(t.top).toBeGreaterThanOrEqual(e.top - 0.5);
        expect(t.bottom).toBeLessThanOrEqual(e.bottom + 0.5);
      });
      await expect(box(c.element).height).toBeGreaterThan(
        metrics(p.section).row
      );
    } finally {
      override.remove();
    }
  },
};

export const SubheadAtRest = {
  name: "DACW-810: subheads at rest on touch and narrow screens",
  tags: ["!dev"],
  globals: viewport(1024),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    const p = parts(canvasElement);
    const all = () => p.cards.map((_, index) => card(p, index));
    // a 320px window with a mouse (desktop zoomed to 400%): shown at rest, no hover needed (1.4.10 Reflow)
    await resizeViewport(320, 640);
    await waitFor(() => all().forEach(expectSubShown));
    // phone landscape and the 4-across tablet range, up to 900px
    for (const [width, height] of [
      [600, 900],
      [767, 900],
      [844, 390],
      [900, 900],
    ]) {
      await resizeViewport(width, height);
      const compact = width <= 600 || width >= 768;
      await waitFor(() => all().forEach(c => expectSubShown(c, { compact })));
    }
    // a desktop with a mouse keeps the hover/focus reveal (Brand 2026-12-02: not at rest at every width)
    await resizeViewport(1280, 800);
    // an earlier story can leave the test's real pointer over a card: move it off
    await realPointer.hover(p.lead);
    await waitFor(() =>
      all().forEach(c => {
        expect(style(c.sub).opacity).toBe("0");
        expect(box(c.sub).height).toBeLessThanOrEqual(1);
      })
    );
    // touch (no hover) at desktop widths: shown at rest (desktop type, so only the visibility is checked)
    await emulateTouchInput(true);
    try {
      await resizeViewport(1280, 800);
      await waitFor(() =>
        all().forEach(c => {
          expect(style(c.sub).opacity).toBe("1");
          expect(box(c.sub).height).toBeGreaterThan(4);
        })
      );
      // a touch laptop at 1024 with WCAG 1.4.12 text spacing: the text grows the card and stays below the chip
      await resizeViewport(1024, 768);
      const spacing = document.createElement("style");
      spacing.textContent =
        ".hp-stories * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } .hp-stories p { margin-bottom: 2em !important; }";
      document.head.append(spacing);
      const first = card(p, 0);
      const original = first.title.textContent;
      first.title.textContent =
        "A new generation of physician-engineers begins at ASU and reshapes how medicine is taught";
      try {
        await waitFor(() =>
          all().forEach(c => {
            expect(box(c.title).top).toBeGreaterThanOrEqual(
              box(c.arrow).bottom
            );
            expect(box(c.sub).bottom).toBeLessThanOrEqual(
              box(c.element).bottom + 0.5
            );
          })
        );
      } finally {
        spacing.remove();
        first.title.textContent = original;
      }
    } finally {
      await emulateTouchInput(false);
    }
    // every subhead stays in the accessibility tree at every width
    all().forEach((c, index) => {
      expect(style(c.sub).display).not.toBe("none");
      expect(c.element.textContent).toContain(STORIES[index].sub);
    });
  },
};

export const OddWindowSizes = {
  name: "Narrow and short windows",
  tags: ["!dev"],
  globals: viewport(1024),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    const p = parts(canvasElement);
    // every cell of a row is as tall as the tallest: no dark strip under a card beside a taller tile
    const expectEvenRows = async () => {
      const cells = [p.lead, ...p.items].map(box);
      const rows = new Map();
      cells.forEach(b => {
        const key = Math.round(b.top);
        rows.set(key, [...(rows.get(key) || []), b.height]);
      });
      rows.forEach(heights =>
        expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1.5)
      );
    };
    // 320px phone: the tile is taller than the 32:37 cards beside it
    await resizeViewport(320, 640);
    await waitFor(expectEvenRows);
    // a short desktop window (devtools docked): the tile needs more than the row, so both rows grow together
    await resizeViewport(1280, 400);
    await waitFor(expectEvenRows);
    await resizeViewport(901, 320);
    await waitFor(expectEvenRows);
  },
};

// --- WWWCMS-236 QA round 2026-11-05: the More stories button, the scrim seam and the card alt text ---

// Collects the CSS transitions a real pointer starts on `element` (paused as they start, so a test can read them at a
// chosen time); returns `stop()` and the list.
const watchTransitions = element => {
  const runs = [];
  const onRun = event => {
    if (event.target !== element) return;
    const animation = element
      .getAnimations()
      .find(a => a.transitionProperty === event.propertyName);
    if (animation && !runs.includes(animation)) {
      animation.pause();
      runs.push(animation);
    }
  };
  element.addEventListener("transitionrun", onRun);
  return {
    runs,
    stop: () => element.removeEventListener("transitionrun", onRun),
  };
};

const alphaOf = color => {
  const m = color.match(/rgba?\(([^)]+)\)/);
  const parts = m[1].split(",").map(Number);
  return parts.length === 4 ? parts[3] : 1;
};

const channels = color =>
  color
    .match(/[\d.]+/g)
    .slice(0, 3)
    .map(Number);

export const MoreButton = {
  name: "More button",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    const p = parts(canvasElement);
    const icon = p.more.querySelector("svg");
    // Figma Button / UDS medium (the same size as the hero and reimagine buttons): 14px text, 2px border, pill
    for (const [width, height] of [
      [1440, 900],
      [1920, 1080],
      [768, 1024],
      [393, 852],
      [320, 640],
    ]) {
      await resizeViewport(width, height);
      await frame();
      await frame();
      const s = style(p.more);
      await expect(px(s.fontSize)).toBe(14);
      await expect(px(s.borderTopWidth)).toBe(2);
      await expect(px(s.borderTopLeftRadius)).toBeGreaterThanOrEqual(100);
      // UDS medium: 16px line + 2 x 8px padding + 2 x 2px border
      await near(box(p.more).height, 36, 0.5);
      // the arrow is a 14 x 14 box, 8px after the text
      await near(box(icon).width, 14, 0.1);
      await near(box(icon).height, 14, 0.1);
      const range = document.createRange();
      range.selectNodeContents(p.more.firstChild);
      const text = range.getBoundingClientRect();
      await near(box(icon).left - text.right, 8, 0.5);
      // width = text + gap + arrow + 2 x (16px padding + 2px border), whatever the font
      await near(box(p.more).width, text.width + 8 + 14 + 36, 1);
      // it stays inside its tile, down to a 320px phone
      await expect(box(p.more).right).toBeLessThanOrEqual(box(p.lead).right);
      await expect(box(p.more).height).toBeLessThan(box(p.lead).height);
    }
  },
};

export const MoreButtonHover = {
  name: "More button hover",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    if (!realPointer.available) return;
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const more = p.more;
    await expect(style(more).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    const watch = watchTransitions(more);
    try {
      await realPointer.hover(more);
      await waitFor(() => expect(watch.runs.length).toBeGreaterThan(0));
      const byProperty = Object.fromEntries(
        watch.runs.map(a => [a.transitionProperty, a])
      );
      // the fill and the text colour both ease over 0.2s (the prototype's `background .2s ease, color .2s ease`)
      for (const property of ["background-color", "color"]) {
        const animation = byProperty[property];
        await expect(animation).toBeDefined();
        const timing = animation.effect.getComputedTiming();
        await expect(timing.duration).toBe(200);
        await expect(animation.effect.getTiming().easing).toBe("ease");
      }
      // halfway the fill is part transparent and the text is between gold and Gray 1: a smooth change, not a snap
      byProperty["background-color"].currentTime = 100;
      byProperty.color.currentTime = 100;
      await frame();
      const midAlpha = alphaOf(style(more).backgroundColor);
      await expect(midAlpha).toBeGreaterThan(0);
      await expect(midAlpha).toBeLessThan(1);
      const [red] = channels(style(more).color);
      await expect(red).toBeGreaterThan(25);
      await expect(red).toBeLessThan(255);
      watch.runs.forEach(a => a.finish());
      // the end state: gold fill, Gray 1 text, and no growth (the theme scales .btn 1.05 from 992px; an outline
      // button only fills)
      await waitFor(() => expect(style(more).backgroundColor).toBe(GOLD));
      await expect(style(more).color).toBe(GRAY_1);
      await expect(style(more).borderTopColor).toBe(GOLD);
      await expect(style(more).transform).toBe("none");
    } finally {
      watch.stop();
      await realPointer.unhover(more);
    }
    // reduced motion: the same end state, reached without a transition
    await waitFor(() =>
      expect(style(more).backgroundColor).toBe("rgba(0, 0, 0, 0)")
    );
    await emulateReducedMotion(true);
    const still = watchTransitions(more);
    try {
      await realPointer.hover(more);
      await waitFor(() => expect(style(more).backgroundColor).toBe(GOLD));
      await expect(still.runs).toHaveLength(0);
      await expect(style(more).transform).toBe("none");
    } finally {
      still.stop();
      await realPointer.unhover(more);
      await emulateReducedMotion(false);
    }
  },
};

export const MoreButtonFocus = {
  name: "More button focus",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    p.more.focus();
    await expect(p.more.matches(":focus-visible")).toBe(true);
    // keyboard focus shows a ring and keeps the gold text
    const s = style(p.more);
    await expect(s.boxShadow !== "none" || s.outlineStyle !== "none").toBe(
      true
    );
    await expect(s.color).toBe(GOLD);
    p.more.blur();
  },
};

// Widths from the QA sheet where a card boundary falls on a half pixel (width / 4 ends in .25), and a control with whole
// pixels. The pixel check itself is tests/stories-grid-scrim.spec.mjs (this runner scales its iframe).
const SEAM_WIDTHS = [965, 969, 973, 1817, 968];

export const ScrimGeometry = {
  name: "Scrim geometry",
  tags: ["!dev"],
  globals: viewport(965),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    const p = parts(canvasElement);
    // park the real pointer on the heading tile: a card under it would be mid-reveal after a resize
    await realPointer.hover(p.lead);
    const off = [];
    for (const width of SEAM_WIDTHS) {
      await resizeViewport(width, 900);
      await waitFor(() => expect(progressOf(p.grid)).toBe(1));
      // every scrim at rest (a card the pointer just left is still easing back)
      await waitFor(() =>
        p.cards.forEach((_, index) =>
          expect(scrimStart(card(p, index).scrim)).toBe("50%")
        )
      );
      await frame();
      await frame();
      p.cards.forEach((element, index) => {
        const c = card(p, index);
        const cardBox = box(element);
        const scrim = box(c.scrim);
        const label = `${width}px card ${index}`;
        // a pixel of overscan on both sides and below, clipped by the card: no half-pixel edge can show the photo
        if (cardBox.left - scrim.left < 0.95)
          off.push(`${label}: left overhang ${cardBox.left - scrim.left}`);
        if (scrim.right - cardBox.right < 0.95)
          off.push(`${label}: right overhang ${scrim.right - cardBox.right}`);
        if (scrim.bottom - cardBox.bottom < 0.95)
          off.push(
            `${label}: bottom overhang ${scrim.bottom - cardBox.bottom}`
          );
        // at rest it covers the lower half (its transform scales it from the bottom)
        const top = cardBox.bottom + 1 - 0.5 * (cardBox.height + 1);
        if (Math.abs(scrim.top - top) > 0.05)
          off.push(
            `${label}: top ${scrim.top} vs ${top} (transform ${style(c.scrim).transform}, card h ${cardBox.height}, scrim h ${scrim.height})`
          );
      });
    }
    await expect(off).toEqual([]);
    // revealed, it covers the whole card
    const c = card(p, 1);
    forceHover(c.element);
    await waitFor(() => expect(scrimStart(c.scrim)).toBe("0%"));
    await waitFor(() =>
      expect(box(c.scrim).top).toBeLessThanOrEqual(box(c.element).top + 0.05)
    );
    forceHover(c.element, false);
  },
};

export const CardAlt = {
  name: "Card alt text",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const view = within(canvasElement);
    // every photo has the Figma alt text; the link's name is the alt text, the title and the subhead (the subhead is
    // clipped, never display: none, so the name does not depend on the width or on hover)
    await expect(view.getAllByRole("img")).toHaveLength(STORIES.length);
    STORIES.forEach((story, index) => {
      const link = view.getByRole("link", {
        name: name =>
          name.includes(CARD_ALT[index]) &&
          name.includes(story.title) &&
          name.includes(story.sub),
      });
      expect(link.getAttribute("href")).toBe(storyHref(index));
    });
  },
};

export const ContrastBudget = {
  name: "Contrast budget",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    // The constants below must be the ones the stylesheet renders: scrim stops and the text's position.
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    const c = card(p, 0);
    await expect(scrimStart(c.scrim)).toBe("50%");
    await expect(style(c.scrim).backgroundImage).toContain(
      "rgba(0, 0, 0, 0.77)"
    );
    await near(box(c.element).height, 370, 1);
    await near(
      box(c.element).bottom -
        box(c.title).bottom -
        px(style(c.text).paddingBottom),
      0,
      1
    );
    await near(px(style(c.text).paddingBottom), 24, 0.5);
    await near(px(style(c.title).lineHeight), 26, 0.5);
    // Geometry of a 370px card: the title block ends 24px above the bottom, 26px per line.
    const firstLine = lines => 1 - (24 + 26 * lines) / 370;
    // Rest: the first line of a three-line title sits where the scrim has reached about 45% of its ramp.
    const rest = scrimMultiplier(firstLine(3), SCRIM_REST_START);
    await near(rest, 0.6551, 0.005);
    // the large-text bar (3:1) tolerates a photo gray up to about 227 there (white lab coats exceed it)
    await near(maxPhotoGray(rest, 3), 227, 2);
    // a one-line title sits lower, where the scrim is stronger: pure white passes
    await expect(
      maxPhotoGray(scrimMultiplier(firstLine(1), SCRIM_REST_START), 3)
    ).toBeGreaterThanOrEqual(254);
    // hover/touch: the scrim covers the whole card, so even a three-line title over pure white passes 3:1
    await expect(
      maxPhotoGray(scrimMultiplier(firstLine(3), 0), 3)
    ).toBeGreaterThanOrEqual(254);
    // the subhead (4.5:1) exists only with the full-height scrim: the worst case is its first line
    // after a one-line title and a two-line subhead (24px lines)
    const subFirst = 1 - (24 + 24 * 2) / 370;
    await expect(
      maxPhotoGray(scrimMultiplier(subFirst, 0), 4.5)
    ).toBeGreaterThan(250);
    // phones (Figma 375, 217.87px cards, 16px padding, 20px lines): the 16px title is not large text (4.5:1) and
    // sits over the full-height scrim; a three-line title tolerates a photo gray up to about 235
    const phoneFirst = lines => 1 - (16 + 20 * lines) / 217.87;
    await near(maxPhotoGray(scrimMultiplier(phoneFirst(3), 0), 4.5), 235, 3);
    await expect(
      maxPhotoGray(scrimMultiplier(phoneFirst(2), 0), 4.5)
    ).toBeGreaterThanOrEqual(254);
    // the threshold follows the rendered size: 24px bold and the 21px floor are large text, 14px is not
    await expect(requiredRatio(24)).toBe(3);
    await expect(requiredRatio(21)).toBe(3);
    await expect(requiredRatio(16, false)).toBe(4.5);
    await expect(requiredRatio(14)).toBe(4.5);
  },
};

// DACW-813: keyboard focus on More stories. It sits on the Gray 1 lead panel at every width, so it takes the package's
// dark-surface ring (white 2px, #00BAFF 4px: 7.9:1 against Gray 1). The transparent outline is the indicator that
// survives forced colors, where box-shadow is dropped and the theme's `outline: none !important` would leave nothing.
const DARK_RING =
  "rgb(255, 255, 255) 0px 0px 0px 2px, rgb(0, 186, 255) 0px 0px 0px 4px";

export const MoreButtonFocusRing = {
  name: "More button focus ring",
  tags: ["!dev"],
  globals: viewport(1440),
  render: () => <Harness html={storiesHtml()} />,
  play: async ({ canvasElement }) => {
    await resizeViewport(1440, 900);
    const p = parts(canvasElement);
    try {
      p.more.focus();
      await expect(p.more.matches(":focus-visible")).toBe(true);
      await waitFor(() => expect(style(p.more).boxShadow).toBe(DARK_RING));
      const s = style(p.more);
      await expect(s.outlineStyle).toBe("solid");
      await expect(s.outlineWidth).toBe("2px");
      await expect(s.outlineOffset).toBe("2px");
      await expect(s.outlineColor).toBe("rgba(0, 0, 0, 0)");
      // DACW-813: the 2px gold border stays inside the ring (the theme clears it on focus); read after the 0.2s
      // border transition so a frame mid-fade cannot pass
      await new Promise(resolve => setTimeout(resolve, 400));
      await expect(style(p.more).borderTopColor).toBe("rgb(255, 198, 39)");

      if (realPointer.available) {
        // forced colors drops box-shadow: the outline must become a visible system colour
        await emulateForcedColors(true);
        try {
          await waitFor(() => {
            const f = style(p.more);
            expect(f.outlineStyle).toBe("solid");
            expect(f.outlineWidth).toBe("2px");
            expect(f.outlineColor).not.toBe("rgba(0, 0, 0, 0)");
            expect(f.outlineColor).not.toBe("transparent");
          });
        } finally {
          await emulateForcedColors(false);
        }
      }
    } finally {
      p.more.blur();
    }
  },
};
