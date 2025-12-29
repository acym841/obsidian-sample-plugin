import { useDispatch, ActionType } from '../../state';
import { Button } from '../common/button';

const ZOOM_OUT_SVG = (
    <svg width="16" height="16" viewBox="0 0 48 48">
        <path fill="currentColor" d="M38 26H10v-4h28v4z"/>
    </svg>
);
const ZOOM_IN_SVG = (
    <svg width="16" height="16" viewBox="0 0 18 18">
        <path fill="currentColor" d="M10 8h5v2h-5v5H8v-5H3V8h5V3h2v5z"/>
    </svg>
);

export const Controls = (props: {}) => {
    const dispatch = useDispatch();

    const onShiftLeft = () => dispatch({type: ActionType.SHIFT_TIME_OFFSET_BACK});
    const onShiftRight = () => dispatch({type: ActionType.SHIFT_TIME_OFFSET_FORWARD});
    const onZoomIn = () => dispatch({type: ActionType.ZOOM_IN});
    const onZoomOut = () => dispatch({type: ActionType.ZOOM_OUT});

    return (
        <>
            <Button
                label="←"
                onClick={onShiftLeft}
            />
            <Button
                label="→"
                onClick={onShiftRight}
            />
            <Button
                label="Zoom Out"
                iconSvg={ZOOM_OUT_SVG}
                iconOnly={true}
                onClick={onZoomOut}
            />
            <Button
                label="Zoom In"
                iconSvg={ZOOM_IN_SVG}
                iconOnly={true}
                onClick={onZoomIn}
            />
        </>
    );
};