import { useModal } from "@/store/modal";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { ScrollArea } from "@radix-ui/react-scroll-area";

export const Modal = () => {
    const modal = useModal((state) => state.content);
    const close = useModal((state) => state.close);
    return (
        <Dialog open={modal?.state} onOpenChange={close}>
            <DialogContent className="w-11/12 max-w-lg">
                <DialogTitle>{modal.title}</DialogTitle>
                <DialogDescription className="mb-5">{modal.description}</DialogDescription>
                <ScrollArea className="max-h-[70vh]">{modal?.html}</ScrollArea>
            </DialogContent>
        </Dialog>
    );
};
