import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserContextProvider({children}){

    const [data, setData] = useState({ name: "", mail: "" });

    const registerName = (str) => {
        setData((prev) => ({ ...prev, name: str }));
    };

    const registerMail = (str) => {
        setData((prev) => ({ ...prev, mail: str }));
    };

    return (
        <UserContext.Provider value={{data , registerName, registerMail}}>
            {children}
        </UserContext.Provider>
    )
    

}