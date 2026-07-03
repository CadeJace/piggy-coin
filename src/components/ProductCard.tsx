import { motion } from "framer-motion";
import { Lock } from "lucide-react";

interface ProductCardProps {
  icon: string;
  name: string;
  price: number;
  balance: number;
  isMysteryBox?: boolean;
  onBuy: () => void;
}

export default function ProductCard({
  icon,
  name,
  price,
  balance,
  isMysteryBox,
  onBuy,
}: ProductCardProps) {
  const affordable = balance >= price;
  const diff = price - balance;

  return (
    <motion.div
      whileHover={affordable ? { y: -4 } : undefined}
      className={`flex flex-col rounded-3xl p-5 shadow-soft transition ${
        affordable
          ? "bg-white"
          : "bg-white/60"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${
            isMysteryBox ? "bg-gradient-to-br from-piggy-200 to-piggy-300" : "bg-cream-200"
          }`}
        >
          {icon}
        </span>
        {isMysteryBox && (
          <span className="rounded-full bg-piggy-400 px-2 py-0.5 text-[10px] font-bold text-white">
            盲盒
          </span>
        )}
      </div>

      <div className="mt-3">
        <div className={`text-base font-bold ${affordable ? "text-cocoa-600" : "text-cocoa-400"}`}>
          {name}
        </div>
        <div className="font-numeric mt-1 text-lg font-bold text-piggy-500">
          {price}
          <span className="ml-1 text-xs font-medium text-cocoa-400">小猪币</span>
        </div>
      </div>

      <button
        onClick={onBuy}
        disabled={!affordable}
        className={`mt-4 flex items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-bold transition active:scale-95 ${
          affordable
            ? "bg-piggy-400 text-white shadow-soft hover:bg-piggy-500"
            : "bg-piggy-50 text-cocoa-300"
        }`}
      >
        {affordable ? (
          "购买"
        ) : (
          <>
            <Lock className="h-3.5 w-3.5" />
            差 {diff}
          </>
        )}
      </button>
    </motion.div>
  );
}
