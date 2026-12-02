// Rest and Spread in Tuples

// 01. rest params in functions

const addNums = (...nums: number[]): number => {
    return nums.reduce((num: number, acc: number) => acc + num, 0);
};

console.log(addNums(1, 2, 3, 4, 5));

// here, i used rest operator to make an arguements as list that i used tuples

// 02. create range funtions using range tuples

const rangefunc = (...args: [start: number, end: number, step?: number]): number[] => {
    const [start, end, step = 1] = args;
    const arr: number[] = [];

    for (let n = start; end < start; n += step) arr.push(n);
    return arr;
};

console.log(rangefunc(2, 10));
console.log(rangefunc(2, 10, 2));

// here, you can pass the number of arguements while calling the function that retruns range of array
// you can see how fixed type and fixed length tuples are useful to determine the parameters

// 03. passing arguemennts with spread operator

const arr = [10, 20];
const arrFixed = [10, 20] as const;

const areaFunc = (x: number, y: number): number => {
    return x * y;
};

// console.log(areaFunc(...arr)) -> it becomes error because that arr values can change in meantime
// if array value changes it also chnages value in the function so you need to use that arr remains const
// that known as read only

console.log(areaFunc(...arrFixed));