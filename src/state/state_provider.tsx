import {
    createContext,
    useContext,
    useReducer,
    type ReactNode,
    type ActionDispatch,
} from 'react';

import { reducer, DEFAULT_STATE, type State, type ActionArg } from './state';
import { NowProvider } from './now_context';

const DispatchContext = createContext<ActionDispatch<ActionArg>>(() => {});

const ZoomContext = createContext<number>(DEFAULT_STATE.zoom);
const TimeOffsetContext = createContext<number>(DEFAULT_STATE.timeOffset);

export function StateProvider({ children }: {children: ReactNode}) {
    const [state, dispatch] = useReducer<State, ActionArg>(reducer, DEFAULT_STATE);
  
    return (
        <DispatchContext value={dispatch}>
            <ZoomContext value={state.zoom}>
                <TimeOffsetContext value={state.timeOffset}>
                    <NowProvider>
                        {children}
                    </NowProvider>
                </TimeOffsetContext>
            </ZoomContext>
        </DispatchContext>
    );
}

export function useDispatch() {
    return useContext(DispatchContext);
}

export function useZoom() {
    return useContext(ZoomContext);
}

export function useTimeOffset() {
    return useContext(TimeOffsetContext);
}