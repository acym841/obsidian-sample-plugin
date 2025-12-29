import type {Event} from '../types';

import {compareEvents} from './events';

const moment = window.moment;

const METADATA_PATTERN = /^\[(\w+):: ?([^\[\]]+)]$/;
const MEET_PATTERN = /(https:\/\/)?meet\.google\.com\/[-a-zA-Z]+/; 
const URL_PATTERN = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}(\.[a-zA-Z0-9()]{1,6})?\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/;

export function parseEvents(eventsRaw: string[]) {
    const events: Event[] = [];
    const errors: Error[] = [];

    let event: Event|null = null;
    eventsRaw.forEach(line => {
        if (line === '') return;
        const metadata = line.match(METADATA_PATTERN);
        if (!metadata) {
            if (event) {
                // Done parsing the previous event
                events.push(event);
                event = null;
            }
            event = {summary: line};
        } else {
            try {
                if (!event) {
                    throw new Error('Event title is required before metadata');
                }
                parseMetadata(event, metadata[1], metadata[2]);
            } catch (e) {
                errors.push(e);
            }
        }
    });
    if (event) {
        events.push(event);
    }

    return {
        events: events.sort(compareEvents),
        errors,
    };
}

function parseMetadata(event: Event, key: string|undefined, value: string|undefined) {

    if (!key || !value) return;
    switch (key) {
        case 'id':
            event.id = value;
            return;

        case 'responseStatus':
            if (value !== 'accepted' && value !== 'tentative') {
                throw new Error(`Unrecognized response status: ${value}`);
            }

            event.responseStatus = value;
            return;

        case 'start':
            try {
                event.start = moment(value, "h:mm A");
                return;
            } catch (err) {
                throw new Error(`Start must be a valid time: ${value}`);
            }

        case 'end':
            try {
                event.end = moment(value, "h:mm A");
                return;
            } catch (err) {
                throw new Error(`End must be a valid time: ${value}`);
            }

        case 'notes':
            if (!URL_PATTERN.test(value)) {
                throw new Error(`Notes must be a valid link: ${value}`);
            }

            event.notes = value;
            return;

        case 'meetLink':
            if (!MEET_PATTERN.test(value)) {
                throw new Error(`Meet link must be a valid link: ${value}`);
            }

            event.meetLink = value;
            return;

        default:
            throw new Error(`Unrecognized metadata: ${key}`);
    }
}