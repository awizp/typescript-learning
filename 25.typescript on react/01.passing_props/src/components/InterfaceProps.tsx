import type { ReactNode } from "react";

interface Props {
    id: number;
    name: string;
    title?: string;
    element: ReactNode;
    // it is can be string, number or React nodes like elements or another components
    // always import it don't forgot
}

const InterfaceProps = ({ id, name, title, element }: Props) => {
    return (
        <>
            <h3 className="m-5">01. Interface Props</h3>

            <table className="table border m-5">
                <thead className="bg-amber-100">
                    <tr className="py-1.5 table-row">
                        <td className="italic px-3 py-1 table-cell border">Id</td>
                        <td className="italic px-3 py-1 table-cell border">Name</td>
                        <td className="italic px-3 py-1 table-cell border">Title</td>
                        <td className="italic px-3 py-1 table-cell border">Element</td>
                    </tr>
                </thead>
                <tbody className="bg-amber-50">
                    <tr className="table-row">
                        <td className="px-3 py-1 table-cell border">{id}</td>
                        <td className="px-3 py-1 table-cell border">{name}</td>
                        <td className="px-3 py-1 table-cell border">{title ?? 'Whatever'}</td>
                        <td className="px-3 py-1 table-cell border">{element}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
};

export default InterfaceProps;