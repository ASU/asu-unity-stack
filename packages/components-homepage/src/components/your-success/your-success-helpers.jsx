import React, { useEffect, useRef } from "react";

import {
  controlHtml,
  stubPlayback,
} from "../video-control/video-control-helpers.jsx";
import { initVideoControls } from "../video-control/video-control.js";
import { initYourSuccess } from "./your-success.js";
import { innerHtml } from "../inner-html.js";

export {
  emulateReducedMotion,
  realKeyboard,
  realPointer,
  resizeViewport,
} from "../reimagine/reimagine-helpers.jsx";

// Icons: Font Awesome Free 6.7.2 solid (CC BY 4.0, https://fontawesome.com/license/free). The content doc names
// briefcase, arrow-up-right-dots and award; Figma draws them as the FA6 font at 48px.
const ICONS = {
  "briefcase": {
    viewBox: "0 0 512 512",
    d: "M184 48l144 0c4.4 0 8 3.6 8 8l0 40L176 96l0-40c0-4.4 3.6-8 8-8zm-56 8l0 40L64 96C28.7 96 0 124.7 0 160l0 96 192 0 128 0 192 0 0-96c0-35.3-28.7-64-64-64l-64 0 0-40c0-30.9-25.1-56-56-56L184 0c-30.9 0-56 25.1-56 56zM512 288l-192 0 0 32c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-32L0 288 0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-128z",
  },
  "arrow-up-right-dots": {
    viewBox: "0 0 576 512",
    d: "M160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l50.7 0L9.4 265.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L256 109.3l0 50.7c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128c0-17.7-14.3-32-32-32L160 0zM576 80a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zM448 208a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zM400 384a48 48 0 1 0 0-96 48 48 0 1 0 0 96zm48 80a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zm128 0a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zM272 384a48 48 0 1 0 0-96 48 48 0 1 0 0 96zm48 80a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zM144 512a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM576 336a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zm-48-80a48 48 0 1 0 0-96 48 48 0 1 0 0 96z",
  },
  "award": {
    viewBox: "0 0 384 512",
    d: "M173.8 5.5c11-7.3 25.4-7.3 36.4 0L228 17.2c6 3.9 13 5.8 20.1 5.4l21.3-1.3c13.2-.8 25.6 6.4 31.5 18.2l9.6 19.1c3.2 6.4 8.4 11.5 14.7 14.7L344.5 83c11.8 5.9 19 18.3 18.2 31.5l-1.3 21.3c-.4 7.1 1.5 14.2 5.4 20.1l11.8 17.8c7.3 11 7.3 25.4 0 36.4L366.8 228c-3.9 6-5.8 13-5.4 20.1l1.3 21.3c.8 13.2-6.4 25.6-18.2 31.5l-19.1 9.6c-6.4 3.2-11.5 8.4-14.7 14.7L301 344.5c-5.9 11.8-18.3 19-31.5 18.2l-21.3-1.3c-7.1-.4-14.2 1.5-20.1 5.4l-17.8 11.8c-11 7.3-25.4 7.3-36.4 0L156 366.8c-6-3.9-13-5.8-20.1-5.4l-21.3 1.3c-13.2 .8-25.6-6.4-31.5-18.2l-9.6-19.1c-3.2-6.4-8.4-11.5-14.7-14.7L39.5 301c-11.8-5.9-19-18.3-18.2-31.5l1.3-21.3c.4-7.1-1.5-14.2-5.4-20.1L5.5 210.2c-7.3-11-7.3-25.4 0-36.4L17.2 156c3.9-6 5.8-13 5.4-20.1l-1.3-21.3c-.8-13.2 6.4-25.6 18.2-31.5l19.1-9.6C65 70.2 70.2 65 73.4 58.6L83 39.5c5.9-11.8 18.3-19 31.5-18.2l21.3 1.3c7.1 .4 14.2-1.5 20.1-5.4L173.8 5.5zM272 192a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM1.3 441.8L44.4 339.3c.2 .1 .3 .2 .4 .4l9.6 19.1c11.7 23.2 36 37.3 62 35.8l21.3-1.3c.2 0 .5 0 .7 .2l17.8 11.8c5.1 3.3 10.5 5.9 16.1 7.7l-37.6 89.3c-2.3 5.5-7.4 9.2-13.3 9.7s-11.6-2.2-14.8-7.2L74.4 455.5l-56.1 8.3c-5.7 .8-11.4-1.5-15-6s-4.3-10.7-2.1-16zm248 60.4L211.7 413c5.6-1.8 11-4.3 16.1-7.7l17.8-11.8c.2-.1 .4-.2 .7-.2l21.3 1.3c26 1.5 50.3-12.6 62-35.8l9.6-19.1c.1-.2 .2-.3 .4-.4l43.2 102.5c2.2 5.3 1.4 11.4-2.1 16s-9.3 6.9-15 6l-56.1-8.3-32.2 49.2c-3.2 5-8.9 7.7-14.8 7.2s-11-4.3-13.3-9.7z",
  },
};

