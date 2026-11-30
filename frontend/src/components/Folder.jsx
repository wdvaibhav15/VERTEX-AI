import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronRight,
  FilePlus,
  FolderClosed,
  FolderOpen,
  FolderPlus,
  FolderPlusIcon,
} from "lucide-react";
import { getFolderColor } from "../utils/customizeIcon";
import { createFile, createFolder } from "../apiCalls/file";
import {createPortal} from "react-dom"
function Folder({ projectId, reloadTree, node }) {
  const [open, setOpen] = useState(false);
  const folderColor = getFolderColor(node.name);
  const [folderName, setFolderName] = useState("");
  const [fileName, setFileName] = useState("");
  const [creatingFolderIn, setCreatingFolderIn] = useState(null);
  const [creatingFileIn, setCreatingFileIn] = useState(null);
  const [menu, setMenu] = useState(null);

  // create folder
  const handleCreateFolder = async () => {
    await createFolder({
      projectId,
      name: folderName,
      parentId: node?._id,
    });
    await reloadTree();
  };
  // create file
  const handleCreateFile = async () => {
    await createFile({
      projectId,
      name: fileName,
      parentId: node?._id,
    });
    await reloadTree();
  };

  // new file or folder
  const handleNewfolder = (folder) => {
    setCreatingFolderIn(folder._id);
    setCreatingFileIn(null);
  };
  const handleNewFile = (folder) => {
    setCreatingFileIn(folder._id);
    setCreatingFolderIn(null);
  };
  return (
    <div className="relative">
      <motion.div
        onContextMenu={(e) => {
          e.preventDefault();
          setMenu({ x: e.clientX, y: e.clientY });
        }}
        whileHover={{ x: 2 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="group flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.05]"
      >
        <div
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5"
          onClick={() => setOpen((prev) => !prev)}
        >
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="shrink-0"
          >
            <ChevronRight size={14} className="text-zinc-500" />
          </motion.div>
          {open ? (
            <FolderOpen size={16} className={`shrink-0 ${folderColor}`} />
          ) : (
            <FolderClosed size={16} className={`shrink-0 ${folderColor}`} />
          )}
          <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
            {node?.name}
          </span>
        </div>
        <div className="hidden items-center gap-0.5 group-hover:flex">
          {/* file creation */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="text-amber-500 rounded-md p-1  hover:bg-white/10 hover:text-yellow-500"
            onClick={(e) => {
              e.stopPropagation();
              handleNewFile(node);
              setOpen(true);
            }}
          >
            <FilePlus size={13} />
          </motion.button>
          {/* folder creation */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="text-blue-500 rounded-md p-1  hover:bg-white/10 hover:text-blue-500"
            onClick={(e) => {
              e.stopPropagation();
              handleNewfolder(node);
              setOpen(true);
            }}
          >
            <FolderPlusIcon size={13} />
          </motion.button>
        </div>
      </motion.div>
      
        {menu && 
            createPortal(
          <>
            <motion.div
              className="fixed inset-0 z-40"
              onClick={() => setMenu(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="fixed z-50 w-52 rounded-xl border border-white/[0.08] bg-[#17171a]/95 py-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
              style={{ left: menu.x, top: menu.y }}
              onClick={(e) => e.stopPropagation()}
            >
                <button>
                    
                </button>

            </motion.div>
          </>, document.body
        )}
      
    </div>
  );
}

export default Folder;
