// const COLOR_VARIANTS = ["primary", "secondary", "dark"] as const;
// first we create a fixed color variables
// type ColorVariants = (typeof COLOR_VARIANTS)[number];
// decalre the color variants types by index number

type ColorVariants = "primary" | "secondary" | "dark";

interface Props {
    name: string;
    color?: ColorVariants; // color variables going to be only three decalred variants
}

const ConstVariables = ({ name, color = 'primary' }: Props) => {

    const styleNames: Record<ColorVariants, string> = {
        primary: 'bg-amber-500 text-white',
        secondary: 'bg-amber-50',
        dark: 'bg-amber-900 text-white'
    };

    // here, the most important part we create styles priorly to give only one classname based on the color we gives
    // we create a record with color variant and their values
    // then we can give styleNames object and the key(that will be the color prop) in classname section

    return (
        <>
            <h3 className="m-5">04. Constant Variables</h3>

            <table className="table border m-5">
                <thead className="bg-amber-100">
                    <tr className="py-1.5 table-row">
                        <td className="italic px-3 py-1 table-cell border">Name</td>
                        <td className="italic px-3 py-1 table-cell border">Color</td>
                    </tr>
                </thead>
                <tbody className={styleNames[color]}>
                    <tr className="table-row">
                        <td className="px-3 py-1 table-cell border">{name}</td>
                        <td className="px-3 py-1 table-cell border">{color}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
};

export default ConstVariables;