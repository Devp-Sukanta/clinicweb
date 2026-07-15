import { toast } from "sonner"

export const successToast = async (message) => {
    return toast.success(message)
}

export const errorToast=(message)=>{
    return toast.error(message)
}