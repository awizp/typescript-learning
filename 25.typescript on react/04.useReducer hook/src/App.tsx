import Reducer from "./components/Reducer";

const App = () => {
  return (
    <div className="h-screen flex justify-center items-center">
      <Reducer initial={0} />
    </div>
  );
};

export default App;