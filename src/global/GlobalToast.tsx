import { useToast } from "../context/ToastContext";
import Toast from "../utils/Toast";




export default function GlobalToast() {
    const {dataToast} = useToast();
    return (
        <>
          <Toast 
             message={dataToast?.message}
             type={dataToast?.type}
             icon={dataToast?.icon}
          />
        </>
    )
}