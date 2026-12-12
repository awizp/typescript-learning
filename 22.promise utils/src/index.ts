// Promise utils

// 01. Promise<T>

type PromiseType = Promise<string>; // even though we pass string the type going to be string when promise resolved
type AwaitedType = Awaited<Promise<string>>; // it is going to be normal string type because the promise resolved

const handleTime = async (param: string): Promise<string> => {
    await setTimeout(() => { console.log('wait'); }, 2000);
    return `You waited 2s for this param ${param}`;
};

type AwaitTimeType = Awaited<ReturnType<typeof handleTime>>;
// here, you are setting the type which is handleTime going to return the type when the promise resolves

// 02. Awaited using multiple Promise<T>

type AwaitMultiplePromise = Awaited<Promise<Promise<string>>>;

// even though it resolves multiple promises it returns string type