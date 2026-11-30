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
import { TreeDeciduous } from "lucide-react";

function ProjectPage() {
  const { id } = useParams();
  const [showExplorer, setShowExplorer] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [tree, setTree] = useState([]);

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

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#0a0a0c]">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-sky-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-violet-500/10 blur-[140px]" />
      <TopBar showPreview={showPreview} setShowPreview={setShowPreview} />
      <div className="flex flex-1 overflow-hidden">
        <ActivityBar
          showExplorer={showExplorer}
          setShowExplorer={setShowExplorer}
          showAIChat={showAIChat}
          setShowAIChat={setShowAIChat}
          showTerminal={showTerminal}
          setShowTerminal={setShowTerminal}
        />
        <AnimatePresence initial={false}>
          {showExplorer && (
            <Explorer projectId={id} tree={tree} reloadTree={loadTree} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ProjectPage;
