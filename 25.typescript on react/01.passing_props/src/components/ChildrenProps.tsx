import type { ReactNode } from "react";

interface Props {
    name: string;
    children?: ReactNode;
}

const ChildrenProps = ({ name = "Tag Name", children }: Props) => {
    return (
        <>
            <h3 className="m-5">03. Children Props</h3>

            <table className="table border m-5">
                <thead className="bg-amber-100">
                    <tr className="py-1.5 table-row">
                        <td className="italic px-3 py-1 table-cell border">Name</td>
                        <td className="italic px-3 py-1 table-cell border">Status</td>
                    </tr>
                </thead>
                <tbody className="bg-amber-50">
                    <tr className="table-row">
                        <td className="px-3 py-1 table-cell border">{name}</td>
                        <td className="px-3 py-1 table-cell border">{children ? children : 'No Element Found'}</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
};

export default ChildrenProps;