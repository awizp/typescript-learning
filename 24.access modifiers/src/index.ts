// Access Modifiers

// 01. Private types and methods

class BankAccount {
    name: string;
    private balance: number = 0;
    #accNumber: number = 456345;
    protected ifscCode: number = 1234;

    constructor(name: string) {
        this.name = name;
    }

    deposit(amount: number) {
        if (amount <= 0) return `${amount} can't be deposit to the account`;
        this.balance += amount;
    }

    getAccountNumber() {
        return this.#accNumber;
    }
}

// private declared methods only accessible within class

const user1 = new BankAccount('john');

user1.deposit(2500);
console.log(user1.getAccountNumber());

// 02. protected modifiers used in inheritance classes

class KYCVerify extends BankAccount {
    constructor(name: string) {
        super(name);
    }

    getIFSCCode() {
        return this.ifscCode;
    }
}

const user2 = new KYCVerify('doe');

// here, you can get private and protected values from the parent class

user2.deposit(1500);
console.log(user2.getIFSCCode());

// 03. getters and setters

class Temperature {
    private temp: number;

    constructor(temp: number) {
        this.temp = temp;
    }

    get celsius(): number {
        return this.temp;
    }

    set celsius(temp: number) {
        if (typeof temp !== "number") throw new Error(`${temp} is not a valid temperature`);
        this.temp = temp;
    }

    get fahrenheit(): number {
        return (this.temp * 9) / 5 + 32;
    }

    set fahrenheit(temp: number) {
        if (typeof temp !== "number") throw new Error(`${temp} is not a valid temperature`);
        this.celsius = (temp - 32) * 5 / 9;
    }
}

const temp = new Temperature(35);
temp.celsius = 45;
temp.fahrenheit = 35;

// after initiates the class if you give the setter into values it's like passing the arguements in setter function