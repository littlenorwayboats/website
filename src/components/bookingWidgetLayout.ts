/**
 * Height held for the Cal embed while it loads, matched to its loaded height so the dock map
 * below doesn't jump. Stacked, the calendar gets taller as the screen gets wider; from 880px
 * it has room to go side by side and is much shorter.
 */
export const BOOKING_WIDGET_MIN_HEIGHT_CLASS =
  "min-h-[calc(420px+70vw)] min-[880px]:min-h-[570px]";
