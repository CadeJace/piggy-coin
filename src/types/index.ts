// 小猪币考研自律工具 - 类型定义

// 流水记录类型
export type TransactionType = "reward" | "penalty" | "mall";

// 流水记录
export interface Transaction {
  id: string;
  type: TransactionType;            // 收入奖励 / 支出惩罚 / 支出商城
  amount: number;                    // 正=收入，负=支出
  sourceId: string;                  // R1..R7 / P1..P5 / M1..M6
  description: string;               // "每天8:30起床" / "购买饮品"
  timestamp: number;                 // 毫秒时间戳
  date: string;                      // "YYYY-MM-DD" 用于分组
}

// 当日打卡状态
export interface DailyState {
  date: string;                      // "YYYY-MM-DD"
  rewardDone: Record<string, boolean>;   // { R1: true, R2: false, ... }
  penaltyDone: Record<string, boolean>;  // { P1: false, ... }
}

// 奖励任务配置
export interface RewardTask {
  id: string;          // "R1"
  name: string;        // "每天8:30起床"
  amount: number;      // 20
  icon: string;        // emoji
}

// 惩罚规则配置
export interface PenaltyRule {
  id: string;          // "P1"
  name: string;        // "每天没有完成学习计划"
  amount: number;      // -20
  icon: string;        // emoji
}

// 商城商品配置
export interface Product {
  id: string;          // "M1"
  name: string;        // "饮品"
  price: number;       // 250
  icon: string;        // emoji
  isMysteryBox?: boolean;
}

// 导出/导入数据结构
export interface BackupData {
  balance: number;
  transactions: Transaction[];
  dailyState: DailyState | null;
  exportedAt: string;
}
