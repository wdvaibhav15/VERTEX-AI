
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronRight,
  FilePlus2,
  FolderPlusIcon,
  Pencil,
  Trash,
} from "lucide-react";
import { getFileIcon, getFolderIcon } from "../utils/customizeIcon.jsx";
import { createFile, createFolder } from "../apiCalls/file";
import { createPortal } from "react-dom";

function Folder({ projectId, tree, reloadTree, node, onRename, onDelete }) {
  const [open, setOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [fileName, setFileName] = useState("");
  const [creatingFolderIn, setCreatingFolderIn] = useState(null);
  const [creatingFileIn, setCreatingFileIn] = useState(null);
  const [menu, setMenu] = useState(null);

  const isFile = node?.type?.toLowerCase() === "file";

  const handleRename = (targetNode) => {
    if (typeof onRename === "function") {
      onRename(targetNode);
    }
  };

  const handleDelete = (targetNode) => {
    if (typeof onDelete === "function") {
      onDelete(targetNode);
    }
  };

  // create folder
  const handleCreateFolder = async () => {
    const trimmedName = folderName.trim();
    if (!trimmedName || !projectId) return;

    try {
      await createFolder({
        projectId,
        name: trimmedName,
        parentId: node?._id ?? null,
      });
      setFolderName("");
      setCreatingFolderIn(null);
      setOpen(true);
      await reloadTree();
    } catch (error) {
      console.error("Create folder error:", error);
    }
  };

  // create file
  const handleCreateFile = async () => {
    const trimmedName = fileName.trim();
    if (!trimmedName || !projectId) return;

    try {
      await createFile({
        projectId,
        name: trimmedName,
        parentId: node?._id ?? null,
      });
      setFileName("");
      setCreatingFileIn(null);
      setOpen(true);
      await reloadTree();
    } catch (error) {
      console.error("Create file error:", error);
    }
  };

  // new file or folder
  const handleNewfolder = (folder) => {
    setCreatingFolderIn(folder._id);
    setCreatingFileIn(null);
    setOpen(true);
  };

  const handleNewFile = (folder) => {
    setCreatingFileIn(folder._id);
    setCreatingFolderIn(null);
    setOpen(true);
  };

  const renderContextMenu = () =>
    menu &&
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
          {!isFile && (
            <>
              <button
                type="button"
                className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                onClick={() => {
                  setMenu(null);
                  handleNewfolder(node);
                }}
              >
                <FolderPlusIcon size={14} />
                <span>New Folder</span>
              </button>

              <button
                type="button"
                className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                onClick={() => {
                  setMenu(null);
                  handleNewFile(node);
                }}
              >
                <FilePlus2 size={14} />
                <span>New File</span>
              </button>

              <div className="my-1 h-px bg-white/[0.08]" />
            </>
          )}

          <button
            type="button"
            className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            onClick={() => {
              setMenu(null);
              handleRename(node);
            }}
          >
            <Pencil size={14} />
            <span>Rename</span>
          </button>

          <button
            type="button"
            className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            onClick={() => {
              setMenu(null);
              handleDelete(node);
            }}
          >
            <Trash size={14} />
            <span>Delete</span>
          </button>
        </motion.div>
      </>,
      document.body
    );

  const renderCreationInputs = () => (
    <>
      {creatingFolderIn === node._id && (
        <div className="flex items-center gap-1.5 py-1 pl-1">
          {getFolderIcon(folderName || "folder", false, 15)}
          <motion.input
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            autoFocus
            value={folderName}
            placeholder="Folder Name"
            className="w-full rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
            onChange={(e) => setFolderName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleCreateFolder();
              }
              if (e.key === "Escape") {
                setFolderName("");
                setCreatingFolderIn(null);
              }
            }}
            onBlur={() => {
              setFolderName("");
              setCreatingFolderIn(null);
            }}
          />
        </div>
      )}

      {creatingFileIn === node._id && (
        <div className="flex items-center gap-1.5 py-1 pl-1">
          {getFileIcon(fileName, 15)}
          <motion.input
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            autoFocus
            value={fileName}
            placeholder="File Name"
            className="w-full rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
            onChange={(e) => setFileName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleCreateFile();
              }
              if (e.key === "Escape") {
                setFileName("");
                setCreatingFileIn(null);
              }
            }}
            onBlur={() => {
              setFileName("");
              setCreatingFileIn(null);
            }}
          />
        </div>
      )}
    </>
  );

  if (isFile) {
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
          <div className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 pl-4">
            {getFileIcon(node?.name, 15)}
            <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
              {node?.name}
            </span>
          </div>
        </motion.div>

        {renderContextMenu()}
      </div>
    );
  }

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
          {getFolderIcon(node?.name, open, 16)}
          <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
            {node?.name}
          </span>
        </div>

        <div className="hidden items-center gap-0.5 group-hover:flex">
          {/* file creation */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="rounded-md p-1 text-amber-500 hover:bg-white/10 hover:text-yellow-500"
            onClick={(e) => {
              e.stopPropagation();
              handleNewFile(node);
            }}
          >
            <FilePlus2 size={13} />
          </motion.button>

          {/* folder creation */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="rounded-md p-1 text-blue-500 hover:bg-white/10 hover:text-blue-500"
            onClick={(e) => {
              e.stopPropagation();
              handleNewfolder(node);
            }}
          >
            <FolderPlusIcon size={13} />
          </motion.button>
        </div>
      </motion.div>

      {renderContextMenu()}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="ml-5 overflow-hidden border-l border-white/[0.05] pl-1"
          >
            {renderCreationInputs()}
            {/* Nested folders / files go here */}
            {node.children?.map((child, index) => (
              <Folder
                key={child?._id || `${node?._id}-${child?.name}-${index}`}
                projectId={projectId}
                reloadTree={reloadTree}
                node={child}
                tree={tree}
                onRename={onRename}
                onDelete={onDelete}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Folder;