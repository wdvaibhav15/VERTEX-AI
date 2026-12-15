
// import React, { useState, useEffect, useCallback } from "react";
// import { useParams } from "react-router-dom";
// import TopBar from "../components/TopBar";
// import ActivityBar from "../components/ActivityBar";
// import { AnimatePresence, motion } from "motion/react";
// import Explorer from "../components/Explorer";
// import { getProjectById } from "../apiCalls/project.Api.js";
// import { useDispatch } from "react-redux";
// import { setCurrentproject } from "../redux/projectSlice.js";
// import { getTree } from "../apiCalls/file";
// import {
//   Bot,
//   Code2,
//   Code2Icon,
//   Eye,
//   Files,
//   Maximize2,
//   Minimize2,
//   TerminalSquare,
// } from "lucide-react";
// import Preview from "../components/Preview.jsx";
// import Editor from "../components/Editor.jsx";
// import BottomPanel from "../components/BottomPanel.jsx";
// import AiChatBot from "../components/AiChatBot.jsx";

// function ProjectPage() {
//   const { id } = useParams();
//   const [showExplorer, setShowExplorer] = useState(true);
//   const [showAIChat, setShowAIChat] = useState(true);
//   const [showPreview, setShowPreview] = useState(false);
//   const [isPreviewfullScreen, setIsPreviewfullScreen] = useState(false);
//   const [tree, setTree] = useState([]);
//   const [mobilePanel, setMobilePanel] = useState("explorer");
//   const [openTabs, setOpenTabs] = useState([]);
//   const [activeTab, setActiveTab] = useState(null);
//   const [showBottomPanel, setShowBottomPanel] = useState(true);

  
//   const dispatch = useDispatch();

//   const handleGetProject = useCallback(async () => {
//     try {
//       const data = await getProjectById(id);
//       dispatch(setCurrentproject(data));
//     } catch (error) {
//       console.error("Load project error:", error);
//     }
//   }, [id, dispatch]);

//   const loadTree = useCallback(async () => {
//     try {
//       const data = await getTree(id);
//       const nextTree = Array.isArray(data?.tree) ? data.tree : [];
//       setTree(nextTree);

//       // Sync metadata/content from tree while preserving any existing tab content
//       const nodeById = new Map();
//       const indexNodes = (items = []) => {
//         for (const item of items) {
//           if (item && item._id) nodeById.set(item._id, item);
//           if (Array.isArray(item?.children) && item.children.length > 0) {
//             indexNodes(item.children);
//           }
//         }
//       };
//       indexNodes(nextTree);

//       setOpenTabs((prevTabs) =>
//         prevTabs.map((tab) => {
//           const fresh = nodeById.get(tab._id);
//           if (!fresh) return tab;
//           return {
//             ...fresh,
//             content:
//               fresh.content !== undefined && fresh.content !== null
//                 ? fresh.content
//                 : (tab.content ?? ""),
//           };
//         })
//       );

//       setActiveTab((prevActive) => {
//         if (!prevActive?._id) return prevActive;
//         const fresh = nodeById.get(prevActive._id);
//         if (!fresh) return prevActive;
//         return {
//           ...fresh,
//           content:
//             fresh.content !== undefined && fresh.content !== null
//               ? fresh.content
//               : (prevActive.content ?? ""),
//         };
//       });
//     } catch (error) {
//       console.error("Load tree error:", error);
//       setTree([]);
//     }
//   }, [id]);

//   useEffect(() => {
//     handleGetProject();
//     loadTree();
//   }, [handleGetProject, loadTree]);

//   const openFile = (file) => {
//     const exist = openTabs.find((tab) => tab._id === file._id);
//     if (!exist) {
//       setOpenTabs((prev) => [...prev, file]);
//     }
//     setActiveTab(exist || file);
//     setShowPreview(false);
//     setIsPreviewfullScreen(false);
//     setMobilePanel("editor");
//   };

//   return (
//     <div className="relative flex h-screen flex-col overflow-hidden bg-[#0a0a0c]">
//       <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-sky-500/10 blur-[140px]" />
//       <div className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-violet-500/10 blur-[140px]" />
//       <TopBar showPreview={showPreview} setShowPreview={setShowPreview} />