// Icons: Font Awesome Free 6.4.2 solid chevron-left/right (CC BY 4.0), the paths the rankings buttons use.
const CHEVRON_LEFT =
  "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z";
const CHEVRON_RIGHT =
  "M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z";

const svg = (cls, viewBox, d) =>
  `<svg class="${cls}" viewBox="${viewBox}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${d}"/></svg>`;

// Sample media: the prototype's clips, posters and photo (WebP), served by Storybook at /success-media (staticDirs in
// .storybook/main.js). Sample content, not part of dist/; the final files are editor fields at Stage B.
const MEDIA = "success-media";

export const SECTION_HEADING = "Your success is how we measure ours";
// Content doc (IN PROGRESS ... (3), Nov 30, "Ready for devs"): "whom", not Figma's "who" (user decision 2026-12-02).
export const INTRO =
  "Plenty of universities measure themselves by whom they turn away. We measure ourselves by what you go on to do — and we build everything here to help you do it.";
export const GA_COMPONENT = "homepage your success";

// One entry per story, in order. `title` lines are joined with <br> (Figma's breaks). Video `label` is the content
// doc's alt text; `description` is the prototype's text alternative for the silent clip (WCAG 1.2.1, aria-describedby).
// A video without `auto` waits for a press and, below 1024px, shows Figma's centred play button until it starts.
export const SUCCESS_ROWS = [
  {
    key: "career",
    kind: "video",
    icon: "briefcase",
    title: ["Becoming career-ready", "starts on day one"],
    body: "Our focus on mentoring, internships and projects with industry partners means you graduate with real-world experience and skills that stand out to employers, not just a degree.",
    video: `${MEDIA}/career-ready.mp4`,
    poster: `${MEDIA}/career-ready-poster.webp`,
    auto: true,
    label:
      "Arizona State University graduates walking together near campus buildings, highlighting career opportunities and professional success after graduation.",
    description:
      "Silent video: a packed commencement in a stadium, students on campus and a graduate in a lab coat. On-screen text reads: Your career doesn’t start at graduation. It starts on Day 1. ASU graduates launch careers at the world’s top organizations. Careers start here. asu.edu.",
    control: {
      play: "Play the career-ready video",
      pause: "Pause the career-ready video",
    },
  },
  {
    key: "outcomes",
    kind: "video",
    icon: "arrow-up-right-dots",
    title: ["Real outcomes"],
    body: "Proof it adds up — an ASU degree opens real doors, whoever you are and wherever you go.",
    video: `${MEDIA}/real-outcomes.mp4`,
    poster: `${MEDIA}/real-outcomes-poster.webp`,
    auto: false,
    label:
      "Arizona State University graduates showcasing their career achievements at companies including Mayo Clinic, Deloitte and Microsoft, highlighting ASU's graduate employability.",
    description:
      "Silent video. On-screen text reads: ASU grads get hired here — Goldman Sachs, Deloitte, Mayo Clinic. Recent graduates and their first roles: John Anderies, 2025 BS in data science, Solutions Analyst, Deloitte; Devon Karabees-Lamer, 2025 BS in astrophysics, Commodities Trade Support Analyst II, Morgan Stanley; Dachi Tabatadze, 2025 BS in business data analytics and supply chain management, Supply Chain Program Manager, Microsoft. Number 2 in the U.S. for employability among public universities — ASU ahead of UCLA, University of Michigan and Purdue (Global Employability University Ranking and Survey, 4 years, 2023–26). asu.edu.",
    control: {
      play: "Play the real outcomes video",
      pause: "Pause the real outcomes video",
    },
  },
  {
    key: "barrett",
    kind: "photo",
    icon: "award",
    title: ["The New York Times’", "‘gold standard’", "for honors colleges"],
    body: "Barrett, The Honors College provides the intimacy of a small college with the full reach of a Tier 1 research university.",
    photo: `${MEDIA}/success-family.webp`,
    width: 1168,
    height: 854,
    alt: "ASU Barrett Honors College graduate Dwayne Martin-Gomez celebrating with his family, smiling and posing together in graduation regalia.",
    caption: {
      name: "Dwayne Martin-Gomez,",
      lines: ["’19, BS in global health", "Barrett, The Honors College"],
    },
  },
];

const escape = value =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Data layer (asucms docs/datalayer.md), the places attribute set: the `data-ga-text` family only, never `data-ga`.
export const gaAttributes = (text, { component = GA_COMPONENT } = {}) =>
  `data-ga-name="onclick" data-ga-event="select" data-ga-action="click" data-ga-type="internal link" data-ga-region="main content" data-ga-section="${escape(SECTION_HEADING.toLowerCase())}" data-ga-component="${component}" data-ga-text="${escape(text.toLowerCase())}"`;

