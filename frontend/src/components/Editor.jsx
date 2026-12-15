// import React, { useState, useEffect, useRef } from "react";
// import { getFileIcon } from "../utils/customizeIcon";
// import { AnimatePresence, motion } from "motion/react";
// import { X, Loader2, Check, SaveAll, Circle } from "lucide-react";
// import { updateFile } from "../apiCalls/file";
// import MonacoEditor from "@monaco-editor/react";

// const getMonacoLanguage = (tab) => {
//   if (tab?.language) return tab.language;
//   const ext = tab?.name?.split(".").pop()?.toLowerCase();
//   const map = {
//     js: "javascript",
//     jsx: "javascript",
//     ts: "typescript",
//     tsx: "typescript",
//     html: "html",
//     css: "css",
//     scss: "scss",
//     json: "json",
//     md: "markdown",
//     py: "python",
//     sh: "shell",
//     yaml: "yaml",
//     yml: "yaml",
//     sql: "sql",
//   };
//   return map[ext] || "plaintext";
// };

// const Editor = ({
//   activeTab,
//   openTabs,
//   setOpenTabs,
//   setActiveTab,
//   onSaved,
// }) => {
//   const [saving, setSaving] = useState(false);
//   const [justSaved, setJustSaved] = useState(false);
//   const [code, setCode] = useState(activeTab?.content || "");
//   const [cursor, setCursor] = useState({ line: 1, col: 1 });

//   const saveRef = useRef(null);

//   useEffect(() => {
//     setCode(activeTab?.content || "");
//     setCursor({ line: 1, col: 1 });
//   }, [activeTab?._id, activeTab?.content]);

//   const handleCloseTab = (tabId) => {
//     const closingIndex = openTabs.findIndex((tab) => tab._id === tabId);
//     const updatedTabs = openTabs.filter((tab) => tab._id !== tabId);
    
//     setOpenTabs(updatedTabs);
    

//     if (activeTab?._id === tabId) {
//       const nextTab = updatedTabs[Math.max(0, closingIndex - 1)] || null;
//       setActiveTab(nextTab);
//     }
//   };
//   if(!activeTab) {
//     return (
//       <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden bg-[#0a0a0c] text-zinc-600">
//         <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02]">
//           <Circle  size={22} className="text-zinc-700" />
//         </div>
//         <div className="flex  flex-col items-center gap-1">
//           <span className="text-sm font-medium text-zinc-400">No file Open</span>
//           <span className="text-xs text-zinc-600">Select a file from Explorer to start editing</span>
//         </div>
//       </div>
//     );
//   }

//   const save = async () => {
//     if (!activeTab || saving) return;

//     setSaving(true);
//     setJustSaved(false);

//     try {
//       await updateFile({
//         name: activeTab.name,
//         content: code,
//         id: activeTab._id,
//       });

//       const updatedFile = { ...activeTab, content: code };
//       setActiveTab(updatedFile);

//       setOpenTabs((prevTabs) =>
//         prevTabs.map((tab) =>
//           tab._id === activeTab._id ? { ...tab, content: code } : tab
//         )
//       );

//       if (onSaved) {
//         await onSaved();
//       }

//       setJustSaved(true);
//       setTimeout(() => {
//         setJustSaved(false);
//       }, 1500);
//     } catch (error) {
//       console.error("Error saving file:", error);
//     } finally {
//       setSaving(false);
//     }
//   };

//   saveRef.current = save;

//   const handleEditorMount = (editor, monaco) => {
//     editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
//       saveRef.current?.();
//     });

//     editor.onDidChangeCursorPosition((e) => {
//       setCursor({
//         line: e.position.lineNumber,
//         col: e.position.column,
//       });
//     });
//   };

//   const ActiveIcon = getFileIcon(activeTab?.name, 14);
//   const isDirty = Boolean(activeTab && code !== (activeTab.content || ""));

//   return (
//     <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#0a0a0c]">
//       {/* TOP HEADER - FULL-HEIGHT SCROLLABLE TABS */}
//       <div className="flex h-11 w-full shrink-0 items-stretch border-b border-white/[0.06] bg-[#111113]/90">
//         <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//           <div className="flex h-full w-max min-w-full items-stretch">
//             <AnimatePresence initial={false}>
//               {openTabs.map((tab, index) => {
//                 const active = Boolean(
//                   activeTab?._id && activeTab._id === tab?._id
//                 );
//                 const fileIcon = getFileIcon(tab?.name, 14);

