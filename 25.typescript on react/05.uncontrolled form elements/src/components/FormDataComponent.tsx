import { useState, type SubmitEvent, useRef } from "react";

type User = { name: string; age: number; };

const FormDataComponent = () => {

    /*
    
    01. Here, we are just collecting the form data from user so we are not control the data
    02. for this type uncontrolled elements should handle by this method
    03. you need to specify which type of data need in useState and you need to convert string types to sepcified types
    04. don't use the null value by default always remember
    05. always give default value to the uncontrolled inputs data
    
    */

    const formRef = useRef<HTMLFormElement | null>(null);

    const [userData, setUserData] = useState<User | null>(null);

    const convertString = (data: FormData, key: string): string | null => {
        const res = data.get(key);
        return typeof res === 'string' ? res : null;
    };

    const convertNumber = (data: FormData, key: string): number | null => {
        const extractStringVal = convertString(data, key);

        if (extractStringVal === null) return null;

        const convertedNum = Number(extractStringVal);

        return Number.isFinite(convertedNum) ? convertedNum : null;
    };

    const handleFormSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const fd = new FormData(e.currentTarget);
        const userName = convertString(fd, 'name');
        const userAge = convertNumber(fd, 'age');

        if (userName !== null && userAge !== null) {
            setUserData({ name: userName, age: userAge });
        }
    };

    return (
        <form onSubmit={handleFormSubmit} ref={formRef}>
            <input
                name="name"
                defaultValue={"John Doe"}
                placeholder="Enter your name"
            />
            <input
                name="age"
                defaultValue={18}
                placeholder="Enter your age"
            />
            <button type="submit">Submit</button>
        </form>
    );
};

export default FormDataComponent;