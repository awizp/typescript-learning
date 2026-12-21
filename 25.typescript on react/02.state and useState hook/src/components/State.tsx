import Button from './ui/Button';
import Loader from './ui/Loader';
import { useState } from 'react';

const State = () => {

    const [count, setCount] = useState(0);  // TS knows it's type by inference by number type
    // const [count, setCount] = useState<number>(0); -> you can also refer its type

    return (
        <div className='bg-white h-screen flex flex-col gap-8 justify-center items-center'>
            <div className='space-y-5'>
                <h3 className='text-center font-semibold italic text-3xl'>{count}</h3>

                <div className='flex justify-center items-center gap-3'>
                    <Button title="+" mode="light" onClick={() => setCount(prev => prev + 1)} />
                    <Button title="-" mode="light" onClick={() => setCount(prev => prev === 0 ? 0 : prev - 1)} />
                    <Button title="Reset" mode="light" onClick={() => setCount(0)} />
                </div>
            </div>

            <Loader />
        </div>
    );
};

export default State;