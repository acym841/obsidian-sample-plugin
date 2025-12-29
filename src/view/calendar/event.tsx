import { useState, useCallback, CSSProperties } from 'react';

import type { Event as EventType } from '../../types';
import { useNow } from '../../state';
import { Button } from '../common/button';

export const Event = (props: {
    event: EventType,
    isCondensed: boolean,
    styles?: CSSProperties,
}) => {
    const [showButtons, setShowButtons] = useState(false);
    const [isCondensed, setIsCondensed] = useState(props.isCondensed);
    const now = useNow();

    const {start, end} = props.event;

    const classes = ['event'];
    if (end.isBefore(now)) {
        classes.push('past');
    } else if (start.isSameOrAfter(now) && end.isSameOrBefore(now)) {
        classes.push('current');
    }
    if (isCondensed) {
        classes.push('condense');
    }

    const onHover = useCallback(() => {
        setShowButtons(true);
        if (props.isCondensed) {
            setIsCondensed(false);
        }
    }, [props.isCondensed]);
    const onUnhover = useCallback(() => {
        setShowButtons(false);
        if (props.isCondensed) {
            setIsCondensed(true);
        }
    }, [props.isCondensed]);

    return (
        <div
            id={props.event.id}
            className="event-wrapper"
            style={props.styles}
            onMouseEnter={() => onHover()}
            onMouseLeave={() => onUnhover()}
        >
            <div
                className={classes.join(' ')}
            >
                <EventTitle event={props.event} />
                {isCondensed ? null : <EventTime event={props.event} />}
            </div>
            <div className={'buttons' + (showButtons ? '' : ' hide')}>
                <EventMeet event={props.event} />
                <EventNotes event={props.event} />
            </div>
        </div>
    );
};

const EventTitle = (props: {event: EventType}) => {
    const {summary} = props.event;
    return <b>{summary}</b>;
};

const EventTime = (props: {event: EventType}) => {
    const {start, end} = props.event;
    if (!start) return null;

    let timeFmt = start.format("h:mm A");
    if (end) {
        timeFmt += ' ~ ';
        timeFmt += end.format("h:mm A");
    }

    return <div>{timeFmt}</div>;
};

const EventMeet = (props: {event: EventType}) => {
    const imgSrc = 'https://fonts.gstatic.com/s/i/productlogos/meet_2020q4/v6/web-512dp/logo_meet_2020q4_color_2x_web_512dp.png';
    const {meetLink} = props.event;
    if (!meetLink) return null;
    return (
        <Button
            label="Meet"
            iconSrc={imgSrc}
            iconOnly={true}
            href={meetLink}
        />
    );
};

const EventNotes = (props: {event: EventType}) => {
    const imgSrc = 'https://www.gstatic.com/images/branding/product/1x/docs_2020q4_48dp.png';
    const {notes} = props.event;
    if (!notes) return null;
    return (
        <Button
            label="Notes"
            iconSrc={imgSrc}
            iconOnly={true}
            href={notes}
        />
    );
};