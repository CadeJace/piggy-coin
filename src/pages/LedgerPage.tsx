import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Receipt } from "lucide-react";
import TransactionItem from "@/components/TransactionItem";
import { usePiggyStore } from "@/store/usePiggyStore";
import { friendlyDate } from "@/utils/date";
import type { Transaction } from "@/types";

type Filter = "all" | "income" | "expense";

export default function LedgerPage() {
  const transactions = usePiggyStore((s) => s.transactions);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "income") return transactions.filter((t) => t.amount > 0);
    if (filter === "expense") return transactions.filter((t) => t.amount < 0);
    return transactions;
  }, [transactions, filter]);

  // 按日期分组
  const groups = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    filtered.forEach((t) => {
      const arr = map.get(t.date) ?? [];
      arr.push(t);
      map.set(t.date, arr);
    });
    return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [filtered]);

  return (
    <div className="space-y-4">
      <div className="flex items-baseline gap-2">
        <span className="text-lg">📜</span>
        <h1 className="text-lg font-bold text-cocoa-600">收支流水</h1>
        <span className="text-xs text-cocoa-300">共 {transactions.length} 笔</span>
      </div>

      {/* 筛选 Tab */}
      <div className="flex gap-2">
        {(
          [
            { key: "all", label: "全部" },
            { key: "income", label: "收入" },
            { key: "expense", label: "支出" },
          ] as { key: Filter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex-1 rounded-2xl py-2 text-sm font-semibold transition ${
              filter === tab.key
                ? "bg-piggy-400 text-white shadow-soft"
                : "bg-white/60 text-cocoa-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 空状态 */}
      {groups.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <Receipt className="h-12 w-12 text-piggy-200" />
          <p className="mt-4 text-sm text-cocoa-400">还没有流水记录</p>
          <p className="mt-1 text-xs text-cocoa-300">去打卡赚第一笔小猪币吧～</p>
        </motion.div>
      ) : (
        <div className="space-y-5">
          {groups.map(([date, items]) => {
            const income = items.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
            const expense = items.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
            return (
              <div key={date}>
                {/* 日期分组头 */}
                <div className="sticky top-0 z-10 mb-2 flex items-center justify-between rounded-2xl bg-piggy-50/90 px-3.5 py-2 backdrop-blur">
                  <span className="text-sm font-bold text-cocoa-600">{friendlyDate(date)}</span>
                  <span className="font-numeric text-xs text-cocoa-400">
                    <span className="text-mint-600">+{income}</span>
                    {" / "}
                    <span className="text-danger-500">{expense}</span>
                  </span>
                </div>
                <div className="space-y-2">
                  {items.map((t) => (
                    <TransactionItem key={t.id} tx={t} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
