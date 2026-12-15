type Props = {
  id: number;
  name: string;
  isActive: boolean;
};

const DefaultProps = ({ id, name = "john", isActive = false }: Props) => {
  // default props is identical to normal value declares when passing them as props
  return (
    <>
      <h3 className="m-5">02. Default Props</h3>

      <table className="table border m-5">
        <thead className="bg-amber-100">
          <tr className="py-1.5 table-row">
            <td className="italic px-3 py-1 table-cell border">Id</td>
            <td className="italic px-3 py-1 table-cell border">Name</td>
            <td className="italic px-3 py-1 table-cell border">Status</td>
          </tr>
        </thead>
        <tbody className="bg-amber-50">
          <tr className="table-row">
            <td className="px-3 py-1 table-cell border">{id}</td>
            <td className="px-3 py-1 table-cell border">{name}</td>
            <td className="px-3 py-1 table-cell border">{isActive ? 'Active' : 'Inactive'}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default DefaultProps;