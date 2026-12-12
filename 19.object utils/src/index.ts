// Utils in objects

// 01. Partial<T> -> use when needed few partial keys from the type but values can't be skipped

type Address = { city: string; capital: string; };
type User = { id: number; name: string; email?: string, address?: Address; };

const user1: Partial<User> = { name: 'john', address: { city: 'LA', capital: 'NY' } };

// 02. Required<T> -> use when needed all types even it is optional

const user2: Required<User> = { id: 1, name: 'john', email: 'john@email.com', address: { city: 'LA', capital: 'NY' } };

// 03. Pick<T, K> -> only picks required keys

const user3: Pick<User, "name" | "id"> = { id: 1, name: 'john' };

// 04. Omit<T, K> -> omits the value

const user4: Omit<User, "email"> = { id: 1, name: 'john' };

// 05. Readonly<T> -> can't assign values after declared it

const user5: Readonly<User> = { id: 1, name: 'john' };
// user5.name='doe' -> become error

// 06. Record<K,T> -> set the record of key values required

const user6: Record<"admin" | "user", User> = {
    admin: { id: 1, name: 'john' },
    user: { id: 1, name: 'doe' }
};
