import { useState } from "react";

type LoaderVariant =
    { state: 'loading', message: string; }
    | { state: 'success'; }
    | { state: 'failure', error: string; };

const Loader = () => {

    const [status, setStatus] = useState<LoaderVariant>({ state: 'loading', message: 'Please wait...' });
    // here, you can set the useState value as predefined value in anywhere so you can use only those values in all
    // components

    // const [check, setCheck] = useState(null) -> always remember don't use null values in state default

    // type User ={name: string}
    // const [check, setCheck] = useState<User | null>(null) -> use like this with expected values

    const handleStatus = () => {
        setStatus({ state: 'success' });
        // in setting the status also can take those default type values
    };

    return (
        <div>
            <h4 onClick={() => handleStatus()}>{status.state}</h4>
        </div>
    );
};

export default Loader;