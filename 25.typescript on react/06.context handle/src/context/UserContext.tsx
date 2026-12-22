import { createContext, useState, type ReactNode } from "react";

type UserType = { name: string; setName: (val: string) => void; };

// eslint warning comment -> fast refresh only works on seperate files warning
// if you want to silence warning seperate context and provider in seperate two files
export const UserContext = createContext<UserType | null>(null);

export const UserProvider = ({ children }: { children: ReactNode; }) => {

    const [name, setName] = useState<string>('');

    return (
        <UserContext.Provider value={{ name, setName }}>
            {children}
        </UserContext.Provider>
    );
};