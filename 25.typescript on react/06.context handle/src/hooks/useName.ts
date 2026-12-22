import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export const useName = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useName must be used inside a UserProvider");
    }
    return context;
};