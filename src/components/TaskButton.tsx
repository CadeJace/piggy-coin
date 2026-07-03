import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";

interface TaskButtonProps {
  icon: string;
  name: string;
  amount: number;          // 正=奖励，负=惩罚
  done: boolean;           // 当日是否已打卡
  kind: "reward" | "penalty";
  onClick: () => void;
}

// 奖励/惩罚通用任务按钮
export default function TaskButton({
  icon,
  name,
  amount,
  done,
  kind,
  onClick,
}: TaskButtonProps) {
  const [floatKey, setFloatKey] = useState(0);
  const isReward = kind === "reward";

  const handleClick = () => {
    if (done) return;
    onClick();
    setFloatKey((k) => k + 1); // 触发飘字动画
  };

  return (
    <motion.button
      whileTap={done ? undefined : { scale: 0.94 }}
      onClick={handleClick}
      disabled={done}
      aria-label={`${name} ${amount > 0 ? "+" : ""}${amount}`}
      className={`relative flex items-center gap-3 overflow-hidden rounded-3xl p-4 text-left shadow-soft transition select-none ${
        done
          ? isReward
            ? "bg-mint-100 text-cocoa-400"
            : "bg-cocoa-300/30 text-cocoa-300"
          : isReward
          ? "bg-cream-200 hover:bg-cream-300 active:shadow-press text-cocoa-600"
          : "bg-piggy-100 hover:bg-piggy-200 active:shadow-press text-cocoa-600"
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/60 text-2xl">
        {done ? <Check className="h-5 w-5 text-mint-600" /> : icon}
      </span>

      <div className="min-w-0 flex-1">
        <div className={`truncate text-sm font-bold ${done ? "line-through opacity-60" : ""}`}>
          {name}
        </div>
        <div
          className={`font-numeric mt-0.5 text-xs font-semibold ${
            done ? "text-cocoa-300" : isReward ? "text-mint-600" : "text-danger-500"
          }`}
        >
          {done ? "已完成" : `${amount > 0 ? "+" : ""}${amount} 小猪币`}
        </div>
      </div>

      {/* 飘字动画 */}
      {floatKey > 0 && !done && (
        <span
          key={floatKey}
          className={`font-numeric pointer-events-none absolute right-4 top-3 animate-float-up text-base font-bold ${
            isReward ? "text-mint-600" : "text-danger-500"
          }`}
        >
          {amount > 0 ? "+" : ""}
          {amount}
        </span>
      )}
    </motion.button>
  );
}
