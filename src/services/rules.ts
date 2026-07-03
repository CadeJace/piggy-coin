// 小猪币奖惩规则与商品配置 - 1:1 对齐 Excel
import type { RewardTask, PenaltyRule, Product } from "@/types";

export const REWARD_TASKS: RewardTask[] = [
  { id: "R1", name: "8:30 起床", amount: 20, icon: "⏰" },
  { id: "R2", name: "背 200 个单词", amount: 20, icon: "📖" },
  { id: "R3", name: "学习 5 小时", amount: 10, icon: "📚" },
  { id: "R4", name: "学习 10 小时", amount: 10, icon: "🔥" },
  { id: "R5", name: "完成今日计划", amount: 20, icon: "✅" },
  { id: "R6", name: "11:30 前睡觉", amount: 10, icon: "🌙" },
  { id: "R7", name: "喝满两升水", amount: 10, icon: "💧" },
];

export const PENALTY_RULES: PenaltyRule[] = [
  { id: "P1", name: "未完成学习计划", amount: -20, icon: "⚠️" },
  { id: "P2", name: "起床晚于 9 点", amount: -20, icon: "😴" },
  { id: "P3", name: "学习不满 5 小时", amount: -20, icon: "📉" },
  { id: "P4", name: "喝水未完成", amount: -20, icon: "🚱" },
  { id: "P5", name: "11:30 后睡觉", amount: -20, icon: "🕐" },
];

export const PRODUCTS: Product[] = [
  { id: "M1", name: "饮品", price: 250, icon: "🥤" },
  { id: "M2", name: "零食", price: 250, icon: "🍪" },
  { id: "M3", name: "小餐", price: 500, icon: "🍱" },
  { id: "M4", name: "大餐", price: 1000, icon: "🍖" },
  { id: "M5", name: "休息一天", price: 500, icon: "🎮" },
  { id: "M6", name: "惊喜盲盒", price: 300, icon: "🎁", isMysteryBox: true },
];

// 盲盒随机小确幸清单
export const MYSTERY_BOX_TIPS: string[] = [
  "看一集你最喜欢的番吧～",
  "去公园散步 30 分钟，呼吸新鲜空气",
  "给自己买一束花",
  "听一张喜欢的专辑，完整听完",
  "泡个热水澡放松一下",
  "给好朋友打个电话聊聊天",
  "吃一块巧克力，慢慢品尝",
  "翻一本与考研无关的书 20 分钟",
  "去阳台或窗边发呆 10 分钟",
  "做一组拉伸运动放松身体",
];

export const STORAGE_KEYS = {
  BALANCE: "piggycoin:balance",
  TRANSACTIONS: "piggycoin:transactions",
  DAILY_STATE: "piggycoin:dailyState",
} as const;

// 根据编号查找配置
export function findReward(id: string): RewardTask | undefined {
  return REWARD_TASKS.find((t) => t.id === id);
}
export function findPenalty(id: string): PenaltyRule | undefined {
  return PENALTY_RULES.find((t) => t.id === id);
}
export function findProduct(id: string): Product | undefined {
  return PRODUCTS.find((t) => t.id === id);
}
