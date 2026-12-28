/** When a shop event is over: its end time, or three hours after the start if none was posted. */
export const eventEnds = (e: { start: Date; end?: Date }): Date =>
  e.end ?? new Date(e.start.valueOf() + 3 * 60 * 60 * 1000);
