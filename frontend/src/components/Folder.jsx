import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronRight, FilePlus, FolderClosed, FolderOpen, FolderPlus, FolderPlusIcon } from "lucide-react";
import { getFolderColor } from "../utils/customizeIcon";
import { createFile, createFolder } from "../apiCalls/file";

function Folder({ projectId, reloadTree, node }) {
  const [open, setOpen] = useState(false);
  const folderColor = getFolderColor(node.name);
  const [folderName, setFolderName] = useState("");
  const [fileName, setFileName] = useState("");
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
  return (
    <div className="relative">
      <motion.div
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
              setOpen(true);
            }}
          >
            <FolderPlusIcon size={13} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

export default Folder;
