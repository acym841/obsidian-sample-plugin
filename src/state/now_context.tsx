import {
    createContext,
    useContext,
    type ReactNode,
    useState,
    useEffect,
} from 'react';

import type { Moment } from '../types';
import { REFRESH_INTERVAL } from '../constants';

const moment = window.moment;

export const NowContext = createContext<Moment>(moment());

export function NowProvider({ children }: {children: ReactNode}) {
    const [now, setNow] = useState(moment());

    // Set up interval timer to update the time based on the refresh interval.
    // The first time this runs, it is set to update the time at the start of
    // the next minute to reduce the delay.
    useEffect(() => {
        const msToNextMinute =
            (60 - now.seconds()) * 1000 + now.milliseconds();

        let timerId = setTimeout(() => {
            setNow(moment());
            timerId = setInterval(() => {
                setNow(moment());
            }, REFRESH_INTERVAL);
        }, msToNextMinute);

        return () => clearInterval(timerId);
    }, []);
  
    return (
        <NowContext value={now}>
            {children}
        </NowContext>
    );
}

export function useNow() {
    return useContext(NowContext);
}