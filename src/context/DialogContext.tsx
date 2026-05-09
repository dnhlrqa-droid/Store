import { createContext, useContext, useState } from "react";
import type { DialogProps } from "../components/Dialog";

const GlobalDialogContext = createContext<{
    dataDialog: DialogProps | null; 
    openDialog: (dialogData: DialogProps) => void;
    closeDialog: () => void;
} | null>(null);


export const GlobalDialogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [dataDialog, setDataDialog] = useState<DialogProps | null>(null);
    
    const closeDialog = () => {
       setDataDialog(null);
    };
   

    const openDialog = (dialogData: DialogProps) => {
        setDataDialog(dialogData);
    };

    return (
        <GlobalDialogContext.Provider value={{dataDialog, openDialog, closeDialog}}>
            {children}
        </GlobalDialogContext.Provider>
    );
}

export default GlobalDialogContext;
// eslint-disable-next-line react-refresh/only-export-components
export const useDialog = (() => {
    const context = useContext(GlobalDialogContext);
    if (!context) {
        throw new Error("useDialog must be used within a GlobalDialogProvider");
    }
    return context;
})