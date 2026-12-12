// Utils in functions

// 01. ReturnType and Parameters

const handleUser = (name: string, age: number): object => {
    return { name, age, createdAt: new Date() };
};

type UserParamInfo = Parameters<typeof handleUser>;
// Parammeters -> if the function declares it takes its parameters type only
type UserReturnInfo = ReturnType<typeof handleUser>;
// ReturnType -> if the function decalres it gives the return type of the function

const userInfo: UserParamInfo = ["john", 30,];
// in this array you can see only values going to be the string and number value for handleUser function
const user: UserReturnInfo = handleUser(...userInfo);
// here, we are going to return only the object which is function return type

// 02. class utils -> 

class User {
    constructor(public name: string, public age: number) {
        this.name = name;
        this.age = age;
    }

    greet() {
        return `Hi, welcome as a user Mr.${this.name}`;
    }
}

type UserConstructorInfo = ConstructorParameters<typeof User>; // gives constructor proerties as types
type UserObjectInfo = InstanceType<typeof User>; // gives what instance it creates from the class as type

const userConstructors: UserConstructorInfo = ["john", 30];
// same only accept constructor types as name and age in class
const userObj: UserObjectInfo = new User(...userConstructors);
// instance of user class type

console.log(userObj.greet());
console.log(userObj.age);
console.log(userObj.name);