import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { usePiggyStore, REWARD_TASKS, PRODUCTS } from "@/store/usePiggyStore";
import {
  todayStr,
  getWeekRange,
  getMonthRange,
  inRange,
  formatDate,
} from "@/utils/date";
import type { Transaction } from "@/types";

export default function StatsPage() {
  const transactions = usePiggyStore((s) => s.transactions);
  const balance = usePiggyStore((s) => s.balance);

  const stats = useMemo(() => {
    const today = todayStr();
    const week = getWeekRange();
    const month = getMonthRange();

    const sum = (list: Transaction[]) => list.reduce((s, t) => s + t.amount, 0);

    const todayTx = transactions.filter((t) => t.date === today);
    const weekTx = transactions.filter((t) => inRange(t.date, week));
    const monthTx = transactions.filter((t) => inRange(t.date, month));

    // 7 天趋势
    const trend: { date: string; net: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const ds = formatDate(d);
      const net = sum(transactions.filter((t) => t.date === ds));
      trend.push({ date: ds, net });
    }

    // 任务完成率（本周每项奖励完成天数，基于流水反推）
    const rewardWeekCount: Record<string, number> = {};
    REWARD_TASKS.forEach((t) => {
      rewardWeekCount[t.id] = weekTx.filter(
        (tx) => tx.type === "reward" && tx.sourceId === t.id
      ).length;
    });

    // 商城本月消费
    const mallMonth = monthTx.filter((t) => t.type === "mall");
    const mallMonthTotal = Math.abs(sum(mallMonth));
    const productCount: Record<string, number> = {};
    PRODUCTS.forEach((p) => {
      productCount[p.id] = mallMonth.filter((t) => t.sourceId === p.id).length;
    });

    // 今日任务完成率
    const todayDone = REWARD_TASKS.filter(
      (t) => todayTx.some((tx) => tx.sourceId === t.id)
    ).length;

    return {
      todayIncome: sum(todayTx.filter((t) => t.amount > 0)),
      todayExpense: sum(todayTx.filter((t) => t.amount < 0)),
      weekNet: sum(weekTx),
      monthNet: sum(monthTx),
      trend,
      rewardWeekCount,
      todayDone,
      todayTotal: REWARD_TASKS.length,
      mallMonthTotal,
      productCount,
    };
  }, [transactions]);

  const todayRate = Math.round((stats.todayDone / stats.todayTotal) * 100);

  return (
    <div className="space-y-5">
      <div className="flex items-baseline gap-2">
        <span className="text-lg">📊</span>
        <h1 className="text-lg font-bold text-cocoa-600">数据统计</h1>
      </div>

      {/* 当日汇总 */}
      <div className="grid grid-cols-3 gap-2.5">
        <StatCard label="今日收入" value={stats.todayIncome} tone="income" />
        <StatCard label="今日支出" value={stats.todayExpense} tone="expense" />
        <StatCard label="今日净额" value={stats.todayIncome + stats.todayExpense} tone="net" />
      </div>

      {/* 周月结余 */}
      <div className="grid grid-cols-2 gap-3">
        <BigStat
          label="本周结余"
          value={stats.weekNet}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <BigStat
          label="本月结余"
          value={stats.monthNet}
          icon={<TrendingDown className="h-4 w-4" />}
        />
      </div>

      {/* 今日任务完成率 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-white/70 p-5 shadow-soft"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-cocoa-600">今日任务完成率</div>
            <div className="font-numeric mt-1 text-3xl font-bold text-piggy-500">{todayRate}%</div>
            <div className="text-xs text-cocoa-400">
              {stats.todayDone}/{stats.todayTotal} 项奖励已打卡
            </div>
          </div>
          <RingProgress percent={todayRate} />
        </div>
      </motion.div>

      {/* 本周任务完成天数 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-3xl bg-white/70 p-5 shadow-soft"
      >
        <div className="mb-3 text-sm font-bold text-cocoa-600">本周奖励完成天数</div>
        <div className="space-y-2">
          {REWARD_TASKS.map((t) => {
            const n = stats.rewardWeekCount[t.id] ?? 0;
            return (
              <div key={t.id} className="flex items-center gap-2">
                <span className="w-6 text-center">{t.icon}</span>
                <span className="w-28 truncate text-xs text-cocoa-500">{t.name}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-piggy-50">
                  <div
                    className="h-full rounded-full bg-mint-400"
                    style={{ width: `${(n / 7) * 100}%` }}
                  />
                </div>
                <span className="font-numeric w-8 text-right text-xs font-semibold text-cocoa-500">
                  {n}/7
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* 7 天趋势 */}
      <TrendChart trend={stats.trend} />

      {/* 商城消费 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl bg-white/70 p-5 shadow-soft"
      >
        <div className="mb-1 flex items-center justify-between">
          <span className="text-sm font-bold text-cocoa-600">本月商城消费</span>
          <span className="font-numeric text-sm font-bold text-piggy-500">
            {stats.mallMonthTotal}
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          {PRODUCTS.map((p) => {
            const n = stats.productCount[p.id] ?? 0;
            const max = Math.max(1, ...Object.values(stats.productCount));
            return (
              <div key={p.id} className="flex items-center gap-2">
                <span className="w-6 text-center">{p.icon}</span>
                <span className="w-16 truncate text-xs text-cocoa-500">{p.name}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-piggy-50">
                  <div
                    className="h-full rounded-full bg-sky-300"
                    style={{ width: `${(n / max) * 100}%` }}
                  />
                </div>
                <span className="font-numeric w-6 text-right text-xs text-cocoa-400">{n}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* 累计余额 */}
      <div className="rounded-3xl bg-gradient-to-br from-mint-200 to-mint-400 p-5 text-center shadow-soft">
        <div className="text-xs font-semibold text-mint-600">累计小猪币余额</div>
        <div className="font-numeric mt-1 text-4xl font-bold text-white">{balance}</div>
      </div>
    </div>
  );
}

