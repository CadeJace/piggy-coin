import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Upload, RotateCcw, X, Info } from "lucide-react";
import { usePiggyStore } from "@/store/usePiggyStore";
import ConfirmDialog from "./ConfirmDialog";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const exportData = usePiggyStore((s) => s.exportData);
  const importData = usePiggyStore((s) => s.importData);
  const resetAllData = usePiggyStore((s) => s.resetAllData);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const json = exportData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `piggy-coin-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      importData(String(reader.result));
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleImportFile}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center lg:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-cocoa-600/30 backdrop-blur-sm" onClick={onClose} />
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="relative z-10 w-full max-w-md rounded-t-4xl bg-white p-6 shadow-soft-lg lg:rounded-4xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-cocoa-600">设置</h2>
                <button
                  onClick={onClose}
                  aria-label="关闭"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-piggy-50 text-cocoa-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <SettingRow
                  icon={<Download className="h-5 w-5" />}
                  title="导出数据"
                  desc="备份余额与全部流水为 JSON"
                  onClick={handleExport}
                />
                <SettingRow
                  icon={<Upload className="h-5 w-5" />}
                  title="导入数据"
                  desc="从 JSON 备份恢复（覆盖当前）"
                  onClick={() => fileRef.current?.click()}
                />
                <SettingRow
                  icon={<RotateCcw className="h-5 w-5" />}
                  title="重置全部"
                  desc="清空余额与流水，谨慎操作"
                  tone="danger"
                  onClick={() => setConfirmReset(true)}
                />
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-2xl bg-piggy-50 p-3.5 text-xs text-cocoa-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  所有数据保存在本浏览器本地，清除浏览器数据会导致丢失，建议定期导出备份。手机端可"添加到主屏幕"当作 App 使用。
                </span>
              </div>

              <div className="mt-4 text-center text-xs text-cocoa-300">小猪币 v1.0 · 考研加油 🐷</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmReset}
        title="确认重置全部数据？"
        desc="余额将清零，所有流水记录将被删除，且无法恢复。"
        confirmText="我确认重置"
        tone="danger"
        onConfirm={() => {
          resetAllData();
          setConfirmReset(false);
          onClose();
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </>
  );
}

function SettingRow({
  icon,
  title,
  desc,
  onClick,
  tone = "normal",
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  onClick: () => void;
  tone?: "normal" | "danger";
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl bg-piggy-50/60 p-3.5 text-left transition hover:bg-piggy-100"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          tone === "danger" ? "bg-danger-400/15 text-danger-500" : "bg-white text-piggy-500"
        }`}
      >
        {icon}
      </span>
      <div className="flex-1">
        <div className={`text-sm font-bold ${tone === "danger" ? "text-danger-500" : "text-cocoa-600"}`}>
          {title}
        </div>
        <div className="text-xs text-cocoa-400">{desc}</div>
      </div>
    </button>
  );
}
