import { useNow } from '../../state';
import { formatTime } from '../../utils/format';

export const Header = (props: {}) => {
    return (
        <div className="header">
            <CalendarLinkSection />
            <ClockSection />
            <DateSection />
        </div>
    );
};

const CalendarLinkSection = (props: {}) => {
    const href = 'https://script.google.com/a/macros/google.com/s/AKfycbx8BphxQrMPems44qIzSUCl2DoF2YwzuBWCLfjBl04RdW2DfHEL-W7jwzsF_qPsOF1Jtw/exec';
    return (
        <div className="calendar-link-section">
            <a href={href}>Calendar</a>
        </div>
    );
};

const ClockSection = (props: {}) => {
    const now = useNow();

    const timeString = formatTime(now.hours(), now.minutes(), false);
    const amPmString = now.hours() < 12 ? 'AM' : 'PM';
    const altTimeString = formatTime((now.hours() + 3) % 24, now.minutes(), true);

    return (
        <div className="clock-section">
            <div className="flex align-end">
                <div className="time">{timeString}</div>
                <div className="ampm">{amPmString}</div>
            </div>
            <div className="alt-clock">{altTimeString}</div>
        </div>
    );
};

const DateSection = (props: {}) => {
    const now = useNow();

    const dateString = now.format('L');
    const dayOfWeekString = now.format('dddd');

    return (
        <div className="date-section">
            <div>{dateString}</div>
            <div>{dayOfWeekString}</div>
        </div>
    );
};