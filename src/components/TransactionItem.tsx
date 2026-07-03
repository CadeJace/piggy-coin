import { motion } from "framer-motion";
import type { Transaction } from "@/types";
import { formatTime } from "@/utils/date";

const TYPE_META: Record<
  Transaction["type"],
  { icon: string; bg: string; ring: string }
> = {
  reward: { icon: "🎁", bg: "bg-mint-100", ring: "text-mint-600" },
  penalty: { icon: "⚠️", bg: "bg-danger-400/15", ring: "text-danger-500" },
  mall: { icon: "🛒", bg: "bg-sky-200", ring: "text-sky-400" },
};

export default function TransactionItem({ tx }: { tx: Transaction }) {
  const meta = TYPE_META[tx.type];
  const isIncome = tx.amount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 rounded-2xl bg-white/70 px-3.5 py-3"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base ${meta.bg}`}
      >
        {meta.icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-cocoa-600">
          {tx.description}
        </div>
        <div className="text-xs text-cocoa-300">{formatTime(tx.timestamp)}</div>
      </div>
      <span
        className={`font-numeric shrink-0 text-base font-bold ${
          isIncome ? "text-mint-600" : "text-danger-500"
        }`}
      >
        {isIncome ? "+" : ""}
        {tx.amount}
      </span>
    </motion.div>
  );
}
