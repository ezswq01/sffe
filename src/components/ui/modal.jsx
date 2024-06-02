import { useModal } from "@/store/modal";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const Modal = () => {
    const modal = useModal((state) => state.content);
    const close = useModal((state) => state.close);
    return (
        <Dialog
            open={modal?.state}
            onOpenChange={close}>
            <DialogContent
                className="w-11/12"
                style={{
                    maxWidth: (modal?.width || "1200") + "px"
                }}>
                <DialogTitle>{modal.title}</DialogTitle>
                <DialogDescription className="mb-5">{modal.description}</DialogDescription>
                <ScrollArea className="max-h-[70vh]">{modal?.html}</ScrollArea>
            </DialogContent>
        </Dialog>
    );
};
