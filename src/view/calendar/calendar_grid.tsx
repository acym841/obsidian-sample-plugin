import { useCallback, createContext, useContext, type CSSProperties } from "react";

import type { CalendarRow, Moment } from '../../types';
import { useZoom, useTimeOffset, useNow } from '../../state';
import { formatTime, px } from '../../utils/format';

import { Event } from './event';

interface TimeDrawDimensions {
    hourWidth: number;
    minuteWidth: number;
    totalWidth: number;
}

const TimeDrawDimensionsContext = createContext<TimeDrawDimensions>({hourWidth: 0, minuteWidth: 0, totalWidth: 0});

const EVENT_HEIGHT = 60;
const EVENT_ROW_PADDING = 8;

export const CalendarGrid = (props: {calendarRows: CalendarRow[], calendarWidth: number}) => {
    const zoom = useZoom();

    const timeDimensions = {
        hourWidth: zoom,
        minuteWidth: zoom / 60,
        totalWidth: props.calendarWidth,
    }

    return (
        <TimeDrawDimensionsContext value={timeDimensions}>
            <MarkersContainer />
            <EventsContainer calendarRows={props.calendarRows} />
        </TimeDrawDimensionsContext>
    );
};

const MarkersContainer = (props: {}) => {
    const now = useNow();
    const timeDimensions = useContext(TimeDrawDimensionsContext);
    const {hourWidth, minuteWidth, totalWidth} = timeDimensions;
    const timeOffset = useTimeOffset();

    const nowMinute = nowToMinutes(now);
    const timeToPixels = (timeInMinutes: number) => {
        return (timeInMinutes - nowMinute) * minuteWidth + (timeOffset * minuteWidth) - 50;
    };

    const markers = [];
    for (let hour = 0; hour < 24; hour++) {
        const left = timeToPixels(hour * 60);
        if (left >= -(totalWidth / 2) && left <= totalWidth + (totalWidth / 2)) {
            markers.push(
                <Marker key={"marker-"+hour}
                    hour={hour}
                    left={left}
                />,
                <Marker key={"marker-"+hour+":30"}
                    hour={hour}
                    left={timeToPixels(hour * 60 + 30)}
                    hideTime={true}
                />
            );
        }
    }

    const nowLeft = timeToPixels(nowMinute);
    markers.push(
        <Marker key="marker-now"
            hour={now.hour()}
            left={nowLeft}
            isNow={true}
        />
    );
    
    return (
        <div id="calendar-grid__markers-container">{markers}</div>
    );
};

const Marker = (props: {hour: number, left: number, isNow?: boolean, hideTime?: boolean}) => {
    const classes = ['calendar-grid__marker'];
    const styles: CSSProperties = {
        left: px(props.left),
    };

    let timeLabel: string|null = formatTime(props.hour, 0, true);
    if (props.isNow) {
        classes.push('now');
        timeLabel = null;
    }
    if (props.hideTime) {
        classes.push('sub-marker')
        timeLabel = null;
    }

    return (
        <div className={classes.join(' ')} style={styles}>
            <div className="hour-title">
                {timeLabel}
            </div>
            {props.isNow ? <div className="line-endpoint" /> : null}
            <div className="line" />
        </div>
    )
};

const EventsContainer = (props: {calendarRows: CalendarRow[]}) => {
    const timeOffset = useTimeOffset();
    const now = useNow();
    const timeDimensions = useContext(TimeDrawDimensionsContext);
    const {hourWidth, minuteWidth, totalWidth} = timeDimensions;

    const nowMinute = nowToMinutes(now);
    const timeToPixels = useCallback((time: Moment) => {
        return (nowToMinutes(time) - nowMinute) * minuteWidth + timeOffset;
    }, [nowMinute, minuteWidth, timeOffset]);

    const isCondensed = props.calendarRows.length > 1;
    const height = isCondensed ? (EVENT_HEIGHT / 2) : EVENT_HEIGHT;

    const events = [];
    let idx = -1;
    for (let rowIdx = 0; rowIdx < props.calendarRows.length; rowIdx++) {
        const calendarRow = props.calendarRows[rowIdx];
        let top = (height + EVENT_ROW_PADDING) * rowIdx;

        for (let event of calendarRow) {
            const {start, end} = event;
            idx++;

            const startLeft = timeToPixels(start);
            const endLeft = timeToPixels(end);
            if (endLeft < -(hourWidth / 2) || startLeft > totalWidth + (hourWidth / 2)) {
                continue;
            }

            const left = startLeft;
            const width = endLeft - startLeft;

            const styles: CSSProperties = {
                left: px(left),
                top: px(top),
                width: px(width),
            };

            events.push(
                <Event
                    key={"event-"+idx}
                    event={event}
                    isCondensed={isCondensed}
                    styles={styles}
                />
            );
        }
    }

    return (
        <div id="calendar-grid__events-container">{events}</div>
    );
};

function nowToMinutes(now: Moment): number {
    return now.hours() * 60 + now.minutes();
}