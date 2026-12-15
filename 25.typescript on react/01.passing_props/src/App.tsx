import InterfaceProps from "./components/InterfaceProps";
import DefaultProps from "./components/DefaultProps";
import ChildrenProps from "./components/ChildrenProps";
import ConstVariables from "./components/ConstVariables";
import ComponentProps from "./components/ComponentProps";
import Button from "./components/ui/Button";

const App = () => {
  return (
    <div>
      <InterfaceProps
        id={1}
        name={'Passing props and types added by interface'}
        title={"Strong HTML tage example"}
        element={<strong>Strong Tag</strong>}
      />

      <DefaultProps
        id={2}
        name="Doe"
        isActive={true}
      />

      <ChildrenProps
        name="Unordered list"
        children={
          <ul className="px-3">
            <li className="list-disc">John</li>
            <li className="list-disc">Doe</li>
          </ul>
        }
      />

      <ChildrenProps name="Ordered list">
        <ol className="px-3">
          <li className="list-decimal">John</li>
          <li className="list-decimal">Doe</li>
        </ol>
      </ChildrenProps>
      {/* above example shows how two types of children props pass within the component */}

      <ConstVariables
        name="Color Variant"
        color="dark"
      />
      {/* only fixed values can be passed as props */}

      <ComponentProps
        name="Button Component"
        component={<Button name="primary" variant="primary" />}
      />
      {/* gave button component as prop here and creating the components */}

    </div>
  );
};

export default App;