//       <div className="flex min-h-0 flex-1 overflow-hidden">
//         {/* Left ActivityBar */}
//         <div className="hidden md:flex">
//           <ActivityBar
//             showExplorer={showExplorer}
//             setShowExplorer={setShowExplorer}
//             showAIChat={showAIChat}
//             setShowAIChat={setShowAIChat}
//             showTerminal={showBottomPanel}
//             setShowTerminal={setShowBottomPanel}
//           />
//         </div>

//         {/* Left Explorer */}
//         <div
//           className={`${
//             mobilePanel === "explorer" ? "flex h-full" : "hidden"
//           } shrink-0 md:flex md:h-full`}
//         >
//           <AnimatePresence initial={false}>
//             {showExplorer && (
//               <Explorer
//                 key="explorer-panel"
//                 projectId={id}
//                 tree={tree}
//                 reloadTree={loadTree}
//                 openFile={openFile}
//               />
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Center Column: Editor/Preview + Terminal */}
//         <div
//           className={`${
//             mobilePanel === "editor" ? "flex h-full" : "hidden"
//           } relative min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-x border-white/[0.05] md:flex`}
//         >
//           <div className="pointer-events-none fixed right-2 top-12 z-[60] flex items-center gap-1.5 sm:right-4 sm:gap-2">
//             {showPreview && (
//               <motion.button
//                 type="button"
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 onClick={() => setIsPreviewfullScreen((v) => !v)}
//                 title={
//                   isPreviewfullScreen ? "Exit fullscreen" : "Fullscreen preview"
//                 }
//                 className="pointer-events-auto flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#111113]/95 p-1.5 text-zinc-400 shadow-lg shadow-black/40 backdrop-blur hover:text-white sm:p-2"
//               >
//                 {isPreviewfullScreen ? (
//                   <Minimize2 size={16} />
//                 ) : (
//                   <Maximize2 size={16} />
//                 )}
//               </motion.button>
//             )}

//             <div className="pointer-events-auto flex items-center gap-0.5 rounded-lg border border-white/10 bg-[#111113]/95 p-1 shadow-lg shadow-black/40 backdrop-blur">
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowPreview(false);
//                   setIsPreviewfullScreen(false);
//                 }}
//                 className={`relative flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
//                   !showPreview
//                     ? "text-white"
//                     : "text-zinc-500 hover:text-zinc-300"
//                 }`}
//               >
//                 {!showPreview && (
//                   <motion.div
//                     layoutId="activePanePill"
//                     className="absolute inset-0 rounded-md bg-gradient-to-b from-zinc-700 to-zinc-800"
//                     transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
//                   />
//                 )}
//                 <span className="relative z-10 flex items-center gap-1.5">
//                   <Code2 size={14} />
//                   Editor
//                 </span>
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setShowPreview(true)}
//                 className={`relative flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
//                   showPreview
//                     ? "text-white"
//                     : "text-zinc-500 hover:text-zinc-300"
//                 }`}
//               >
//                 {showPreview && (
//                   <motion.div
//                     layoutId="activePanePill"
//                     className="absolute inset-0 rounded-md bg-gradient-to-b from-zinc-700 to-zinc-800"
//                     transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
//                   />
//                 )}
//                 <span className="relative z-10 flex items-center gap-1.5">
//                   <Eye size={14} />
//                   Preview
//                 </span>
//               </button>
//             </div>
//           </div>

//           <div className="relative flex min-h-0 flex-1 overflow-hidden">
//             {showPreview ? (
//               <Preview
//                 tree={tree}
//                 openTabs={openTabs}
//                 isFullScreen={isPreviewfullScreen}
//               />
//             ) : (
//               <Editor
//                 activeTab={activeTab}
//                 openTabs={openTabs}
//                 setOpenTabs={setOpenTabs}
//                 setActiveTab={setActiveTab}
//                 onSaved={async () => {
//                   await loadTree();
//                   setShowPreview(true);
//                 }}
//               />
//             )}

