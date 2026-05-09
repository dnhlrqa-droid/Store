import Dialog from "../components/Dialog"
import { useDialog } from "../context/DialogContext"



export const GlobalDialog = () => {
    const {dataDialog, closeDialog} = useDialog();
        
    return (
        <>
        <Dialog 
            title={dataDialog?.title}
            message={dataDialog?.message}
            confirmText={dataDialog?.confirmText}
            closeText={dataDialog?.closeText}
            icon={dataDialog?.icon}
            onConfirm={() => {
                dataDialog?.onConfirm?.();
                closeDialog()
            }}
            onClose={closeDialog}
        />
        </>
    )
}


