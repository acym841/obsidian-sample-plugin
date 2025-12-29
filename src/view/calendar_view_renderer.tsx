import { Root, createRoot } from 'react-dom/client';
import { App } from 'obsidian';

import type { Event } from '../types';
import { parseEvents } from '../utils/parse';

import { Errors } from './errors';
import { Calendar } from './calendar';
import { AppContext } from './app_context';

export class CalendarViewRenderer {
    app: App;
    el: HTMLElement;
    root: Root | null = null;
    events: Event[];
    errors?: Error[];

    constructor(app: App, el: HTMLElement, eventsRaw: string) {
        this.app = app;
        this.el = el;
        const {events, errors} = parseEvents(eventsRaw.split("\n"));
        if (errors?.length) {
            this.errors = errors;
        }
        this.events = events;
    }

    render() {
        const container = this.el.createDiv();
        this.root = createRoot(container);
        this.root.render(
            <AppContext.Provider value={this.app}>
                <div className="calendar-view">
                    {this.View()}
                </div>
            </AppContext.Provider>
        );
    }

    private View() {
        if (this.errors?.length) {
            console.error(this.errors);
            return <Errors errors={this.errors} />;
        }

        return <Calendar events={this.events} />;
    }
}