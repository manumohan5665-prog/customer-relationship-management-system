import { useEffect, useRef, useId } from "react";
import { X } from "lucide-react";

function Modal({
    isOpen,
    onClose,
    title,
    children,
    size = "md"
}) {

    const dialogRef = useRef(null);
    const titleId = useId();

    // Modal sizes
    const sizeClasses = {
        sm: "max-w-sm",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl"
    };

    // Open and close the native dialog
    useEffect(() => {

        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        }

        if (!isOpen && dialog.open) {
            dialog.close();
        }

    }, [isOpen]);

    // Prevent background scrolling
    useEffect(() => {

        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };

    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
            className={`fixed inset-0 m-auto w-[calc(100%-2rem)] ${sizeClasses[size] || sizeClasses.md} max-h-[90dvh] p-0 rounded-2xl bg-white shadow-2xl overflow-hidden backdrop:bg-black/50`}
        >

            {/* Modal Container */}
            <div className="flex flex-col max-h-[90dvh]">

                {/* Modal Header */}
                <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-200">

                    <h2
                        id={titleId}
                        className="text-lg sm:text-xl font-semibold text-slate-900"
                    >
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Modal Body */}
                <div className="p-5 sm:p-6 overflow-y-auto min-h-0">

                    {children}

                </div>

            </div>

        </dialog>
    );
}

export default Modal;