import type { ChangeEvent } from "react";
import { useName } from "./hooks/useName";

const App = () => {

  const { name, setName } = useName();

  return (
    <div>
      <input placeholder="Enter your name"
        name="name"
        value={name}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
    </div>
  );
};

export default App;