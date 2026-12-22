``` text
**************************************************************************
*                                                                        *
*  *****  *   *  ****   *****   ****   ****  ****   *****  ****   *****  *
*    *     * *   *   *  *      *      *      *   *    *    *   *    *    *
*    *      *    ****   ****    ***   *      ****     *    ****     *    *
*    *      *    *      *          *  *      *  *     *    *        *    *
*    *      *    *      *****  ****    ****  *   *  *****  *        *    *
*                                                                        *
**************************************************************************
```

## Concepts Explained

01. Basic

The starting line. Think of TypeScript like putting labels on storage boxes—if a box is labeled for numbers, it won't let you accidentally drop text inside.

---

02. Inference

TypeScript is smart enough to guess the type automatically. If you write let score = 10, you don't have to tell it score is a number—it figures that out on its own.

---

03. Primitive

The basic building blocks of data: string (text), number (digits), and boolean (true/false). Almost everything else is built out of these.

---

04. Special

Types for unusual situations—like any (turn off safety rules), unknown (safe version of any where you must check first), void (a function returns nothing), and never (code that never finishes, like an infinite loop or error).

---

05. Objects

Setting rules for the shape of an object. If a user object needs a name and an age, TypeScript makes sure you don't forget one or misspell a key.

---

06. Literals

Locking a variable down to exact values instead of a broad type. For example, a light switch can only be "on" or "off" not just any random text string.

---

07. Assertions

Sometimes you know more about a value than TypeScript does. Using as tells TypeScript, "Trust me, treat this value as this specific type."

---

08. Unions

Using | to mean "this OR that." For example, an ID might be a string | number either one is allowed.

---

09. Intersections

Using & to glue two types together into one combined type. It means a value must have all the properties from both types at the same time.

---

10. Arrays

Lists where every item follows the same rule, like string[] (a list of text only) or number[] (a list of numbers only).

---

11. Tuples

A strict, fixed-order list where every spot has its own exact type. For example, [string, number] means position 0 must be text and position 1 must be a number.

---

12. Params Annotations

Setting rules for what a function expects to receive (including optional inputs marked with ?) and what it sends back.

---

13. Rest Tuples

Using ... (rest and spread) with tuples and function parameters so you can cleanly pass around or collect a flexible list of arguments while keeping every type accurate.

---

14. Interfaces

A blueprint for objects—like a character sheet in a game that lists every required stat and its type. Interfaces are also easy to extend when you want to build on top of an existing one.

---

15. Type Alias

Giving a custom nickname to any type (primitives, unions, objects, or tuples) using the type keyword so you can reuse it cleanly without repeating yourself.

---

16. Index Signatures

Useful when you know the type of keys and values in an object (like a dictionary or scoreboard), even if you don't know all the key names ahead of time.

---

17. Optional & Nullish

Handling missing values safely. Using ?. (optional chaining) stops your app from crashing if something is missing, and ?? (nullish coalescing) gives you a clean backup value when something is null or undefined.

---

18. Generics

Writing one reusable template that works with any type without losing safety. Think of <T> like a shipping box label: today it carries books, tomorrow it carries shoes, and TypeScript tracks both properly.

---

19. Object Utils

Built-in shortcut tools for reshaping object types like Partial (make everything optional), Required (make everything mandatory), Pick (grab only a few keys), Omit (drop certain keys), and Readonly (lock it from changes).

---

20. Function Utils

Built-in helpers for reading types directly off functions like Parameters (grab the input types) and ReturnType (grab the output type)—so you never have to write them twice.

---

21. Union Helpers

Built-in tools to filter union types like Exclude (remove specific options), Extract (keep only matching options), and NonNullable (strip out null and undefined).

---

22. Promise Utils

Working safely with async code and API calls. Tools like Promise<T> and Awaited<T> tell TypeScript what kind of data you'll actually get after a Promise finishes loading.

---

23. Class Constructors

Using constructor inside a class to set up a new object's starting values with TypeScript checking that you pass the right types every time you use new.

---

24. Access Modifiers

Controlling who can touch a class's data: public (anyone), private (only inside the class), and protected (inside the class and its child classes), plus get and set to safely read and update values.

---

25. TypeScript on React

Putting it all together in React! Typing component props, useState hooks, and button/input events so your UI components catch bugs right inside the editor.

---