//             <AnimatePresence>
//               {showPreview && isPreviewfullScreen && (
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.98 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.98 }}
//                   transition={{ duration: 0.18, ease: "easeOut" }}
//                   className="fixed inset-0 z-[100] bg-white"
//                 >
//                   <Preview
//                     tree={tree}
//                     openTabs={openTabs}
//                     isFullScreen={isPreviewfullScreen}
//                   />
//                   <motion.button
//                     type="button"
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     onClick={() => setIsPreviewfullScreen(false)}
//                     className="absolute right-2 top-1 z-[110] flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-[#111113]/95 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 shadow-lg shadow-black/40 backdrop-blur hover:text-white sm:right-4 sm:top-1.5 sm:px-3 sm:text-xs"
//                   >
//                     <Minimize2 size={16} />
//                   </motion.button>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Terminal at bottom of center column */}
//           <AnimatePresence initial={false}>
//             {showBottomPanel && (
//               <BottomPanel
//                 key="bottom-panel"
//                 projectId={id}
//                 onClose={() => setShowBottomPanel(false)}
//               />
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Right Side: Full-height AI Chat Bot */}
//         <div
//           className={`${
//             mobilePanel === "chat" ? "flex h-full w-full" : "hidden"
//           } shrink-0 md:flex md:h-full md:w-auto`}
//         >
//           <AnimatePresence initial={false}>
//             {(showAIChat || mobilePanel === "chat") && (
//               <AiChatBot
//                 key="ai-chat-bot"
//                 projectId={id}
//                 onTreeRefresh={() => {
//                   loadTree();
//                 }}
//                 onClose={() => {
//                   setShowAIChat(false);
//                   setMobilePanel("editor");
//                 }}
//               />
//             )}
//           </AnimatePresence>
//         </div>
//       </div>

//       <div className="flex items-center justify-around border-t border-white/[0.06] bg-[#0f0f12] py-2 md:hidden">
//         <button
//           onClick={() => setMobilePanel("explorer")}
//           className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
//             mobilePanel === "explorer" ? "text-white" : "text-zinc-500"
//           }`}
//         >
//           <Files size={18} />
//           Files
//         </button>

//         <button
//           onClick={() => {
//             setMobilePanel("editor");
//           }}
//           className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
//             mobilePanel === "editor" ? "text-white" : "text-zinc-500"
//           }`}
//         >
//           <Code2Icon size={18} />
//           Editor
//         </button>

//         <button
//           onClick={() => {
//             setMobilePanel("chat");
//             setShowAIChat(true);
//           }}
//           className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
//             mobilePanel === "chat" ? "text-white" : "text-zinc-500"
//           }`}
//         >
//           <Bot size={18} />
//           AI-Chat
//         </button>

//         <button
//           onClick={() => {
//             setShowBottomPanel((v) => !v);
//           }}
//           className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
//             showBottomPanel ? "text-white" : "text-zinc-500"
//           }`}
//         >
//           <TerminalSquare size={18} />
//           Terminal
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ProjectPage;
import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import TopBar from "../components/TopBar";
import ActivityBar from "../components/ActivityBar";
import { AnimatePresence, motion } from "motion/react";
import Explorer from "../components/Explorer";
import { getProjectById } from "../apiCalls/project.Api.js";
import { useDispatch } from "react-redux";
import { setCurrentproject } from "../redux/projectSlice.js";
import { getTree } from "../apiCalls/file";
import {
  Bot,
  Code2,
  Code2Icon,
  Eye,
  Files,
  Maximize2,
  Minimize2,
  TerminalSquare,
} from "lucide-react";
import Preview from "../components/Preview.jsx";
import Editor from "../components/Editor.jsx";
import BottomPanel from "../components/BottomPanel.jsx";
import AiChatBot from "../components/AiChatBot.jsx";

