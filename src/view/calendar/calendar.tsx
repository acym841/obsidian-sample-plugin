import { useState, useRef, useLayoutEffect } from 'react';

import type { Event as EventType } from '../../types';
import { StateProvider, useZoom, useTimeOffset } from '../../state';
import { eventsToRows } from '../../utils/events';

import { Controls } from './controls';
import { CalendarGrid } from './calendar_grid';
import { Header } from './header';

export const Calendar = (props: {events: EventType[], id?: number}) => {
    const [width, setWidth] = useState(200);
    const ref = useRef<HTMLDivElement>(null);

    // Determine available width
    useLayoutEffect(() => {
        setWidth(ref.current ? ref.current.offsetWidth : 0);
    }, []);

    const calendarRows = eventsToRows(props.events);

    return (
        <StateProvider>
            <div ref={ref} className="calendar__container">
                <Header />
                <div className="calendar__main">
                    <CalendarGrid
                        calendarRows={calendarRows}
                        calendarWidth={width}
                    />
                </div>
                <Footer />
            </div>
        </StateProvider>
    );
};

const Footer = (props: {}) => {
    const [showButtons, setShowButtons] = useState(false);
    return (
        <div
            className="calendar__footer"
            onMouseEnter={() => setShowButtons(true)}
            onMouseLeave={() => setShowButtons(false)}
        >
            <div id="left-buttons"></div>
            <div id="right-buttons" className={showButtons ? undefined : 'hide'}>
                <Controls />
            </div>
        </div>
    );
};