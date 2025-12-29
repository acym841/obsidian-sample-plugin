import { ReactNode } from "react";

interface ButtonProps {
    label: string;

    iconSrc?: string;
    iconSvg?: ReactNode;
    iconOnly?: boolean;

    href?: string;
    onClick?: () => void;
}

export function Button(props: ButtonProps) {
    const onClick = props.href ? (() => window.open(props.href)) : props.onClick;

    if (props.iconSrc || props.iconSvg) {
        const icon = props.iconSrc ? (
            <img src={props.iconSrc}
                alt={props.label}
                width={16}
                height={16}
            />
        ) : null;
        const label = props.iconOnly ? null : props.label;
        return (
            <button onClick={onClick}>
                {icon ?? props.iconSvg}
                {label}
            </button>
        );
    }

    return (
        <button onClick={onClick}>
            {props.label}
        </button>
    );
}