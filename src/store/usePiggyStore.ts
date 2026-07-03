// 小猪币核心状态管理（zustand）
import { create } from "zustand";
import type { Transaction, DailyState, TransactionType } from "@/types";
import {
  readBalance,
  writeBalance,
  readTransactions,
  writeTransactions,
  readDailyState,
  writeDailyState,
  exportAllData,
  importAllData,
  resetAll,
} from "@/services/storage";
import {
  REWARD_TASKS,
  PENALTY_RULES,
  PRODUCTS,
  MYSTERY_BOX_TIPS,
  findReward,
  findPenalty,
  findProduct,
} from "@/services/rules";
import { genId } from "@/utils/id";
import { todayStr, formatDate } from "@/utils/date";

// toast 消息
export interface ToastMsg {
  id: string;
  text: string;
  emoji: string;
  tone: "success" | "warn" | "error";
}

interface PiggyState {
  balance: number;
  transactions: Transaction[];
  daily: DailyState;
  toasts: ToastMsg[];
  mysteryTip: string | null; // 盲盒弹出的文案，null 则不显示

  // 初始化
  init: () => void;
  // 每日重置检查
  checkDailyReset: () => void;

  // 打卡奖励
  completeReward: (taskId: string) => boolean;
  // 标记惩罚
  markPenalty: (ruleId: string) => boolean;
  // 商城购买
  purchaseProduct: (productId: string) => boolean;

  // toast
  pushToast: (text: string, emoji: string, tone?: ToastMsg["tone"]) => void;
  dismissToast: (id: string) => void;
  // 盲盒
  closeMystery: () => void;

  // 数据管理
  exportData: () => string;
  importData: (json: string) => boolean;
  resetAllData: () => void;
}

function emptyDaily(): DailyState {
  return { date: todayStr(), rewardDone: {}, penaltyDone: {} };
}

function makeTransaction(
  type: TransactionType,
  amount: number,
  sourceId: string,
  description: string
): Transaction {
  const now = Date.now();
  return {
    id: genId(),
    type,
    amount,
    sourceId,
    description,
    timestamp: now,
    date: formatDate(now),
  };
}

export const usePiggyStore = create<PiggyState>((set, get) => ({
  balance: 0,
  transactions: [],
  daily: emptyDaily(),
  toasts: [],
  mysteryTip: null,

  init: () => {
    const balance = readBalance();
    const transactions = readTransactions();
    let daily = readDailyState();
    if (!daily) daily = emptyDaily();
    set({ balance, transactions, daily });
    get().checkDailyReset();
  },

  checkDailyReset: () => {
    const today = todayStr();
    const daily = get().daily;
    if (daily.date !== today) {
      const next = emptyDaily();
      writeDailyState(next);
      set({ daily: next });
    }
  },

  completeReward: (taskId) => {
    const { daily, balance, transactions } = get();
    if (daily.date !== todayStr()) {
      get().checkDailyReset();
    }
    const cur = get().daily;
    if (cur.rewardDone[taskId]) {
      get().pushToast("今天已经打卡过了～", "✨", "warn");
      return false;
    }
    const task = findReward(taskId);
    if (!task) return false;

    const tx = makeTransaction("reward", task.amount, task.id, task.name);
    const nextBalance = balance + task.amount;
    const nextDaily: DailyState = {
      ...cur,
      rewardDone: { ...cur.rewardDone, [taskId]: true },
    };

    writeBalance(nextBalance);
    writeTransactions([tx, ...transactions]);
    writeDailyState(nextDaily);

    set({
      balance: nextBalance,
      transactions: [tx, ...transactions],
      daily: nextDaily,
    });
    get().pushToast(`+${task.amount} 小猪币入账！`, task.icon, "success");
    return true;
  },

  markPenalty: (ruleId) => {
    const { daily, balance, transactions } = get();
    if (daily.date !== todayStr()) {
      get().checkDailyReset();
    }
    const cur = get().daily;
    if (cur.penaltyDone[ruleId]) {
      get().pushToast("今天已经记录过了～", "✨", "warn");
      return false;
    }
    const rule = findPenalty(ruleId);
    if (!rule) return false;

    const tx = makeTransaction("penalty", rule.amount, rule.id, rule.name);
    const nextBalance = balance + rule.amount; // amount 为负
    const nextDaily: DailyState = {
      ...cur,
      penaltyDone: { ...cur.penaltyDone, [ruleId]: true },
    };

    writeBalance(nextBalance);
    writeTransactions([tx, ...transactions]);
    writeDailyState(nextDaily);

    set({
      balance: nextBalance,
      transactions: [tx, ...transactions],
      daily: nextDaily,
    });
    get().pushToast(`${rule.amount} 小猪币，明天加油！`, "💪", "warn");
    return true;
  },

  purchaseProduct: (productId) => {
    const { balance, transactions } = get();
    const product = findProduct(productId);
    if (!product) return false;
    if (balance < product.price) {
      get().pushToast(`还差 ${product.price - balance} 币，继续加油！`, "🔒", "error");
      return false;
    }

    const tx = makeTransaction(
      "mall",
      -product.price,
      product.id,
      `购买「${product.name}」`
    );
    const nextBalance = balance - product.price;

    writeBalance(nextBalance);
    writeTransactions([tx, ...transactions]);

    set({ balance: nextBalance, transactions: [tx, ...transactions] });

    if (product.isMysteryBox) {
      const tip = MYSTERY_BOX_TIPS[Math.floor(Math.random() * MYSTERY_BOX_TIPS.length)];
      set({ mysteryTip: tip });
    } else {
      get().pushToast(`购买成功！享受你的${product.name}吧～`, product.icon, "success");
    }
    return true;
  },

  pushToast: (text, emoji, tone = "success") => {
    const id = genId();
    set((s) => ({ toasts: [...s.toasts, { id, text, emoji, tone }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 2400);
  },

  dismissToast: (id) => {
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
  },

  closeMystery: () => set({ mysteryTip: null }),

  exportData: () => exportAllData(),

  importData: (json) => {
    const ok = importAllData(json);
    if (ok) {
      get().init();
      get().pushToast("数据导入成功！", "✅", "success");
    } else {
      get().pushToast("导入失败，文件格式不对", "❌", "error");
    }
    return ok;
  },

  resetAllData: () => {
    resetAll();
    set({ balance: 0, transactions: [], daily: emptyDaily() });
    get().pushToast("已重置为初始状态", "🐷", "success");
  },
}));

// 暴露常量给 UI 直接使用
export { REWARD_TASKS, PENALTY_RULES, PRODUCTS };
