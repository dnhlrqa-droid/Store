
import { useToast } from "../context/ToastContext";

import { type ToastProps } from "../types/Types";
import { COLORS } from "./constants";



export default function Toast({ message, type, icon }: ToastProps) {
    const {dataToast} = useToast();
    
    return (
        <>
        <div className="flex items-center justify-center">
            <div className={`${COLORS[type ?? "success"]} fixed top-10 z-50 w-[90%] sm:w-[45%] xl:w-[30%] h-14 md:h-16 p-2 rounded-2xl flex items-center justify-center
              transition-all duration-300 transform ${dataToast ? " opacity-100 translate-y-8" : "opacity-0 translate-y-0"}
            `}>
                <p className="text-xl md:text-xl  text-white mr-2">
                    {icon}
                </p>
                <p className="text-sm md:text-lg  text-white ">{message}</p>
            </div>
        </div>
        </>
    )
}