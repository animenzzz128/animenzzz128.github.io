/**
 * The media the hero is built on. Nothing in the scene is drawn in code: the head turns only through the clip,
 * and the helmet is an image. All three are Jacky's own (generated from his photo).
 */
export const HERO_MEDIA = {
  /** 1920×1080 still of the whole scene, Jacky looking straight ahead (frame 120 of the head-turn render). */
  plate: '/img/hero/plate.jpg',
  /** Head-turn clip: 520×510 crop around the head from the same render as the plate (x 380, y 50 of its 1280×720
   *  source), 24fps, muted, a keyframe every 4 frames. Frame 0 looks screen-left, the last frame screen-right; the
   *  cursor scrubs it. A blink was cut out. Empty string = the head stays still. */
  head: '/img/hero/head.mp4',
  /** 960×960 glass dome on pure black, shown with mix-blend-mode: screen. */
  helmet: '/img/hero/helmet.jpg',
};
