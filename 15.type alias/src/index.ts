// Type Alias

// 01. giving multiple types in one with | operator

type Status = "Completed" | "Pending" | "New";

const statusCheck = (s: Status): string => {
    switch (s) {
        case "New":
            return `Status is ${s}`;
        case "Completed":
            return `Status is ${s}`;
        case "Pending":
            return `Status is ${s}`;
        default:
            return `Unknown status`;
    }
};

// 02. merging all types with & operator

type User = { name: string; email?: string; };
type Admin = { role: string[], permission: boolean; };

type Person = User & Admin;