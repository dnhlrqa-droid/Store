import React, { createContext, useState, useContext, type Dispatch } from "react";

interface CategoryContextType {
    buttonCategory: string,
    setButtonCategory: Dispatch<React.SetStateAction<string>>
}

const CategoryContext = createContext<CategoryContextType | null>(null);

export const  ProviderCategoryContext: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [buttonCategory, setButtonCategory] = useState<string>("all");

    return (
        <CategoryContext.Provider value={{buttonCategory, setButtonCategory}}>
            {children}
        </CategoryContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCategoryContext = () => {
    const context = useContext(CategoryContext);
        if (!context) {
            throw new Error("useCategoryContext must be used within a CategoryContext");
        }
      return context;
}