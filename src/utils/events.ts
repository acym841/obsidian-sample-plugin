import type {CalendarRow, Event, Moment} from '../types';

export function compareEvents(a: Event | undefined, b: Event | undefined) {
    const getPriority = (event: Event) => {
        if (!event.responseStatus) return 2;
        switch (event.responseStatus) {
            case 'accepted':
                return 0;
            case 'tentative':
                return 1;
            default:
                return 2;
        }
    }

    if (a && !b) return 1;
    if (!a && b) return -1;
    if (a && b) {
        if (doEventsOverlap(a, b)) {
            const aPriority = getPriority(a);
            const bPriority = getPriority(b);
            if (aPriority < bPriority) {
                return -1;
            } else if (bPriority < aPriority) {
                return 1;
            }
        }

        if (a.start && b.start) {
            if (a.start.isBefore(b.start)) {
                return -1;
            } else if (b.start.isBefore(a.start)) {
                return 1;
            }
        }
    }

    return 0;
}

export function doEventsOverlap(
    a: {start?: Moment; end?: Moment;} | undefined,
    b: {start?: Moment; end?: Moment;} | undefined,
): boolean {
    if (!a?.start || !b?.start) return false;
    if (a.start.isSame(b.start)) return true;
    if (!a.end || !b.end) return false;
    return a.start.isBetween(b.start, b.end) || a.end.isBetween(b.start, b.end);
}

export function eventsToRows(events: Event[]): CalendarRow[] {
    const rows: CalendarRow[] = [[], []];
    const sortedEvents = events.sort(compareEvents);
    const eventToRowMap = new Map<Event, number>();

    for (let i = 0; i < sortedEvents.length; i++) {
        const event = sortedEvents[i];
        let eventRow = 0;
        if (i < 1) {
            rows[eventRow].push(event);
            eventToRowMap.set(event, eventRow);
            continue;
        }

        const prevEvent = sortedEvents[i-1];
        if (doEventsOverlap(event, prevEvent)) {
            const prevEventRow = eventToRowMap.get(event) ?? 0;
            eventRow = Math.max(prevEventRow+1, 1);
        }

        rows[eventRow].push(event);
        eventToRowMap.set(event, eventRow);
    }

    return rows.filter(row => row.length);
}