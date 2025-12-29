export type Moment = window.Moment;

export type ResponseStatus = 'accepted' | 'tentative';

export type CalendarRow = Event[];

export interface Event {
    summary: string;
    id?: string;
    responseStatus?: ResponseStatus;
    start?: Moment;
    end?: Moment;
    notes?: string;
    meetLink?: string;
}