import React, { createContext, useState } from 'react';
export const NavbarContext = createContext();

const NavContext = ({children}) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
        <NavbarContext.Provider value={{isOpen, setIsOpen}}>
             {children}
        </NavbarContext.Provider>
        </>
    );
}
export default NavContext;