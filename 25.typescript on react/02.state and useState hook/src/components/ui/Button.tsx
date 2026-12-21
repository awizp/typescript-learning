import type { ComponentProps } from "react";

type BtnMode = 'light' | 'dark';
type BtnType = { title: string; mode: BtnMode; };
type BtnComponent = ComponentProps<'button'>;
type BtnProps = BtnComponent & BtnType;

const Button = ({ title, mode, style, ...rest }: BtnProps) => {

    const btnMode: Record<BtnMode, string> = {
        light: 'bg-white text-black',
        dark: 'bg-black text-white'
    };

    return (
        <button
            {...rest}
            style={{ ...style }}
            className={`${btnMode[mode]} rounded-lg px-3 py-1.5 border italic cursor-pointer transition hover:-translate-y-0.5 ease-in`}>
            {title}
        </button>
    );
};

export default Button;