function StatCard({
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
    <div className="rounded-2xl bg-white/70 p-3.5 text-center shadow-soft">
      <div className="text-xs text-cocoa-400">{label}</div>
      <div className={`font-numeric mt-1 text-xl font-bold ${color}`}>
        {value > 0 ? "+" : ""}
        {value}
      </div>
    </div>
  );
}

function BigStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  const pos = value >= 0;
  return (
    <div className="rounded-3xl bg-white/70 p-4 shadow-soft">
      <div className="flex items-center gap-1.5 text-xs text-cocoa-400">
        <span className={pos ? "text-mint-600" : "text-danger-500"}>{icon}</span>
        {label}
      </div>
      <div
        className={`font-numeric mt-1.5 text-2xl font-bold ${
          pos ? "text-mint-600" : "text-danger-500"
        }`}
      >
        {pos ? "+" : ""}
        {value}
      </div>
    </div>
  );
}

function RingProgress({ percent }: { percent: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <div className="relative h-20 w-20">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r={r} fill="none" stroke="#FFE4E8" strokeWidth="7" />
        <circle
          cx="35"
          cy="35"
          r={r}
          fill="none"
          stroke="#FF9AA2"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-piggy-500">
        {percent}%
      </span>
    </div>
  );
}

function TrendChart({ trend }: { trend: { date: string; net: number }[] }) {
  const max = Math.max(1, ...trend.map((t) => Math.abs(t.net)));
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 }}
      className="rounded-3xl bg-white/70 p-5 shadow-soft"
    >
      <div className="mb-3 text-sm font-bold text-cocoa-600">近 7 天净收支</div>
      <div className="flex h-32 items-end justify-between gap-1.5">
        {trend.map((t) => {
          const h = Math.max(4, (Math.abs(t.net) / max) * 100);
          const pos = t.net >= 0;
          return (
            <div key={t.date} className="flex flex-1 flex-col items-center gap-1">
              <span className="font-numeric text-[10px] font-semibold text-cocoa-400">
                {t.net > 0 ? "+" : ""}
                {t.net}
              </span>
              <div
                className={`w-full rounded-t-md ${pos ? "bg-mint-400" : "bg-danger-400"}`}
                style={{ height: `${h}px` }}
              />
              <span className="text-[10px] text-cocoa-300">
                {t.date.slice(5)}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
