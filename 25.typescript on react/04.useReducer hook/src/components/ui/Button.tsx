import type { ComponentProps } from "react";

type BtnType = "light" | "dark";
type BtnExpectProps = { title: string; mode: BtnType; };
type BtnComponent = ComponentProps<'button'>;
type BtnProps = BtnExpectProps & BtnComponent;

const Button = ({ mode, title, style, ...rest }: BtnProps) => {

    const BtnVariant: Record<BtnType, string> = {
        light: "text-black border bg-white",
        dark: "text-white bg-black"
    };

    return (
        <button
            {...rest}
            style={{ ...style }}
            className={`${BtnVariant[mode]} px-3 py-1.5 rounded-lg cursor-pointer hover:-translate-0.5 transition ease-in font-bold italic`}
        >
            {title}
        </button>
    );
};

export default Button;