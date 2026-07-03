import { AnimatePresence, motion } from "framer-motion";
import { usePiggyStore } from "@/store/usePiggyStore";

// 轻量 toast 提示，挂载在全局
export default function Toast() {
  const toasts = usePiggyStore((s) => s.toasts);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
            className={`pointer-events-auto flex items-center gap-2 rounded-2xl px-4 py-2.5 shadow-soft-lg backdrop-blur ${
              t.tone === "success"
                ? "bg-mint-100/95 text-mint-600"
                : t.tone === "error"
                ? "bg-danger-400/15 text-danger-500"
                : "bg-cream-50/95 text-cocoa-600"
            }`}
          >
            <span className="text-lg leading-none">{t.emoji}</span>
            <span className="text-sm font-semibold">{t.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
