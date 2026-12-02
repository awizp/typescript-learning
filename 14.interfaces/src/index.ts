// Interfaces

// 01. interface is also like types to annotate types in object

interface User {
    id: number;
    name: string;
    email?: string;
    readonly createdAt: Date;
}

const user: User = {
    id: 1,
    name: "john",
    email: "john@email.com",
    createdAt: new Date()
};

// 02. it is pretty useful when you can extend their properties with another interface

interface Admin extends User {
    role: string;
    permission: boolean;
}

const admin: Admin = {
    id: 2,
    name: "admin",
    email: "admin@email.com",
    role: 'admin',
    permission: true,
    createdAt: new Date()
};

// 03. you can inherit multiple interface at once

interface IsActive {
    isActive: boolean;
}

interface ActiveMod extends Admin, IsActive { }

const mod: ActiveMod = {
    id: 3,
    name: "Mod",
    email: "Mod@email.com",
    role: 'Mod',
    permission: true,
    createdAt: new Date(),
    isActive: true
};