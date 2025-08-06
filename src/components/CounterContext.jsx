import React, { createContext, useState } from 'react'

const CounterContext = createContext();
    function CounterProvider({ children }) {
    const [count, setCount] = useState(0);
    const onIncreament = () => (setCount(prev => prev + 1));
    const onDecreament = () => (setCount(prev => prev - 1));


    return (
        <div>
            <CounterContext.Provider value={{ count, onIncreament, onDecreament }}>
                {children}
            </CounterContext.Provider>
        </div>
    );
}


export { CounterContext, CounterProvider };