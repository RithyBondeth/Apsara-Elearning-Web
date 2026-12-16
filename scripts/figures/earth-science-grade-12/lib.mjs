// Drawing kit for the Grade 12 Earth & Environmental Science figures: the Geography
// kit (arrows in any colour, cards, text helpers) plus an earth-tone palette.
//
// Most figures in this course are photographs and diagrams cropped from the MoEYS
// textbook (public/content/earth-science-grade-12/*.jpg, credited in each caption).
// Only concepts the textbook does not draw get an SVG here.
export * from '../geography-grade-12/lib.mjs';

/** Earth-science palette: one colour per rock family, plus magma and sediment. */
export const E = {
  igneous: '#b91c1c',
  igneousL: '#fee2e2',
  sedimentary: '#b45309',
  sedimentaryL: '#fef3c7',
  metamorphic: '#6d28d9',
  metamorphicL: '#ede9fe',
  magma: '#ea580c',
  magmaL: '#ffedd5',
  sediment: '#a16207',
  sedimentL: '#fefce8',
  water: '#2563eb',
  waterL: '#dbeafe',
};
