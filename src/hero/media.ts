/**
 * The media the hero is built on. Nothing in the scene is drawn in code: the head turns only through the clip,
 * and the helmet is an image. All three are Jacky's own (generated from his photo).
 */
export const HERO_MEDIA = {
  /** 1920×1080 still of the whole scene, Jacky looking straight ahead. */
  plate: '/img/hero/plate.jpg',
  /** Head-turn clip: 580×600 crop around the head, 24fps, muted, frame 0 looks screen-left, the last frame
   *  screen-right; the cursor scrubs it. Empty until a clip that matches the plate exists: the head then stays still. */
  head: '',
  /** 960×960 glass dome on pure black, shown with mix-blend-mode: screen. */
  helmet: '/img/hero/helmet.jpg',
};
