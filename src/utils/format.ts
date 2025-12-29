import type { Moment } from '../types';

export function formatInt(n: number, digit: number) {
    let s = String(n);
    while (s.length < digit) {
        s = `0${s}`;
    }
    return s;
}

export function formatTime(hour: number, minute: number, includeAmPm: boolean) {
    if (hour < 0) {
        hour += 24;
    } else if (hour > 24) {
        hour = hour % 24;
    }
    const isAm = hour < 12;
    hour = (hour % 12) || 12;
    return `${hour}:${formatInt(minute, 2)}${includeAmPm ? (isAm ? ' AM': ' PM'): ''}`;
}

export function px(value: number|string): string {
    return value + 'px';
}