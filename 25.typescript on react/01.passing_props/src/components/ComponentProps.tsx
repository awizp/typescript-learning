import type { ReactNode } from "react";

interface Props {
    name: string;
    component?: ReactNode;
}

const ComponentProps = ({ name, component }: Props) => {
    return (
        <>
            <h3 className="m-5">05. Component Props</h3>

            <table className="table border m-5">
                <thead className="bg-amber-100">
                    <tr className="py-1.5 table-row">
                        <td className="italic px-3 py-1 table-cell border">Name</td>
                        <td className="italic px-3 py-1 table-cell border">Color</td>
                    </tr>
                </thead>
                <tbody className={''}>
                    <tr className="table-row bg-amber-50">
                        <td className="px-5 py-2 table-cell border">{name}</td>
                        <td className="px-5 py-2 table-cell border">{component}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
};

export default ComponentProps;