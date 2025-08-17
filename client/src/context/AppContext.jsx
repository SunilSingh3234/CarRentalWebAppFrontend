import React, { createContext, useContext } from "react";


export const AppContext = createContext
const value={}
export const AppProvider = ({ children }) => {
    return (<AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>)
}


export const useAppContext = () => {
    return useContext(AppContext);
}