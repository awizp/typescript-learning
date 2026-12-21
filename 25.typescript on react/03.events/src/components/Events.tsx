import { useState, type ChangeEvent, type MouseEvent, type SubmitEvent, type KeyboardEvent } from "react";

const Events = () => {

    const [nameVal, setNameVal] = useState<string>('');

    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setNameVal(e.target.value);
    };

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        console.log(e.currentTarget);
    };

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
    };

    const handleKeyChange = (e: KeyboardEvent<HTMLInputElement>) => {
        console.log(e.code);
    };

    /*
    
    01. Here, you need to give the function name events type when you pass them as parameters
    02. you need to specify what type of event occurs in that particular element
        01. Mouse Event -> click, double click
        02. Change Event -> onChange, onSubmit
        03. Keyboard Event -> key up, key down
        04. Form Event -> submit events and action events
    03. after the events you need to specify which HTML element performs that action of the event
    04. Then you can clearly select which action do you want to perform easily
    
    */

    return (
        <form onSubmit={handleSubmit}>
            <input
                placeholder="Enter your name"
                value={nameVal}
                onChange={handleNameChange}
                onKeyDown={handleKeyChange}
            />
            <button onClick={handleClick}>Submit</button>
        </form>
    );
};

export default Events;