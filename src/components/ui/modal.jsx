import { Fragment } from "react";
import { motion } from "framer-motion";
import { useModal } from "@/store/modal";
import { useHideOverflow } from "@/hooks/useHideOverflow";
import { useOutsideClick } from "@/hooks/useClickOutside";
import { DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "./button";

export const Modal = () => {
    const close = useModal((state) => state.close);
    const content = useModal((state) => state.content);
    const modalRef = useOutsideClick(close);
    useHideOverflow(content, content?.state);

    let animation = "slide-up";
    let animationProps = {};

    switch (content.animation) {
        case "slide-up":
            animationProps = {
                initial: { opacity: 0, y: 300 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: 300 },
                transition: { duration: 0.3 }
            };
            break;
        case "slide-down":
            animationProps = {
                initial: { opacity: 0, y: -300 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -300 },
                transition: { duration: 0.3 }
            };
            break;
        default:
            animationProps = {
                initial: { opacity: 0, y: -300 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -300 },
                transition: { duration: 0.3 }
            };
            break;
    }

    return (
        <Fragment>
            <div
                className={`
                        w-screen h-[100dvh] md:h-screen
                        fixed top-0 left-0 z-[50]
                        bg-black/30 overflow-y-auto
                        flex items-start justify-center
                        ${content.position == "center"
                                ? "md:items-center"
                                : content.position == "bottom"
                                ? "items-end"
                                : "md:items-start"}
                `}>
                <div
                    className={`h-fit w-full ${content.width ? "my-[24px] px-[24px]" : ""}`}
                    style={{
                        maxWidth: content.width ? content.width + "px" : "auto",
                        zIndex: 33
                    }}>
                    <motion.div
                        {...animationProps}
                        ref={modalRef}
                        key="modal-content"
                        id="modal-content"
                        className="w-full">
                        <div className="bg-white p-6 rounded-lg">
                            <Button
                                size="sm"
                                variant="secondary"
                                className="float-end mb-6"
                                onClick={close}
                            >   
                                Close
                            </Button>
                            <h1 className="text-lg font-bold">{content.title}</h1>
                            <h6 className="text-sm text-muted-foreground mb-6">{content.description}</h6>
                            {content.html}
                        </div>
                    </motion.div>
                </div>
            </div>
        </Fragment>
    );
};
