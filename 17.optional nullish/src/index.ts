// Optional nullish

// 01. creating the function to set the values based on types

type AdminType = { role: 'Admin', permission: string[]; }; // sets Admin value explicitly
type UserType = { role: 'User', createdAt: Date; }; // sets User value explicitly

type User = AdminType | UserType;

const describeUser = (u: User) => {
    if ('permission' in u) return `Admin has ${u.permission.join(',')}`;
    else return `User has created at ${u.createdAt}`;
};

// in this function we are describe which access that role needs and has keys in u object.
// when you declare the object when initiates, it will show which values needs specifically for that keys

console.log(describeUser({ role: 'Admin', permission: ['access'] }));

// you can see when you describe the role while logs it and after that admin keys only shows if you declare admin

// 02. ?? and || this or that concept

const numberVal: number | undefined = 10;
const booleanVal: boolean | string = "";

// here we declare the variables with some default value and we can assign this or that in another variable

const age = numberVal ?? 30;

/*

This is called the Nullish operator, It tells the computer use numberVal, unless it is completely empty (null or undefined). If it's empty, use 30 instead

*/
const isActive = booleanVal || "false";

/*

This is the Logical OR operator. It checks if booleanVal is "truthy" (has a real, active value). If booleanVal is "falsy" (like false, 0, or an empty text string ""), it falls back to false.

*/

console.log(age, isActive);