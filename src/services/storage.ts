// LocalStorage 封装
import { STORAGE_KEYS } from "./rules";
import type { Transaction, DailyState, BackupData } from "@/types";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("LocalStorage 写入失败", e);
  }
}

// 余额
export function readBalance(): number {
  return read<number>(STORAGE_KEYS.BALANCE, 0);
}
export function writeBalance(balance: number): void {
  write(STORAGE_KEYS.BALANCE, balance);
}

// 流水
export function readTransactions(): Transaction[] {
  return read<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
}
export function writeTransactions(list: Transaction[]): void {
  write(STORAGE_KEYS.TRANSACTIONS, list);
}

// 当日状态
export function readDailyState(): DailyState | null {
  return read<DailyState | null>(STORAGE_KEYS.DAILY_STATE, null);
}
export function writeDailyState(state: DailyState): void {
  write(STORAGE_KEYS.DAILY_STATE, state);
}

// 导出全部
export function exportAllData(): string {
  const data: BackupData = {
    balance: readBalance(),
    transactions: readTransactions(),
    dailyState: readDailyState(),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
}

// 导入全部（覆盖），返回是否成功
export function importAllData(json: string): boolean {
  try {
    const data = JSON.parse(json) as BackupData;
    if (typeof data.balance !== "number") return false;
    if (!Array.isArray(data.transactions)) return false;
    writeBalance(data.balance);
    writeTransactions(data.transactions);
    if (data.dailyState) writeDailyState(data.dailyState);
    return true;
  } catch {
    return false;
  }
}

// 清空流水并重置余额
export function resetAll(): void {
  writeBalance(0);
  writeTransactions([]);
  writeDailyState({ date: "", rewardDone: {}, penaltyDone: {} });
}
