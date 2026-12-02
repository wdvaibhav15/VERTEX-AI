import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import TopBar from "../components/TopBar";
import ActivityBar from "../components/ActivityBar";
import { AnimatePresence } from "motion/react";
import Explorer from "../components/Explorer";
import { getProjectById } from "../apiCalls/project.Api.js";
import { useDispatch } from "react-redux";
import { setCurrentproject } from "../redux/projectSlice.js";
import { getTree } from "../apiCalls/file";
import { Code2, Eye, Maximize2, Minimize2 } from "lucide-react";
import { motion } from "motion/react";
import Preview from "../components/Preview.jsx";
import Editor from "../components/Editor.jsx";
function ProjectPage() {
  const { id } = useParams();
  const [showExplorer, setShowExplorer] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isPreviewfullScreen, setIsPreviewfullScreen] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [ openTabs, setOpenTabs ] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [tree, setTree] = useState([]);
  const [mobilePanel, setMobilePanel] = useState("explorer");
  const dispatch = useDispatch();

  // get project data
  const handleGetProject = async () => {
    const data = await getProjectById(id);

    dispatch(setCurrentproject(data));
  };

  // find a complete tree
  const loadTree = async () => {
    try {
      const data = await getTree(id);
      setTree(Array.isArray(data?.tree) ? data.tree : []);
      console.log("tree : ", data);
    } catch (error) {
      console.error("Load tree error:", error);
      setTree([]);
    }
  };

  useEffect(() => {
    handleGetProject();
    loadTree();
  }, [id]);

  // open file function
  const openFile = (file) => {
    const exist = openTabs.find(tab => tab._id === file._id);
    if (!exist)setOpenTabs( prev => [...prev, file]);
      
      setActiveTab(file.id);
      setShowPreview(false);
  }

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#0a0a0c]">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-sky-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-violet-500/10 blur-[140px]" />
      <TopBar showPreview={showPreview} setShowPreview={setShowPreview} />
      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:block">
          <ActivityBar
            showExplorer={showExplorer}
            setShowExplorer={setShowExplorer}
            showAIChat={showAIChat}
            setShowAIChat={setShowAIChat}
            showTerminal={showTerminal}
            setShowTerminal={setShowTerminal}
          />
        </div>

        <div
          className={`${mobilePanel === "explorer" ? "flex" : "hidden"} w-full md:flex md:w-auto`}
        >
          <AnimatePresence initial={false}>
            {showExplorer && (
              <Explorer projectId={id} tree={tree} reloadTree={loadTree} openFile={openFile} />
            )}
          </AnimatePresence>
        </div>

        <div
          className={`${
            mobilePanel === "editor" ? "flex" : "hidden"
          } relative w-full min-w-0 flex-1 flex-col overflow-hidden border-x border-white/[0.05] md:flex`}
        >
          <div className="pointer-events-none absolute right-2 top-2 z-40 flex items-center gap-1.5 sm:right-4 sm:top-3 sm:gap-2">
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                type="button"
                onClick={() => setIsPreviewfullScreen((v) => !v)}
                title={
                  isPreviewfullScreen ? "Exit fullscreen" : "Fullscreen preview"
                }
                className="pointer-events-auto flex items-center justify-center rounded-lg border border-white/10 bg-[#111113]/95 p-1.5 text-zinc-400 shadow-lg shadow-black/40 backdrop-blur hover:text-white sm:p-2"
              >
                {isPreviewfullScreen ? (
                  <Minimize2 size={16} />
                ) : (
                  <Maximize2 size={16} />
                )}
              </motion.div>
            )}
            <div className="pointer-events-auto flex items-center gap-0.5 rounded-lg border border-white/10 bg-[#111113]/95 p-1 shadow-lg shadow-black/40 backdrop-blur">
              <button
                type="button"
                onClick={() => {
                  setShowPreview(false);
                  setIsPreviewfullScreen(false);
                }}
                className={`relative flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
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
                className={`relative flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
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

          <div className="flex min-h-0 flex-1 overflow-hidden">
            {showPreview ? 
            <Preview tree={tree} /> 
            : 
            <Editor 
            activeTab={activeTab}
            openTabs={openTabs}
            setOpenTabs={setOpenTabs}
            setActiveTab={setActiveTab}
            />
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectPage;
