import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ShoppingBag, Receipt, BarChart3, Settings } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "打卡", icon: Home },
  { to: "/mall", label: "商城", icon: ShoppingBag },
  { to: "/ledger", label: "流水", icon: Receipt },
  { to: "/stats", label: "统计", icon: BarChart3 },
];

interface LayoutProps {
  children: ReactNode;
  onOpenSettings: () => void;
}

export default function Layout({ children, onOpenSettings }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen lg:flex">
      {/* 桌面端侧边栏 */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:border-r lg:border-piggy-100 lg:bg-white/50 lg:backdrop-blur">
        <div className="flex items-center gap-2 px-6 py-7">
          <span className="text-3xl">🐷</span>
          <div>
            <div className="font-display text-lg font-bold text-cocoa-600">小猪币</div>
            <div className="text-xs text-cocoa-400">考研自律激励</div>
          </div>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-piggy-400 text-white shadow-soft"
                    : "text-cocoa-500 hover:bg-piggy-50"
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 pb-6">
          <button
            onClick={onOpenSettings}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-cocoa-400 transition hover:bg-piggy-50"
          >
            <Settings className="h-5 w-5" />
            设置
          </button>
        </div>
      </aside>

      {/* 主内容 */}
      <main className="flex-1 lg:ml-64">
        <div className="mx-auto w-full max-w-2xl px-4 pb-28 pt-6 lg:pb-12 lg:pt-10">
          {/* 移动端顶部标题 */}
          <header className="mb-5 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐷</span>
              <span className="font-display text-lg font-bold text-cocoa-600">小猪币</span>
            </div>
            <button
              onClick={onOpenSettings}
              aria-label="设置"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-cocoa-400 shadow-soft"
            >
              <Settings className="h-4.5 w-4.5" />
            </button>
          </header>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </div>
      </main>

      {/* 移动端底部 Tab */}
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 flex border-t border-piggy-100 bg-white/85 backdrop-blur lg:hidden">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition ${
                isActive ? "text-piggy-500" : "text-cocoa-300"
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
