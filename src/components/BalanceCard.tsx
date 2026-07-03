import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { PiggyBank } from "lucide-react";
import { usePiggyStore } from "@/store/usePiggyStore";
import { todayStr } from "@/utils/date";

// 余额展示卡：数字滚动 + 今日净收支
export default function BalanceCard() {
  const balance = usePiggyStore((s) => s.balance);
  const transactions = usePiggyStore((s) => s.transactions);

  // 今日净收支
  const todayNet = transactions
    .filter((t) => t.date === todayStr())
    .reduce((sum, t) => sum + t.amount, 0);

  const isNeg = balance < 0;
  const netPos = todayNet >= 0;

  // 数字滚动动画
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(count, balance, {
      duration: 0.6,
      ease: "easeOut",
    });
    const unsub = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = String(v);
    });
    return () => {
      controls.stop();
      unsub();
    };
  }, [balance, count, rounded]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-piggy-300 via-piggy-400 to-piggy-500 p-6 shadow-soft-lg"
    >
      {/* 装饰圆 */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/10" />

      <div className="relative flex items-center gap-2 text-white/90">
        <PiggyBank className="h-5 w-5" />
        <span className="text-sm font-semibold tracking-wide">小猪币余额</span>
      </div>

      <div className="relative mt-3 flex items-end gap-2">
        <span
          ref={ref}
          className={`font-numeric text-6xl font-bold leading-none ${
            isNeg ? "text-white" : "text-white"
          }`}
        >
          0
        </span>
        <span className="mb-1 text-sm font-medium text-white/80">枚</span>
      </div>

      <div className="relative mt-4 flex items-center gap-2">
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold text-white">
          今日净收支
        </span>
        <span
          className={`font-numeric text-sm font-bold ${
            netPos ? "text-mint-200" : "text-white"
          }`}
        >
          {netPos ? "+" : ""}
          {todayNet}
        </span>
      </div>
    </motion.div>
  );
}
