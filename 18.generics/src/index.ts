// Generics

// 01. generics are inferes from T which is not assigned type in function

const returnVal = <T>(n: T): T => {
    return n;
};

/*

here, <T> are called generics and the type will not be yet decided here, so whatever types comes into that function
it expects it.

we set the n type going to be T because we don't know the type yet

we are going to return the T value because it's type going to come

*/

console.log(returnVal(10));
console.log(returnVal('John'));
console.log(returnVal([1, 2, 3]));

// 02. generics constarints -> if we need to get certain things like number or strings as constant values

const returnStringOrNum = <T extends number | string>(n: T): T => {
    return n;
};

console.log(returnStringOrNum('John'));
console.log(returnStringOrNum(10));
// console.log(returnStringOrNum([1,2,3])); -> becomes error because generic expects only number or string

// 03. we can use two generics in function (two mystery values)

const returnArr = <T, K extends keyof T>(first: T, second: K): T[K] => {
    return first[second];
};

const options = { id: 1, name: 'john', age: 30 };

console.log(returnArr({ id: 1, name: "john" }, 'name'));

/*

here,
01. we pass T and K mystery types in the funcion
02. T is we don't know which are the arguements we are passing
03. K is assumed as key of T which means it only accepts objects in T becuase K value depend on it
04. we are decalre the parameters (T is an object, K is the key of T object)
05. we are returning the value so we give T[K] which is object[key]

*/

// 03. get or set props in generics

const handleUser = <T, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key];
};

type User = { id: number; name: string, email?: string; };

const user: User = { id: 1, name: 'John' };

console.log(handleUser(user, 'name'));

// you can get properties from the function by assigning return value, if you want to set ->

const setUser = <T, K extends keyof T>(obj: T, key: K, newVal: T[K]): void => {
    obj[key] = newVal;
};

console.log(setUser(user, 'email', 'john@email.com'));
// here, we set the property by adding third parameter in the function to add the new value email in user object