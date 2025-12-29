import {
    DEFAULT_ZOOM,
    DEFAULT_TIME_OFFSET,
    MAX_ZOOM,
    MIN_ZOOM,
    ZOOM_STEP,
    TIME_OFFSET_STEP,
} from '../constants';

export interface State {
    zoom: number;
    timeOffset: number;
}

export const DEFAULT_STATE: State = {
    zoom: DEFAULT_ZOOM,
    timeOffset: DEFAULT_TIME_OFFSET,
};

export enum ActionType {
    // Zoom
    ZOOM_IN = 'zoom_in',
    ZOOM_OUT = 'zoom_out',
    RESET_ZOOM = 'reset_zoom',

    // Time offset
    SHIFT_TIME_OFFSET_FORWARD = 'shift_time_offset_forward',
    SHIFT_TIME_OFFSET_BACK = 'shift_time_offset_back',
    RESET_TIME_OFFSET = 'reset_time_offset'
}

export type Action = {
    type: ActionType;
}
export type ActionArg = [Action];

export function reducer(state: State, action: Action) {
    switch (action.type) {
        case ActionType.ZOOM_IN: {
            return {
                ...state,
                zoom: Math.min(MAX_ZOOM, state.zoom + ZOOM_STEP),
            };
        }

        case ActionType.ZOOM_OUT: {
            return {
                ...state,
                zoom: Math.max(MIN_ZOOM, state.zoom - ZOOM_STEP),
            };
        }

        case ActionType.RESET_ZOOM: {
            return {...state, zoom: DEFAULT_ZOOM};
        }

        case ActionType.SHIFT_TIME_OFFSET_FORWARD: {
            return {
                ...state,
                timeOffset: state.timeOffset - TIME_OFFSET_STEP,
            };
        }

        case ActionType.SHIFT_TIME_OFFSET_BACK: {
            return {
                ...state,
                timeOffset: state.timeOffset + TIME_OFFSET_STEP,
            };
        }

        case ActionType.RESET_TIME_OFFSET: {
            return {...state, timeOffset: DEFAULT_TIME_OFFSET};
        }

        default: {
            throw Error('Unknown action: ' + action.type);
        }
    }
}