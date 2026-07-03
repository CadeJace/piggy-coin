import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePiggyStore } from "@/store/usePiggyStore";

type Phase = "idle" | "shaking" | "revealed";

// 惊喜盲盒开启动画
export default function MysteryBoxModal() {
  const tip = usePiggyStore((s) => s.mysteryTip);
  const close = usePiggyStore((s) => s.closeMystery);
  const [phase, setPhase] = useState<Phase>("idle");

  // tip 变化时重置为 idle
  useEffect(() => {
    if (tip) setPhase("idle");
  }, [tip]);

  const handleOpen = () => {
    setPhase("shaking");
    setTimeout(() => setPhase("revealed"), 900);
  };

  return (
    <AnimatePresence>
      {tip && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-cocoa-600/40 backdrop-blur-md" />

          <motion.div
            initial={{ scale: 0.8, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-4xl bg-gradient-to-br from-piggy-200 via-piggy-300 to-piggy-400 p-8 text-center shadow-soft-lg"
          >
            <button
              onClick={close}
              aria-label="关闭"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/30 text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {phase === "idle" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/30 text-6xl">
                  🎁
                </div>
                <h3 className="font-display text-2xl font-bold text-white">惊喜盲盒</h3>
                <p className="mt-1 text-sm text-white/80">点击拆开你的小确幸</p>
                <button
                  onClick={handleOpen}
                  className="mt-5 w-full rounded-2xl bg-white px-6 py-3 text-sm font-bold text-piggy-500 shadow-soft active:scale-95"
                >
                  拆开盲盒
                </button>
              </motion.div>
            )}

            {phase === "shaking" && (
              <motion.div
                animate={{ rotate: [-8, 8, -8, 8, -5, 5, 0], scale: [1, 1.1, 1, 1.15, 1, 1.2] }}
                transition={{ duration: 0.9 }}
                className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-white/40 text-7xl"
              >
                🎁
              </motion.div>
            )}

            {phase === "revealed" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="mx-auto mb-3 text-6xl"
                >
                  🌸
                </motion.div>
                <div className="text-xs font-semibold text-white/80">你的小确幸</div>
                <p className="mt-2 text-lg font-bold leading-relaxed text-white">{tip}</p>
                <button
                  onClick={close}
                  className="mt-5 w-full rounded-2xl bg-white px-6 py-3 text-sm font-bold text-piggy-500 shadow-soft active:scale-95"
                >
                  收下啦～
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
