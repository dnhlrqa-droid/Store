import { createContext, useCallback, useContext, useState } from "react";
import type { ToastProps } from "../types/Types"; 
const ToastContext = createContext<{
    dataToast: ToastProps | null;
    openToast: (dataToast: ToastProps) => void;
    closeToast: () => void;

} | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [dataToast, setDataToast] = useState<ToastProps | null>(null);

    const openToast =  useCallback((dataToast: ToastProps) => {
      setDataToast(dataToast);
    }, []);

    const closeToast = useCallback(() => {
        setDataToast(null);
    }, []);
    
    return (
        <>
          <ToastContext.Provider value={{dataToast, openToast, closeToast}}>
             {children}
          </ToastContext.Provider>
        </>
    )
}
export default ToastProvider;
// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
    const context = useContext(ToastContext);
    if(!context) {
        throw new Error("useToast must be used within a ToastContext");  
    }
    return context;
};