import { useState } from "react";
import { motion } from "framer-motion";
import BalanceCard from "@/components/BalanceCard";
import TaskButton from "@/components/TaskButton";
import ConfirmDialog from "@/components/ConfirmDialog";
import { usePiggyStore, REWARD_TASKS, PENALTY_RULES } from "@/store/usePiggyStore";
import { todayStr } from "@/utils/date";
import type { PenaltyRule } from "@/types";

export default function TodayPage() {
  const daily = usePiggyStore((s) => s.daily);
  const transactions = usePiggyStore((s) => s.transactions);
  const completeReward = usePiggyStore((s) => s.completeReward);
  const markPenalty = usePiggyStore((s) => s.markPenalty);

  const [pendingPenalty, setPendingPenalty] = useState<PenaltyRule | null>(null);

  const today = todayStr();
  const todayTx = transactions.filter((t) => t.date === today);
  const income = todayTx.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expense = todayTx.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
  const totalTasks = REWARD_TASKS.length + PENALTY_RULES.length;
  const doneCount =
    REWARD_TASKS.filter((t) => daily.rewardDone[t.id]).length +
    PENALTY_RULES.filter((t) => daily.penaltyDone[t.id]).length;
  const progress = Math.round((doneCount / totalTasks) * 100);

  return (
    <div className="space-y-6">
      <BalanceCard />

      {/* 今日概览 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-3xl bg-white/70 p-4 shadow-soft"
      >
        <div className="grid grid-cols-3 gap-2 text-center">
          <Overview label="今日收入" value={income} tone="income" />
          <Overview label="今日支出" value={expense} tone="expense" />
          <Overview label="净收支" value={income + expense} tone="net" />
        </div>
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs text-cocoa-400">
            <span>今日打卡进度</span>
            <span className="font-semibold text-cocoa-500">
              {doneCount}/{totalTasks}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-piggy-50">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-piggy-300 to-piggy-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>

      {/* 奖励任务 */}
      <Section title="今日奖励" subtitle="完成即可获得小猪币" emoji="✨">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {REWARD_TASKS.map((task) => (
            <TaskButton
              key={task.id}
              icon={task.icon}
              name={task.name}
              amount={task.amount}
              done={!!daily.rewardDone[task.id]}
              kind="reward"
              onClick={() => completeReward(task.id)}
            />
          ))}
        </div>
      </Section>

      {/* 惩罚规则 */}
      <Section title="今日惩罚" subtitle="未完成则扣除小猪币" emoji="⚠️">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {PENALTY_RULES.map((rule) => (
            <TaskButton
              key={rule.id}
              icon={rule.icon}
              name={rule.name}
              amount={rule.amount}
              done={!!daily.penaltyDone[rule.id]}
              kind="penalty"
              onClick={() => setPendingPenalty(rule)}
            />
          ))}
        </div>
      </Section>

      <ConfirmDialog
        open={!!pendingPenalty}
        title="确认标记未完成？"
        desc={`将扣除 ${pendingPenalty ? -pendingPenalty.amount : 20} 小猪币，记录这次失利，明天继续加油。`}
        confirmText="确认扣除"
        tone="danger"
        onConfirm={() => {
          if (pendingPenalty) markPenalty(pendingPenalty.id);
          setPendingPenalty(null);
        }}
        onCancel={() => setPendingPenalty(null)}
      />
    </div>
  );
}

function Section({
  title,
  subtitle,
  emoji,
  children,
}: {
  title: string;
  subtitle: string;
  emoji: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="mb-3 flex items-baseline gap-2">
        <span className="text-lg">{emoji}</span>
        <h2 className="text-base font-bold text-cocoa-600">{title}</h2>
        <span className="text-xs text-cocoa-300">{subtitle}</span>
      </div>
      {children}
    </motion.section>
  );
}

function Overview({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "income" | "expense" | "net";
}) {
  const color =
    tone === "income"
      ? "text-mint-600"
      : tone === "expense"
      ? "text-danger-500"
      : value >= 0
      ? "text-mint-600"
      : "text-danger-500";
  return (
    <div>
      <div className="text-xs text-cocoa-400">{label}</div>
      <div className={`font-numeric mt-0.5 text-lg font-bold ${color}`}>
        {value > 0 ? "+" : ""}
        {value}
      </div>
    </div>
  );
}
