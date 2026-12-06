// Index Signatures

// 01. Declare the index key type in objects

type User = { [k: string]: string | number; };

const user: User = { id: 1, name: "John", email: "john@email.com" };

// k -> object key type decalred as string

// 02. Declare index with default key value

type Point = Record<"start" | "end", number>;

const line: Point = { start: 10, end: 20 };

console.log(line["start"]);

// 03. Declare with map method

const price = new Map<string, number>();
price.set("inRupees", 150);
console.log(price);