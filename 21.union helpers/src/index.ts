// Union helpers

// 01. Extract<T, K>

type Events = "hover" | "click" | "doubleclick" | "keyup" | "keydown";

type MouseEvents = Exclude<Events, "keydown" | "keyup">; // excludes these event types

const handleMouseEvents = (e: MouseEvents): string => {
    return e;
};

console.log(handleMouseEvents("hover")); // you can see only mouse event types

// 02. Exclude<T,K>

type KeyEvents = Extract<Events, "keydown" | "keyup">; // extracts only these types

const handleKeyEvents = (e: KeyEvents): string => {
    return e;
};

console.log(handleKeyEvents("keydown")); // you can see only key event types

// 03. NonNullable<T>

type Numvalue = number | undefined | null;

type WholeNumber = NonNullable<Numvalue>; // removes null and undefined values

const handleAge = (age: WholeNumber): number => age;

console.log(handleAge(10)); // you can't give undefined or null values here