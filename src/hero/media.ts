/**
 * The three media files the hero is built on. Nothing in the scene is drawn in code: the head turns only through
 * the clip, and the helmet is an image.
 *
 * PLACEHOLDER: these are the template's own files (a fictional cadet, not Jacky). They are here only so the
 * interaction can be previewed. Replace them with Jacky's own cartoon plate, head-turn clip and helmet
 * (same sizes and framing) under /public/img/hero/ before this goes live.
 */
export const HERO_MEDIA = {
  /** 1920×1080 still of the whole scene, character looking straight ahead. */
  plate: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/a194141a-44ba-44bb-8372-e6720af994ca.jpg',
  /** 580×600 crop around the head, 24fps, muted; frame 0 looks screen-left, the last frame screen-right. */
  head: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e1b48476-24ab-456a-bb12-13e63bc60973.mp4',
  /** 960×958 glass dome on pure black, shown with mix-blend-mode: screen. */
  helmet: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8c78660-4497-41b9-82ae-a4738a5edd11.jpg',
};
