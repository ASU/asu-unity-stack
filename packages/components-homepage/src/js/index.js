// Entry point for the homepage vanilla JS.
export { initVideoControls } from "../components/video-control/video-control.js";
export { initHero } from "../components/hero/hero.js";
export { initReimagine } from "../components/reimagine/reimagine.js";
export { initRankingsCards } from "../components/rankings-cards/rankings-cards.js";
export { initCharterBubbles } from "../components/charter-bubbles/charter-bubbles.js";
export { initStories } from "../components/stories-grid/stories-grid.js";
export { initPlaces } from "../components/places/places.js";
export { initFacultyCarousel } from "../components/faculty-carousel/faculty-carousel.js";
export { initMakeItYours } from "../components/make-it-yours/make-it-yours.js";
export { initYourSuccess } from "../components/your-success/your-success.js";
// Quick links (WWWCMS-235) needs no init export: its GA/dataLayer events come from data-ga*
// attributes in the markup, handled by the theme's data-layer.js.
// TODO (WWWCMS-235 follow-up): if GA/dataLayer wiring is added, export `initQuickLinks`
// from "../components/quick-links/quick-links.js" following the pattern above.