function ProjectPage() {
  const { id } = useParams();
  const [showExplorer, setShowExplorer] = useState(true);
  const [showAIChat, setShowAIChat] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [isPreviewfullScreen, setIsPreviewfullScreen] = useState(false);
  const [tree, setTree] = useState([]);
  const [mobilePanel, setMobilePanel] = useState("explorer");
  const [openTabs, setOpenTabs] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [showBottomPanel, setShowBottomPanel] = useState(true);

  const dispatch = useDispatch();

  const handleGetProject = useCallback(async () => {
    try {
      const data = await getProjectById(id);
      dispatch(setCurrentproject(data));
    } catch (error) {
      console.error("Load project error:", error);
    }
  }, [id, dispatch]);

  const loadTree = useCallback(async () => {
    try {
      const data = await getTree(id);
      const nextTree = Array.isArray(data?.tree) ? data.tree : [];
      setTree(nextTree);

      const nodeById = new Map();
      const indexNodes = (items = []) => {
        for (const item of items) {
          if (item && item._id) nodeById.set(item._id, item);
          if (Array.isArray(item?.children) && item.children.length > 0) {
            indexNodes(item.children);
          }
        }
      };
      indexNodes(nextTree);

      setOpenTabs((prevTabs) =>
        prevTabs.map((tab) => {
          const fresh = nodeById.get(tab._id);
          if (!fresh) return tab;
          return {
            ...fresh,
            content:
              fresh.content !== undefined && fresh.content !== null
                ? fresh.content
                : (tab.content ?? ""),
          };
        })
      );

      setActiveTab((prevActive) => {
        if (!prevActive?._id) return prevActive;
        const fresh = nodeById.get(prevActive._id);
        if (!fresh) return prevActive;
        return {
          ...fresh,
          content:
            fresh.content !== undefined && fresh.content !== null
              ? fresh.content
              : (prevActive.content ?? ""),
        };
      });
    } catch (error) {
      console.error("Load tree error:", error);
      setTree([]);
    }
  }, [id]);

  useEffect(() => {
    handleGetProject();
    loadTree();
  }, [handleGetProject, loadTree]);

  const openFile = (file) => {
    const exist = openTabs.find((tab) => tab._id === file._id);
    if (!exist) {
      setOpenTabs((prev) => [...prev, file]);
    }
    setActiveTab(exist || file);
    setShowPreview(false);
    setIsPreviewfullScreen(false);
    setMobilePanel("editor");
  };

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[#0a0a0c]">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-sky-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-violet-500/10 blur-[140px]" />

      <TopBar showPreview={showPreview} setShowPreview={setShowPreview} />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left ActivityBar */}
        <div className="hidden md:flex">
          <ActivityBar
            showExplorer={showExplorer}
            setShowExplorer={setShowExplorer}
            showAIChat={showAIChat}
            setShowAIChat={setShowAIChat}
            showTerminal={showBottomPanel}
            setShowTerminal={setShowBottomPanel}
          />
        </div>

        {/* Left Explorer */}
        <div
          className={`${
            mobilePanel === "explorer" ? "flex h-full w-full sm:w-64" : "hidden"
          } shrink-0 md:flex md:h-full md:w-auto`}
        >
          <AnimatePresence initial={false}>
            {showExplorer && (
              <Explorer
                key="explorer-panel"
                projectId={id}
                tree={tree}
                reloadTree={loadTree}
                openFile={openFile}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Center Column: Editor/Preview + Terminal */}
        <div
          className={`${
            mobilePanel === "editor" ? "flex h-full" : "hidden"
          } relative min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-x border-white/[0.05] md:flex`}
        >
          <div className="pointer-events-none fixed right-2 top-12 z-[60] flex items-center gap-1.5 sm:right-4 sm:gap-2">
            {showPreview && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setIsPreviewfullScreen((v) => !v)}
                title={
                  isPreviewfullScreen ? "Exit fullscreen" : "Fullscreen preview"
                }
                aria-label={
                  isPreviewfullScreen ? "Exit fullscreen" : "Fullscreen preview"
                }
                className="pointer-events-auto flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#111113]/95 p-1.5 text-zinc-400 shadow-lg shadow-black/40 backdrop-blur hover:text-white sm:p-2"
              >
                {isPreviewfullScreen ? (
                  <Minimize2 size={16} />
                ) : (
                  <Maximize2 size={16} />
                )}
              </motion.button>
            )}

            <div className="pointer-events-auto flex items-center gap-0.5 rounded-lg border border-white/10 bg-[#111113]/95 p-1 shadow-lg shadow-black/40 backdrop-blur">
              <button
                type="button"
                onClick={() => {
                  setShowPreview(false);
                  setIsPreviewfullScreen(false);
                }}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
                  !showPreview
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {!showPreview && (
                  <motion.div
                    layoutId="activePanePill"
                    className="absolute inset-0 rounded-md bg-gradient-to-b from-zinc-700 to-zinc-800"
                    transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Code2 size={14} />
                  Editor
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
                  showPreview
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {showPreview && (
                  <motion.div
                    layoutId="activePanePill"
                    className="absolute inset-0 rounded-md bg-gradient-to-b from-zinc-700 to-zinc-800"
                    transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Eye size={14} />
                  Preview
                </span>
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 overflow-hidden">
            {showPreview ? (
              <Preview
                tree={tree}
                openTabs={openTabs}
                isFullScreen={isPreviewfullScreen}
              />
            ) : (
              <Editor
                activeTab={activeTab}
                openTabs={openTabs}
                setOpenTabs={setOpenTabs}
                setActiveTab={setActiveTab}
                onSaved={async () => {
                  await loadTree();
                  setShowPreview(true);
                }}
              />
            )}

            <AnimatePresence>
              {showPreview && isPreviewfullScreen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="fixed inset-0 z-[100] bg-white"
                >
                  <Preview
                    tree={tree}
                    openTabs={openTabs}
                    isFullScreen={isPreviewfullScreen}
                  />
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={() => setIsPreviewfullScreen(false)}
                    title="Exit fullscreen"
                    aria-label="Exit fullscreen"
                    className="absolute right-2 top-1 z-[110] flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-[#111113]/95 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 shadow-lg shadow-black/40 backdrop-blur hover:text-white sm:right-4 sm:top-1.5 sm:px-3 sm:text-xs"
                  >
                    <Minimize2 size={16} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence initial={false}>
            {showBottomPanel && (
              <BottomPanel
                key="bottom-panel"
                projectId={id}
                onClose={() => setShowBottomPanel(false)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Full-height AI Chat Bot */}
        <div
          className={`${
            mobilePanel === "chat" ? "flex h-full w-full" : "hidden"
          } shrink-0 md:flex md:h-full md:w-auto`}
        >
          <AnimatePresence initial={false}>
            {(showAIChat || mobilePanel === "chat") && (
              <AiChatBot
                key="ai-chat-bot"
                projectId={id}
                onTreeRefresh={loadTree}
                onClose={() => {
                  setShowAIChat(false);
                  setMobilePanel("editor");
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="flex items-center justify-around border-t border-white/[0.06] bg-[#0f0f12] py-2 md:hidden">
        <button
          type="button"
          onClick={() => setMobilePanel("explorer")}
          className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
            mobilePanel === "explorer" ? "text-white" : "text-zinc-500"
          }`}
        >
          <Files size={18} />
          Files
        </button>

        <button
          type="button"
          onClick={() => setMobilePanel("editor")}
          className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
            mobilePanel === "editor" ? "text-white" : "text-zinc-500"
          }`}
        >
          <Code2Icon size={18} />
          Editor
        </button>

        <button
          type="button"
          onClick={() => {
            setMobilePanel("chat");
            setShowAIChat(true);
          }}
          className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
            mobilePanel === "chat" ? "text-white" : "text-zinc-500"
          }`}
        >
          <Bot size={18} />
          AI-Chat
        </button>

        <button
          type="button"
          onClick={() => setShowBottomPanel((v) => !v)}
          className={`flex flex-col items-center gap-1 px-4 py-1 text-[11px] font-medium transition-colors ${
            showBottomPanel ? "text-white" : "text-zinc-500"
          }`}
        >
          <TerminalSquare size={18} />
          Terminal
        </button>
      </div>
    </div>
  );
}

export default ProjectPage;