import { createContext, useContext, useState } from "react";

const NameContext = createContext();

export function NameProvider ({children}) {
    const [name, setName] = useState("");

    const handleNameChange = (newName) => {
        setName(newName);
    }

    return (
        <NameContext.Provider value={{name: name, handler: handleNameChange}}>
            {children}
        </NameContext.Provider>
    )
}

export function useNameContext() {
    const context = useContext(NameContext);
    if(!context) {
        throw new Error("Must be inside a NameProvider");
    }
    return context;
}