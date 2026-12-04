import React, { useState, useEffect, useRef, useMemo } from "react";
import { getFileIcon } from "../utils/customizeIcon";
import { AnimatePresence, motion } from "motion/react";
import { X, Save, Loader2, Check, SaveAll } from "lucide-react";
import { updateFile } from "../apiCalls/file";
import MonacoEditor from '@monaco-editor/react';

const Editor = ({ activeTab, openTabs, setOpenTabs, setActiveTab }) => {
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [code, setCode] = useState(activeTab?.content || "");
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [scrollTop, setScrollTop] = useState(0);

  const textareaRef = useRef(null);
  const gutterRef = useRef(null);

  // Sync editor state when switching tabs or receiving updated content
  useEffect(() => {
    setCode(activeTab?.content || "");
    setCursor({ line: 1, col: 1 });
    setScrollTop(0);
    if (textareaRef.current) {
      textareaRef.current.scrollTop = 0;
      textareaRef.current.scrollLeft = 0;
    }
  }, [activeTab?._id, activeTab?.content]);

  // Close tab and pick an adjacent tab if the active tab was closed
  const handleCloseTab = (tabId) => {
    const closingIndex = openTabs.findIndex((tab) => tab._id === tabId);
    const updatedTabs = openTabs.filter((tab) => tab._id !== tabId);

    setOpenTabs(updatedTabs);

    if (activeTab?._id === tabId) {
      const nextTab = updatedTabs[Math.max(0, closingIndex - 1)] || null;
      setActiveTab(nextTab);
    }
  };

  // Persist current file content
  const save = async () => {
    if (!activeTab || saving) return;

    setSaving(true);
    setJustSaved(false);

    try {
      await updateFile({
        name: activeTab.name,
        content: code,
        id: activeTab._id,
      });

      setActiveTab({
        ...activeTab,
        content: code,
      });

      setOpenTabs((prevTabs) =>
        prevTabs.map((tab) =>
          tab._id === activeTab._id ? { ...tab, content: code } : tab,
        ),
      );

      setJustSaved(true);

      setTimeout(() => {
        setJustSaved(false);
      }, 1500);
    } catch (error) {
      console.error("Error saving file:", error);
    } finally {
      setSaving(false);
    }
  };

  // Track cursor line and column
  const updateCursorPosition = (el) => {
    if (!el) return;
    const pos = el.selectionStart ?? 0;
    const textBefore = el.value.slice(0, pos);
    const linesBefore = textBefore.split("\n");
    const line = linesBefore.length;
    const col = linesBefore[linesBefore.length - 1].length + 1;
    setCursor({ line, col });
  };

  // Support Tab indentation and Ctrl/Cmd+S save
  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      save();
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const el = textareaRef.current;
      if (!el) return;

      const start = el.selectionStart;
      const end = el.selectionEnd;
      const indent = "  ";

      const nextValue = code.slice(0, start) + indent + code.slice(end);
      setCode(nextValue);

      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + indent.length;
        updateCursorPosition(el);
      });
    }
  };

  // Sync vertical scroll between textarea and line gutter
  const handleScroll = (e) => {
    const el = e.currentTarget;
    setScrollTop(el.scrollTop);
    if (gutterRef.current) {
      gutterRef.current.scrollTop = el.scrollTop;
    }
  };

  const lines = useMemo(() => code.split("\n"), [code]);
  const lineHeight = 24;
  const paddingTop = 16;

  const ActiveIcon = getFileIcon(activeTab?.name, 14);
  const isDirty = Boolean(activeTab && code !== (activeTab.content || ""));

  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#0a0a0c]">
      {/* TOP HEADER - FULL-HEIGHT SCROLLABLE TABS */}
      <div className="flex h-11 w-full shrink-0 items-stretch border-b border-white/[0.06] bg-[#111113]/90">
        <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex h-full w-max min-w-full items-stretch">
            <AnimatePresence initial={false}>
              {openTabs.map((tab, index) => {
                const active = Boolean(
                  activeTab?._id && activeTab._id === tab?._id,
                );
                const fileIcon = getFileIcon(tab?.name, 14);

                return (
                  <motion.div
                    key={tab?._id || tab?.path || tab?.name || index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => setActiveTab(tab)}
                    className={`group relative flex h-full shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-r border-white/[0.05] px-4 transition-colors ${
                      active
                        ? "bg-[#0a0a0c] text-white"
                        : "text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-300"
                    }`}
                  >
                    {fileIcon}

                    <span className="text-xs">{tab?.name}</span>

                    <button
                      type="button"
                      aria-label={`Close ${tab?.name}`}
                      className="rounded p-0.5 text-zinc-500 opacity-0 transition-opacity hover:bg-white/10 hover:text-white group-hover:opacity-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCloseTab(tab._id);
                      }}
                    >
                      <X size={13} />
                    </button>

                    {active && (
                      <motion.div
                        layoutId="activeTabIndicatorBottom"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7]"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* FILE NAME TOOLBAR + SAVE BUTTON */}
      <div className="flex h-11 shrink-0 items-center gap-4 border-b border-white/[0.06] px-4 text-zinc-400">
        <div className="flex items-center gap-2">
          {ActiveIcon}
          <span className="text-xs">
            {activeTab?.name || "No file selected"}
          </span>
          {isDirty && (
            <span
              title="Unsaved changes"
              className="h-2 w-2 rounded-full bg-sky-400"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          {activeTab && (
            <span className="font-mono text-[11px] text-zinc-500">
              Ln {cursor.line}, Col {cursor.col}
            </span>
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={save}
            disabled={saving || !activeTab}
            className="flex cursor-pointer items-center gap-2 rounded-md bg-gradient-to-b from-sky-500 to-sky-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            
            {saving ? (
              <motion.span
                key="saving"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Loader2 size={13} className="animate-spin" />
                Saving...
              </motion.span>
            ) : justSaved ? (
              <motion.div
                key="Saved"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Check size={13} />
                <span className="text-xs">Saved!</span>
              </motion.div>
            ) : (
              <motion.div
                key="Saved"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <SaveAll size={13} />
                <span className="text-xs">Save</span>
              </motion.div>
            )}
          </motion.button>
        </div>
      </div>
      <div className="min-h-0 flex-1">
  {activeTab ? (
    <MonacoEditor
      height="100%"
      theme="vs-dark"
      language={activeTab?.language || "plaintext"}
      value={code}
      onChange={(value) => setCode(value || "")}
      options={{
        fontSize: 14,
        automaticLayout: true,
        minimap: { enabled: false },
        wordWrap: "on",
        scrollBeyondLastLine: false,
        padding: { top: 12 },
      }}
    />
  ) : (
    <div className="flex h-full items-center justify-center text-sm text-zinc-600">
      Open a file to start editing
    </div>
  )}
</div>
             

      
    </div>
  );
};

export default Editor;
