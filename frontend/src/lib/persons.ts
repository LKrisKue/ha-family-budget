/** Same order as in the web app; readable as a dot on light and dark cards */
const COLORS = ["#1c9c8f", "#6474d6", "#d0902e", "#a274c9", "#d6586f"];

export const personColor = (color: number): string => COLORS[color % COLORS.length];
