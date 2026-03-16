import { useDialog } from "../context/DialogContext";



export type DialogProps = {
    title?: string;
    message?: string;
    confirmText?: string;
    closeText?: string;
    icon?: React.ReactNode;
    onConfirm?: () => void;
    onClose?: () => void;
}



export default function Dialog({ onConfirm, onClose, title, message, icon, confirmText, closeText }: DialogProps): React.ReactNode {
      const {dataDialog} = useDialog();
      const isOpenDialog = dataDialog !== null
      
      if(!isOpenDialog)return;
    return (
        <>
            <div onClick={onClose} className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition-all duration-300
                ${isOpenDialog ? "scale-100 opacity-100" : "scale-0 opacity-0 "}`}>
                <div className="bg-white rounded-2xl p-6 sm:w-[80%] md:w-[60%] lg:w-[50%] xl:w-[40%] w-[95%] text-center relative overflow-hidden">
                    <h2 className="text-5xl mb-4 ">{icon}</h2>
                    <h2 className="text-xl font-semibold mb-4">{title}</h2>
                    <p className="text-gray-600 mb-6">{message}</p>      
                    <div className="flex items-end justify-end gap-4">
                        <button onClick={onConfirm} className="px-4 py-1.5 bg-red-700 text-white rounded-lg hover:bg-red-900 transition-all duration-300
                         cursor-pointer min-w-20 ring-1 ring-gray-100 hover:text-white active:text-white active:bg-red-900
                        ">
                            {confirmText}
                        </button>
                        <button className="px-4 py-1.5 bg-indigo-700 text-gary-700 rounded-lg hover:bg-indigo-900 transition-all duration-300
                            cursor-pointer min-w-20 ring-1 ring-indigo-500 text-white active:text-white active:bg-indigo-900"
                           onClick={onClose}>
                            {closeText}
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}