import { useReducer } from "react";
import Button from "./ui/Button";

type CounterState = { value: number; step: number; };
type CounterAction = { type: "INCREMENT"; } | { type: "DECREMENT"; } | { type: "RESET", to?: number; };

const Reducer = ({ initial = 0 }) => {

    /*
    
    01. Always define the init initial values before hand -> counter state
    02. Always mention what are the types in action you are going to use -> counter action
    03. call useReducer and define the state and action
    04. You can pass the dispatch value to child components also by following method
        const DispathProps = Dispatch<CounterAction> -> define the type of prop
        const ChildComponent = ({dispath}: {dispath: DispathProps})=>{... some TSX code} -> pass it on the component as prop
    
    */

    const init = (initialValue: number): CounterState => {
        return { value: initialValue, step: 1 };
    };

    const counterHandle = (state: CounterState, action: CounterAction): CounterState => {
        switch (action.type) {
            case "INCREMENT":
                return { ...state, value: state.value + state.step };
            case "DECREMENT":
                return { ...state, value: state.value === 0 ? 0 : state.value - state.step };
            case "RESET":
                return { ...state, value: action.to ?? 0 };
            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(counterHandle, initial, init);

    return (
        <div className="flex justify-center items-center">
            <div className="space-y-5">
                <h3 className="text-5xl italic text-center">{state.value}</h3>

                <div className="flex gap-3 items-center">
                    <Button
                        mode="light"
                        title={"+"}
                        onClick={() => dispatch({ type: "INCREMENT" })} />
                    <Button
                        mode="light"
                        title={"-"}
                        onClick={() => dispatch({ type: "DECREMENT" })} />
                    <Button
                        mode="light"
                        title={"Reset"}
                        onClick={() => dispatch({ type: "RESET", to: 5 })} />
                </div>
            </div>
        </div>
    );
};

export default Reducer;