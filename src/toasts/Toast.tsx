
import { useToast } from "../context/ToastContext";
import type { ReactNode } from "react";

type ToastType = "success" | "error" | "info";

export type ToastProps = {
    message?: string;
    type?: ToastType;
    icon?: ReactNode;
};

type ToastColors = {
    error: string | null;
    success: string | null;
    info: string | null;
};

const colorsToast: ToastColors = {
   error: "bg-red-700",
   success: "bg-green-800",
   info: "bg-blue-700",
};

export default function Toast({ message, type, icon }: ToastProps) {
    const {dataToast} = useToast();
    
    return (
        <>
        <div className="flex items-center justify-center">
            <div className={`${colorsToast[type ?? "success"]} fixed top-10 z-50 w-[90%] sm:w-[45%] xl:w-[30%] h-14 md:h-16 p-2 rounded-2xl flex items-center justify-center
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