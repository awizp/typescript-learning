// Params Annotations

// 01. create a function always with type annotations

const logNum = (num: number): number => {
    return num;
};

// 02. even though typescript knows it types in functions you should apply type annotations

type Rectangle = { l: number, b: number; };

const AreaOfRectangle = (r: Rectangle): number => {
    return r.l * r.b;
};

console.log(AreaOfRectangle({ l: 10, b: 5 }));

// 03. Optional params in functions

const logger = (str?: string): string => {
    const txt = str ? str.toLocaleUpperCase() : 'default';
    return `Hello, ${txt}`;
};

const logger1 = (str: string = 'default'): string => {
    return str.toLocaleUpperCase();
};

// if you give optional in functions you need to give default value or else it'll become undefined

// 04. in functions if you give more than one params order also so important in Typescript

const serverConnect = (host: string, port: number, mode: string): string => {
    const msg = `${host} is running on PORT ${port} on ${mode} mode`;
    return msg;
};

console.log(serverConnect('localhost', 8080, 'development'));

// look the order wise params

// 05. inference retrun

const simpleReturn = (num: number) => {
    return num;
};

// in this function that knows automatically that returns number by inference even though you should give type