// The shared pause/play control; video-control.js keeps its label and `data-ga-text` current.
const videoControl = (videoId, row) =>
  controlHtml({
    id: videoId,
    labelPlay: row.control.play,
    labelPause: row.control.pause,
  })
    .replace('class="mbtn"', 'class="mbtn hp-success__mbtn"')
    .replace(
      "<button ",
      `<button ${gaAttributes("play button", { component: "homepage video control" })} `
    );

const mediaHtml = (row, videoId) => {
  if (row.kind === "photo") {
    const [first, ...rest] = row.caption.lines.map(escape);
    return `<figure class="hp-success__figure m-0"><img class="hp-success__photo" src="${escape(row.photo)}" alt="${escape(row.alt)}" width="${escape(row.width)}" height="${escape(row.height)}" loading="lazy" decoding="async"><figcaption class="hp-success__caption"><b>${escape(row.caption.name)}</b> ${[first, ...rest].join("<br>")}</figcaption></figure>`;
  }
  const tap = row.auto ? "" : " hp-success__frame--tap";
  return `<div class="hp-success__frame${tap}"><video id="${videoId}" class="hp-success__video" muted playsinline preload="none" poster="${escape(row.poster)}"${row.auto ? " data-auto" : ""} aria-label="${escape(row.label)}" aria-describedby="${videoId}-desc"><source src="${escape(row.video)}" type="video/mp4"></video>${videoControl(videoId, row)}</div>`;
};

const rowHtml = (row, index, id) => {
  const videoId = `${id}-${escape(row.key)}`; // `id` is escaped by yourSuccessHtml
  const icon = ICONS[row.icon];
  // an unknown icon name renders no icon (the heading and text stay)
  const iconHtml = icon ? svg("hp-success__icon", icon.viewBox, icon.d) : "";
  const flip = index % 2 === 1 ? " hp-success__row--flip" : "";
  const description =
    row.kind === "video"
      ? `<p id="${videoId}-desc" class="visually-hidden">${escape(row.description)}</p>`
      : "";
  return `<li class="hp-success__row${flip}"><div class="hp-success__media hp-bg-host"><span class="hp-network hp-network-${(index % 3) + 1} hp-success__net" aria-hidden="true"></span>${mediaHtml(row, videoId)}</div><div class="hp-success__copy">${iconHtml}<h3 class="hp-success__title">${row.title.map(escape).join("<br>")}</h3><p class="hp-success__body">${escape(row.body)}</p>${description}</div></li>`;
};

// Markup contract (design doc section 5): the Stage B parity source. `id` prefixes every id so several copies can
// share a page; `rows` is the editor's repeater (two or three stories render without code changes).
export const yourSuccessHtml = ({
  id: rawId = "hp-success",
  rows = SUCCESS_ROWS,
} = {}) => {
  const id = escape(rawId);
  return `<section class="hp-success bg-white" aria-labelledby="${id}-heading"><div class="hp-success__inner"><div class="hp-success__head"><h2 id="${id}-heading" class="hp-success__heading"><span class="scrib-host">Your success<img class="scrib scrib--success" src="img/scribble-success-v11.svg" alt="" aria-hidden="true"></span> is how <br>we measure ours</h2><p class="hp-success__intro">${escape(INTRO)}</p></div><ul class="hp-success__track list-unstyled" aria-label="Your success stories" tabindex="0">${rows.map((row, i) => rowHtml(row, i, id)).join("")}</ul><div class="hp-success__nav" role="group" aria-label="Your success stories navigation" hidden><button type="button" class="hp-success__nav-btn hp-success__nav-btn--prev is-disabled" aria-disabled="true" tabindex="-1" aria-label="Previous story" ${gaAttributes("previous story")}>${svg("hp-success__nav-icon", "0 0 320 512", CHEVRON_LEFT)}</button><button type="button" class="hp-success__nav-btn hp-success__nav-btn--next" aria-label="Next story" ${gaAttributes("next story")}>${svg("hp-success__nav-icon", "0 0 320 512", CHEVRON_RIGHT)}</button></div></div></section>`;
};

// Renders the server markup, then (unless `manual`) wires the section and the shared video control. `stub` swaps each
// video's play()/pause() for the shared silent fake, so tests never fetch media.
export const Harness = ({ html, manual = false, stub = false }) => {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    const restores = stub
      ? Array.from(root.querySelectorAll("video"), video => stubPlayback(video))
      : [];
    const stopSection = manual ? () => {} : initYourSuccess(root);
    const stopVideo = manual ? () => {} : initVideoControls(root);
    return () => {
      stopVideo();
      stopSection();
      restores.forEach(restore => restore());
    };
  }, [html, manual, stub]);
  return <div ref={ref} dangerouslySetInnerHTML={innerHtml(html)} />;
};
