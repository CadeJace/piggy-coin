import { useState } from "react";
import { motion } from "framer-motion";
import { PiggyBank } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ConfirmDialog from "@/components/ConfirmDialog";
import { usePiggyStore, PRODUCTS } from "@/store/usePiggyStore";
import type { Product } from "@/types";

export default function MallPage() {
  const balance = usePiggyStore((s) => s.balance);
  const purchaseProduct = usePiggyStore((s) => s.purchaseProduct);
  const [pending, setPending] = useState<Product | null>(null);

  return (
    <div className="space-y-5">
      {/* 余额顶栏 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between rounded-3xl bg-white/70 p-4 shadow-soft"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-piggy-100 text-piggy-500">
            <PiggyBank className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold text-cocoa-500">可用余额</span>
        </div>
        <div className="font-numeric text-2xl font-bold text-piggy-500">
          {balance}
          <span className="ml-1 text-xs font-medium text-cocoa-400">枚</span>
        </div>
      </motion.div>

      {/* 标题 */}
      <div className="flex items-baseline gap-2">
        <span className="text-lg">🛒</span>
        <h1 className="text-lg font-bold text-cocoa-600">小猪商城</h1>
        <span className="text-xs text-cocoa-300">攒币换奖励</span>
      </div>

      {/* 商品网格 */}
      <div className="grid grid-cols-2 gap-3">
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <ProductCard
              icon={p.icon}
              name={p.name}
              price={p.price}
              balance={balance}
              isMysteryBox={p.isMysteryBox}
              onBuy={() => setPending(p)}
            />
          </motion.div>
        ))}
      </div>

      <ConfirmDialog
        open={!!pending}
        title="确认购买？"
        desc={`将花费 ${pending?.price ?? 0} 小猪币购买「${pending?.name ?? ""}」，购买后不可退款。`}
        confirmText="确认购买"
        onConfirm={() => {
          if (pending) purchaseProduct(pending.id);
          setPending(null);
        }}
        onCancel={() => setPending(null)}
      />
    </div>
  );
}
