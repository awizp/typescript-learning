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