//                 return (
//                   <motion.div
//                     key={tab?._id || tab?.path || tab?.name || index}
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.15 }}
//                     onClick={() => setActiveTab(tab)}
//                     className={`group relative flex h-full shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-r border-white/[0.05] px-4 transition-colors ${
//                       active
//                         ? "bg-[#0a0a0c] text-white"
//                         : "text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-300"
//                     }`}
//                   >
//                     {fileIcon}

//                     <span className="text-xs">{tab?.name}</span>

//                     <button
//                       type="button"
//                       aria-label={`Close ${tab?.name}`}
//                       className="rounded p-0.5 text-zinc-500 opacity-0 transition-opacity hover:bg-white/10 hover:text-white group-hover:opacity-100"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleCloseTab(tab._id);
//                       }}
//                     >
//                       <X size={13} />
//                     </button>

//                     {active && (
//                       <motion.div
//                         layoutId="activeTabIndicatorBottom"
//                         className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#38bdf8] via-[#6366f1] to-[#a855f7]"
//                         transition={{
//                           type: "spring",
//                           stiffness: 350,
//                           damping: 30,
//                         }}
//                       />
//                     )}
//                   </motion.div>
//                 );
//               })}
//             </AnimatePresence>
//           </div>
//         </div>
//       </div>

//       {/* FILE NAME TOOLBAR + SAVE BUTTON */}
//       <div className="flex h-11 shrink-0 items-center gap-4 border-b border-white/[0.06] px-4 text-zinc-400">
//         <div className="flex items-center gap-2">
//           {ActiveIcon}
//           <span className="text-xs">
//             {activeTab?.name || "No file selected"}
//           </span>
//           {isDirty && (
//             <span
//               title="Unsaved changes"
//               className="h-2 w-2 rounded-full bg-sky-400"
//             />
//           )}
//         </div>

//         <div className="flex items-center gap-3">
//           {activeTab && (
//             <span className="font-mono text-[11px] text-zinc-500">
//               Ln {cursor.line}, Col {cursor.col}
//             </span>
//           )}

//           <motion.button
//             type="button"
//             whileHover={{ scale: 1.04 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={save}
//             disabled={saving || !activeTab}
//             className="flex cursor-pointer items-center gap-2 rounded-md bg-gradient-to-b from-sky-500 to-sky-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <AnimatePresence mode="wait" initial={false}>
//               {saving ? (
//                 <motion.span
//                   key="saving"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="flex items-center gap-2"
//                 >
//                   <Loader2 size={13} className="animate-spin" />
//                   Saving...
//                 </motion.span>
//               ) : justSaved ? (
//                 <motion.span
//                   key="saved"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="flex items-center gap-2"
//                 >
//                   <Check size={13} />
//                   <span className="text-xs">Saved!</span>
//                 </motion.span>
//               ) : (
//                 <motion.span
//                   key="save"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="flex items-center gap-2"
//                 >
//                   <SaveAll size={13} />
//                   <span className="text-xs">Save</span>
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </motion.button>
//         </div>
//       </div>

//       {/* MONACO EDITOR */}
//       <div className="min-h-0 flex-1">
//         {activeTab ? (
//           <MonacoEditor
//             height="100%"
//             theme="vs-dark"
//             language={getMonacoLanguage(activeTab)}
//             value={code}
//             onMount={handleEditorMount}
//             onChange={(value) => setCode(value || "")}
//             options={{
//               fontSize: 14,
//               automaticLayout: true,
//               minimap: { enabled: false },
//               wordWrap: "on",
//               scrollBeyondLastLine: false,
//               padding: { top: 12 },
//             }}
//           />
//         ) : (
//           <div className="flex h-full items-center justify-center text-sm text-zinc-600">
//             Open a file to start editing
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Editor;
import React, { useState, useEffect, useRef } from "react";
import { getFileIcon } from "../utils/customizeIcon";
import { AnimatePresence, motion } from "motion/react";
import { X, Loader2, Check, SaveAll, Circle } from "lucide-react";
import { updateFile } from "../apiCalls/file";
import MonacoEditor from "@monaco-editor/react";

const getMonacoLanguage = (tab) => {
  if (tab?.language) return tab.language;
  const ext = tab?.name?.split(".").pop()?.toLowerCase();
  const map = {
    js: "javascript",
    jsx: "javascript",
    ts: "typescript",
    tsx: "typescript",
    html: "html",
    css: "css",
    scss: "scss",
    json: "json",
    md: "markdown",
    py: "python",
    sh: "shell",
    yaml: "yaml",
    yml: "yaml",
    sql: "sql",
  };
  return map[ext] || "plaintext";
};

