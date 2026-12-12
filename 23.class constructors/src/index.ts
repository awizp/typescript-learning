// Class Constructors

// 01. class constructor type and decalration

class User {
    id: number;
    name: string;
    isActive: boolean;
    email?: string;
    createdAt: Date = new Date();

    constructor(id: number, name: string, isActive: boolean, email?: string) {
        this.id = id;
        this.name = name;
        this.isActive = isActive;
        if (email) this.email = email;
    }
}

const user1 = new User(1, "john", true);
const user2 = new User(2, "doe", false, "doe@email.com");

// here,

/*

01. class constructors are known as decalre types in constructors like id, name, isActive and email
02. you must declare the values in constructors
03. you can give optional type values
04. you can give default initialization like createdAt type which is default value is new Date()

*/