import { createContext, useContext, useState } from "react";

const CounterContext = createContext({});

export function CounterProvider({children}) {
    const [count, setCount] = useState(0);

    const handleCountUp = (newCount) => {
        setCount(newCount);
    }

    return (
        <CounterContext.Provider value={{count:count, handler: handleCountUp}}>
            {children}
        </CounterContext.Provider>
    )
}

export function useCounterContext() {
    const context = useContext(CounterContext);
    if (!context) {
        throw new Error("useCounterContext must be used inside a CounterProvider!");
    }
    return context;
}