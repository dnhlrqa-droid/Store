import React, { createContext, useContext, useState } from "react";

interface SearchContextType {
    searchInput: string,
    setSearchInput: (value: string) => void,
}

const SearchContext = createContext<SearchContextType | null>(null);


const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
     const [searchInput, setSearchInput] = useState<string>("");


    return (
        <>
           <SearchContext.Provider value={{searchInput, setSearchInput}}>
                 {children}
           </SearchContext.Provider>
        </>
    )

}

export default SearchProvider;
// eslint-disable-next-line react-refresh/only-export-components
export const useSearch = () => {
    const context = useContext(SearchContext);
    if(!context) {
        throw new Error("useToast must be used within a ToastContext");  
    }
    return context;
};