const Editor = ({
  activeTab,
  openTabs,
  setOpenTabs,
  setActiveTab,
  onSaved,
}) => {
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [code, setCode] = useState(activeTab?.content || "");
  const [cursor, setCursor] = useState({ line: 1, col: 1 });

  const saveRef = useRef(null);

  useEffect(() => {
    setCode(activeTab?.content || "");
    setCursor({ line: 1, col: 1 });
  }, [activeTab?._id, activeTab?.content]);

  const handleCloseTab = (tabId) => {
    const closingIndex = openTabs.findIndex((tab) => tab._id === tabId);
    const updatedTabs = openTabs.filter((tab) => tab._id !== tabId);

    setOpenTabs(updatedTabs);

    if (activeTab?._id === tabId) {
      const nextTab = updatedTabs[Math.max(0, closingIndex - 1)] || null;
      setActiveTab(nextTab);
    }
  };

  if (!activeTab) {
    return (
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden bg-[#0a0a0c] px-4 text-center text-zinc-600">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02]">
          <Circle size={22} className="text-zinc-700" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm font-medium text-zinc-400">No file Open</span>
          <span className="text-xs text-zinc-600">
            Select a file from Explorer to start editing
          </span>
        </div>
      </div>
    );
  }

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

      const updatedFile = { ...activeTab, content: code };
      setActiveTab(updatedFile);

      setOpenTabs((prevTabs) =>
        prevTabs.map((tab) =>
          tab._id === activeTab._id ? { ...tab, content: code } : tab
        )
      );

      if (onSaved) {
        await onSaved();
      }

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

  saveRef.current = save;

  const handleEditorMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      saveRef.current?.();
    });

    editor.onDidChangeCursorPosition((e) => {
      setCursor({
        line: e.position.lineNumber,
        col: e.position.column,
      });
    });
  };

  const ActiveIcon = getFileIcon(activeTab?.name, 14);
  const isDirty = Boolean(activeTab && code !== (activeTab.content || ""));

  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#0a0a0c]">
      {/* TOP HEADER - SCROLLABLE TABS */}
      <div className="flex h-10 w-full shrink-0 items-stretch border-b border-white/[0.06] bg-[#111113]/90 sm:h-11">
        <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex h-full w-max min-w-full items-stretch">
            <AnimatePresence initial={false}>
              {openTabs.map((tab, index) => {
                const active = Boolean(
                  activeTab?._id && activeTab._id === tab?._id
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
                    className={`group relative flex h-full shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-r border-white/[0.05] px-3 transition-colors sm:px-4 ${
                      active
                        ? "bg-[#0a0a0c] text-white"
                        : "text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-300"
                    }`}
                  >
                    {fileIcon}

                    <span className="max-w-[120px] truncate text-xs sm:max-w-[180px]">
                      {tab?.name}
                    </span>

                    <button
                      type="button"
                      aria-label={`Close ${tab?.name}`}
                      className="rounded p-0.5 text-zinc-500 opacity-80 transition-opacity hover:bg-white/10 hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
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
      <div className="flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-1.5 text-zinc-400 sm:h-11 sm:flex-nowrap sm:justify-start sm:gap-4 sm:px-4 sm:py-0">
        <div className="flex min-w-0 items-center gap-2">
          {ActiveIcon}
          <span className="truncate text-xs">
            {activeTab?.name || "No file selected"}
          </span>
          {isDirty && (
            <span
              title="Unsaved changes"
              className="h-2 w-2 shrink-0 rounded-full bg-sky-400"
            />
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {activeTab && (
            <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
              Ln {cursor.line}, Col {cursor.col}
            </span>
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={save}
            disabled={saving || !activeTab}
            className="flex cursor-pointer items-center gap-1.5 rounded-md bg-gradient-to-b from-sky-500 to-sky-600 px-2.5 py-1 text-xs font-medium text-white shadow-sm transition-colors hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-2 sm:px-3 sm:py-1.5"
          >
            <AnimatePresence mode="wait" initial={false}>
              {saving ? (
                <motion.span
                  key="saving"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Loader2 size={13} className="animate-spin" />
                  <span>Saving...</span>
                </motion.span>
              ) : justSaved ? (
                <motion.span
                  key="saved"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Check size={13} />
                  <span>Saved!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="save"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <SaveAll size={13} />
                  <span>Save</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* MONACO EDITOR */}
      <div className="min-h-0 flex-1">
        {activeTab ? (
          <MonacoEditor
            height="100%"
            theme="vs-dark"
            language={getMonacoLanguage(activeTab)}
            value={code}
            onMount={handleEditorMount}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 13,
              automaticLayout: true,
              minimap: { enabled: false },
              wordWrap: "on",
              scrollBeyondLastLine: false,
              padding: { top: 12 },
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-zinc-600">
            Open a file to start editing
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;