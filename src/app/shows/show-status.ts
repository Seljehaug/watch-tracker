// The id is stored on the show and used as the route segment: /library/want-to-watch.
// The API allows the same ids (ShowStatuses and ShowPostModel in server/WatchTracker.Api/Shows);
// AngularListsTests in server/WatchTracker.Api.Tests fails when the two differ.
export const SHOW_STATUSES = [
  { id: 'watching', label: 'Watching' },
  { id: 'want-to-watch', label: 'Want to watch' },
  { id: 'finished', label: 'Finished' },
  { id: 'dropped', label: 'Dropped' },
] as const;

export type ShowStatus = (typeof SHOW_STATUSES)[number]['id'];

export type LibraryStatus = Exclude<ShowStatus, 'watching'>;

export function toStatusLabel(status: ShowStatus): string {
  return SHOW_STATUSES.find((showStatus) => showStatus.id === status)?.label ?? status;
}
