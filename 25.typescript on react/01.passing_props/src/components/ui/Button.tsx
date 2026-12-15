import type { ComponentProps } from "react";

type ButtonVariants = "primary" | "outline";
type ButtonType = { variant?: ButtonVariants, name: string; };
type ButtonComponentProp = ComponentProps<'button'>;
type ButtonProps = ButtonComponentProp & ButtonType;

const Button = ({ variant = "primary", name, style, ...rest }: ButtonProps) => {
    const ButtonStyle: Record<ButtonVariants, string> = {
        primary: "bg-black text-white",
        outline: "bg-white border text-black"
    };

    return (
        <button
            {...rest}
            style={{ ...style }}
            className={`${ButtonStyle[variant]} px-3 py-1.5 rounded-lg shadow hover:shadow-lg cursor-pointer hover:-translate-y-0.5 transition ease-in`}
        >
            {name}
        </button>
    );
};

export default Button;