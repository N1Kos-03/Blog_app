'use client';

import { createContext, ReactNode } from "react";

export interface IAppContext {
    github: string;
}

export const AppContext = createContext<IAppContext>({
    github: '',
});

export const AppContextProvider = ({
    github,
    children,
}: IAppContext & { children: ReactNode }) => {

    return (
        <AppContext.Provider value={{ github }}>
            {children}
        </AppContext.Provider>
    );
};