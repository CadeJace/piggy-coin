import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  desc: string;
  confirmText?: string;
  cancelText?: string;
  tone?: "danger" | "normal";
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  desc,
  confirmText = "确认",
  cancelText = "取消",
  tone = "normal",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-cocoa-600/30 backdrop-blur-sm"
            onClick={onCancel}
          />
          <motion.div
            initial={{ scale: 0.85, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="relative z-10 w-full max-w-sm rounded-3xl bg-white p-6 shadow-soft-lg"
          >
            <div className="flex items-start gap-3">
              {tone === "danger" && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-danger-400/15">
                  <AlertTriangle className="h-5 w-5 text-danger-500" />
                </div>
              )}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-cocoa-600">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cocoa-400">{desc}</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 rounded-2xl bg-piggy-50 px-4 py-3 text-sm font-semibold text-cocoa-500 transition hover:bg-piggy-100"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-soft transition active:scale-95 ${
                  tone === "danger"
                    ? "bg-danger-500 hover:bg-danger-400"
                    : "bg-piggy-400 hover:bg-piggy-500"
                }`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
