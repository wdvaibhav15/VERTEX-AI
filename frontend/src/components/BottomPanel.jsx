import React, { useState } from "react";
import { motion } from "motion/react";
import { Terminal, X } from "lucide-react";

const BottomPanel = ({ projectId, onClose }) => {
  const [activeTab, setActiveTab] = useState("terminal");

  return (
    <motion.div
      key="vscode-bottom-panel"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 256, opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex w-full shrink-0 flex-col overflow-hidden border-t border-white/[0.08] bg-[#111113] text-zinc-300"
    >
      {/* VS Code-style panel header */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#141417] px-3">
        <div className="flex h-full items-center gap-4">
          <button
            type="button"
            onClick={() => setActiveTab("terminal")}
            className={`flex h-full cursor-pointer items-center gap-1.5 border-b-2 text-[11px] font-medium uppercase tracking-wider transition-colors ${
              activeTab === "terminal"
                ? "border-sky-400 text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Terminal size={13} />
            Terminal
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("output")}
            className={`flex h-full cursor-pointer items-center gap-1.5 border-b-2 text-[11px] font-medium uppercase tracking-wider transition-colors ${
              activeTab === "output"
                ? "border-sky-400 text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Output
          </button>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bottom panel"
            className="cursor-pointer rounded p-1 text-zinc-500 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Panel body */}
      <div className="min-h-0 flex-1 overflow-auto p-3 font-mono text-xs text-zinc-400">
        {activeTab === "terminal" ? (
          <div>Project ID: {projectId} — Terminal ready.</div>
        ) : (
          <div>No output logs yet.</div>
        )}
      </div>
    </motion.div>
  );
};

export default BottomPanel;