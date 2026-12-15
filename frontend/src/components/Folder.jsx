// import React, { useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import {
//   ChevronRight,
//   FilePlus2,
//   FolderPlusIcon,
//   Pencil,
//   Trash,
// } from "lucide-react";
// import { getFileIcon, getFolderIcon } from "../utils/customizeIcon.jsx";
// import {
//   createFile,
//   createFolder,
//   deleteFile,
//   updateFile,
// } from "../apiCalls/file";
// import { createPortal } from "react-dom";

// function Folder({ projectId, tree, reloadTree, node, onRename, onDelete, openFile }) {
//   const [open, setOpen] = useState(false);
//   const [folderName, setFolderName] = useState("");
//   const [fileName, setFileName] = useState("");
//   const [creatingFolderIn, setCreatingFolderIn] = useState(null);
//   const [creatingFileIn, setCreatingFileIn] = useState(null);
//   const [renamingId, setRenamingId] = useState(null);
//   const [renameValue, setRenameValue] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [menu, setMenu] = useState(null);
//   const isRoot = !node?.parentId || Boolean(node?.isRoot);
//   const isFile = node?.type?.toLowerCase() === "file";
//   const isRenaming = renamingId === node?._id;

//   // start inline rename
//   const handleRename = (targetNode) => {
//     if (!targetNode?._id) return;
//     setCreatingFolderIn(null);
//     setCreatingFileIn(null);
//     setRenamingId(targetNode._id);
//     setRenameValue(targetNode.name || "");
//     if (typeof onRename === "function") {
//       onRename(targetNode);
//     }
//   };

//   // submit inline rename for file or folder
//   const handleConfirmRename = async () => {
//     const trimmed = renameValue.trim();
//     if (!trimmed || !node?._id) {
//       setRenamingId(null);
//       setRenameValue("");
//       return;
//     }

//     if (trimmed === node.name) {
//       setRenamingId(null);
//       setRenameValue("");
//       return;
//     }

//     try {
//       await updateFile({ id: node._id, name: trimmed });
//       setRenamingId(null);
//       setRenameValue("");
//       await reloadTree();
//     } catch (error) {
//       console.error("Rename error:", error);
//     }
//   };

//   // delete file or folder
//   const handleDelete = async (targetNode) => {
//     if (!targetNode?._id || isDeleting) return;

//     try {
//       setIsDeleting(true);
//       await deleteFile(targetNode._id);
//       if (typeof onDelete === "function") {
//         onDelete(targetNode);
//       }
//       await reloadTree();
//     } catch (error) {
//       console.error("Delete error:", error);
//     } finally {
//       setIsDeleting(false);
//     }
//   };

//   // create folder
//   const handleCreateFolder = async () => {
//     const trimmedName = folderName.trim();
//     if (!trimmedName || !projectId) return;

//     try {
//       await createFolder({
//         projectId,
//         name: trimmedName,
//         parentId: node?._id ?? null,
//       });
//       setFolderName("");
//       setCreatingFolderIn(null);
//       setOpen(true);
//       await reloadTree();
//     } catch (error) {
//       console.error("Create folder error:", error);
//     }
//   };

//   // create file
//   const handleCreateFile = async () => {
//     const trimmedName = fileName.trim();
//     if (!trimmedName || !projectId) return;

//     try {
//       const lang = fileName.split(".").pop() || "plaintext";
//       await createFile({
//         projectId,
//         name: trimmedName,
//         parentId: node?._id ?? null,
//         language: lang,
//       });
//       setFileName("");
//       setCreatingFileIn(null);
//       setOpen(true);
//       await reloadTree();
//     } catch (error) {
//       console.error("Create file error:", error);
//     }
//   };

//   // new file or folder
//   const handleNewfolder = (folder) => {
//     setRenamingId(null);
//     setCreatingFolderIn(folder._id);
//     setCreatingFileIn(null);
//     setOpen(true);
//   };

//   const handleNewFile = (folder) => {
//     setRenamingId(null);
//     setCreatingFileIn(folder._id);
//     setCreatingFolderIn(null);
//     setOpen(true);
//   };

//   const renderContextMenu = () =>
//     menu &&
//     createPortal(
//       <>
//         <motion.div
//           className="fixed inset-0 z-40"
//           onClick={() => setMenu(null)}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//         />
//         <motion.div
//           initial={{ opacity: 0, scale: 0.96, y: -6 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.96, y: -6 }}
//           transition={{ duration: 0.14, ease: "easeOut" }}
//           className="fixed z-50 w-52 rounded-xl border border-white/[0.08] bg-[#17171a]/95 py-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
//           style={{ left: menu.x, top: menu.y }}
//           onClick={(e) => e.stopPropagation()}
//         >
//           {!isFile && (
//             <>
//               <button
//                 type="button"
//                 className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
//                 onClick={() => {
//                   setMenu(null);
//                   handleNewfolder(node);
//                 }}
//               >
//                 <FolderPlusIcon size={14} />
//                 <span>New Folder</span>
//               </button>

//               <button
//                 type="button"
//                 className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
//                 onClick={() => {
//                   setMenu(null);
//                   handleNewFile(node);
//                 }}
//               >
//                 <FilePlus2 size={14} />
//                 <span>New File</span>
//               </button>

//               <div className="my-1 h-px bg-white/[0.08]" />
//             </>
//           )}

//           <button
//             type="button"
//             className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
//             onClick={() => {
//               setMenu(null);
//               handleRename(node);
//             }}
//           >
//             <Pencil size={14} />
//             <span>Rename</span>
//           </button>
//         {!isRoot && (
//           <button
//             type="button"
//             disabled={isDeleting}
//             className="mx-1 flex w-[calc(100%-8px)] items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
//             onClick={() => {
//               setMenu(null);
//               handleDelete(node);
//             }}
//           >
//             <Trash size={14} />
//             <span>{isDeleting ? "Deleting..." : "Delete"}</span>
//           </button>)}
//         </motion.div>
//       </>,
//       document.body
//     );

//   const renderRenameInput = () => (
//     <motion.input
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       autoFocus
//       value={renameValue}
//       onClick={(e) => e.stopPropagation()}
//       onFocus={(e) => {
//         const dotIndex = e.target.value.lastIndexOf(".");
//         if (dotIndex > 0) {
//           e.target.setSelectionRange(0, dotIndex);
//         } else {
//           e.target.select();
//         }
//       }}
//       className="min-w-0 flex-1 rounded border border-sky-400/60 bg-[#1e1e24] px-2 py-0.5 text-[13px] text-white outline-none focus:ring-2 focus:ring-sky-400/20"
//       onChange={(e) => setRenameValue(e.target.value)}
//       onKeyDown={(e) => {
//         e.stopPropagation();
//         if (e.key === "Enter") {
//           e.preventDefault();
//           handleConfirmRename();
//         }
//         if (e.key === "Escape") {
//           e.preventDefault();
//           setRenamingId(null);
//           setRenameValue("");
//         }
//       }}
//       onBlur={() => {
//         handleConfirmRename();
//       }}
//     />
//   );

//   const renderCreationInputs = () => (
//     <>
//       {creatingFolderIn === node._id && (
//         <div className="flex items-center gap-1.5 py-1 pl-1">
//           {getFolderIcon(folderName || "folder", false, 15)}
//           <motion.input
//             initial={{ opacity: 0, y: -4 }}
//             animate={{ opacity: 1, y: 0 }}
//             autoFocus
//             value={folderName}
//             placeholder="Folder Name"
//             className="w-full rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
//             onChange={(e) => setFolderName(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 e.preventDefault();
//                 handleCreateFolder();
//               }
//               if (e.key === "Escape") {
//                 setFolderName("");
//                 setCreatingFolderIn(null);
//               }
//             }}
//             onBlur={() => {
//               setFolderName("");
//               setCreatingFolderIn(null);
//             }}
//           />
//         </div>
//       )}

//       {creatingFileIn === node._id && (
//         <div className="flex items-center gap-1.5 py-1 pl-1">
//           {getFileIcon(fileName, 15)}
//           <motion.input
//             initial={{ opacity: 0, y: -4 }}
//             animate={{ opacity: 1, y: 0 }}
//             autoFocus
//             value={fileName}
//             placeholder="File Name"
//             className="w-full rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
//             onChange={(e) => setFileName(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 e.preventDefault();
//                 handleCreateFile();
//               }
//               if (e.key === "Escape") {
//                 setFileName("");
//                 setCreatingFileIn(null);
//               }
//             }}
//             onBlur={() => {
//               setFileName("");
//               setCreatingFileIn(null);
//             }}
//           />
//         </div>
//       )}
//     </>
//   );

//   if (isFile) {
//     return (
//       <div className="relative"
//       >
//         <motion.div
//           onContextMenu={(e) => {
//             e.preventDefault();
//             setMenu({ x: e.clientX, y: e.clientY });
//           }}
//           onClick={() => openFile(node)}
//           whileHover={{ x: 2 }}
//           transition={{ duration: 0.15, ease: "easeOut" }}
//           className="group flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.05]"
//         >
//           <div className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 pl-4">
//             {getFileIcon(isRenaming ? renameValue : node?.name, 16)}
//             {isRenaming ? (
//               renderRenameInput()
//             ) : (
//               <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
//                 {node?.name}
//               </span>
//             )}
//           </div>
//         </motion.div>

//         {renderContextMenu()}
//       </div>
//     );
//   }

//   return (
//     <div className="relative">
//       <motion.div
//         onContextMenu={(e) => {
//           e.preventDefault();
//           setMenu({ x: e.clientX, y: e.clientY });
//         }}
//         whileHover={{ x: 2 }}
//         transition={{ duration: 0.15, ease: "easeOut" }}
//         className="group flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.05]"
//       >
//         <div
//           className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5"
//           onClick={() => {
//             if (!isRenaming) {
//               setOpen((prev) => !prev);
//             }
//           }}
//         >
//           <motion.div
//             animate={{ rotate: open ? 90 : 0 }}
//             transition={{ duration: 0.15, ease: "easeOut" }}
//             className="shrink-0"
//           >
//             <ChevronRight size={14} className="text-zinc-500" />
//           </motion.div>
//           {getFolderIcon(isRenaming ? renameValue : node?.name, open, 16)}
//           {isRenaming ? (
//             renderRenameInput()
//           ) : (
//             <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
//               {node?.name}
//             </span>
//           )}
//         </div>

//         <div className="hidden items-center gap-0.5 group-hover:flex">
//           {/* file creation */}
//           <motion.button
//             type="button"
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.92 }}
//             className="rounded-md p-1 text-amber-500 hover:bg-white/10 hover:text-yellow-500"
//             onClick={(e) => {
//               e.stopPropagation();
//               handleNewFile(node);
//             }}
//           >
//             <FilePlus2 size={13} />
//           </motion.button>

//           {/* folder creation */}
//           <motion.button
//             type="button"
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.92 }}
//             className="rounded-md p-1 text-blue-500 hover:bg-white/10 hover:text-blue-500"
//             onClick={(e) => {
//               e.stopPropagation();
//               handleNewfolder(node);
//             }}
//           >
//             <FolderPlusIcon size={13} />
//           </motion.button>
//         </div>
//       </motion.div>

//       {renderContextMenu()}

//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.16, ease: "easeOut" }}
//             className="ml-5 overflow-hidden border-l border-white/[0.05] pl-1"
//           >
//             {renderCreationInputs()}
//             {/* Nested folders / files go here */}
//             {node.children?.map((child, index) => (
//               <Folder
//                 key={child?._id || `${node?._id}-${child?.name}-${index}`}
//                 projectId={projectId}
//                 reloadTree={reloadTree}
//                 node={child}
//                 tree={tree}
//                 openFile={openFile}
//                 onRename={onRename}
//                 onDelete={onDelete}
//               />
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// export default Folder;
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
import {
  createFile,
  createFolder,
  deleteFile,
  updateFile,
} from "../apiCalls/file";
import { createPortal } from "react-dom";

function Folder({
  projectId,
  tree,
  reloadTree,
  node,
  onRename,
  onDelete,
  openFile,
}) {
  const [open, setOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [fileName, setFileName] = useState("");
  const [creatingFolderIn, setCreatingFolderIn] = useState(null);
  const [creatingFileIn, setCreatingFileIn] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [menu, setMenu] = useState(null);

  const isRoot = !node?.parentId || Boolean(node?.isRoot);
  const isFile = node?.type?.toLowerCase() === "file";
  const isRenaming = renamingId === node?._id;

  const handleRename = (targetNode) => {
    if (!targetNode?._id) return;
    setCreatingFolderIn(null);
    setCreatingFileIn(null);
    setRenamingId(targetNode._id);
    setRenameValue(targetNode.name || "");
    if (typeof onRename === "function") {
      onRename(targetNode);
    }
  };

  const handleConfirmRename = async () => {
    const trimmed = renameValue.trim();
    if (!trimmed || !node?._id || trimmed === node.name) {
      setRenamingId(null);
      setRenameValue("");
      return;
    }

    try {
      await updateFile({ id: node._id, name: trimmed });
      setRenamingId(null);
      setRenameValue("");
      await reloadTree();
    } catch (error) {
      console.error("Rename error:", error);
    }
  };

  const handleDelete = async (targetNode) => {
    if (!targetNode?._id || isDeleting) return;

    try {
      setIsDeleting(true);
      await deleteFile(targetNode._id);
      if (typeof onDelete === "function") {
        onDelete(targetNode);
      }
      await reloadTree();
    } catch (error) {
      console.error("Delete error:", error);
    } finally {
      setIsDeleting(false);
    }
  };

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

  const handleCreateFile = async () => {
    const trimmedName = fileName.trim();
    if (!trimmedName || !projectId) return;

    try {
      const lang = trimmedName.split(".").pop() || "plaintext";
      await createFile({
        projectId,
        name: trimmedName,
        parentId: node?._id ?? null,
        language: lang,
      });
      setFileName("");
      setCreatingFileIn(null);
      setOpen(true);
      await reloadTree();
    } catch (error) {
      console.error("Create file error:", error);
    }
  };

  const handleNewfolder = (folder) => {
    setRenamingId(null);
    setCreatingFolderIn(folder._id);
    setCreatingFileIn(null);
    setOpen(true);
  };

  const handleNewFile = (folder) => {
    setRenamingId(null);
    setCreatingFileIn(folder._id);
    setCreatingFolderIn(null);
    setOpen(true);
  };

  const clampedMenuPosition = () => {
    if (!menu || typeof window === "undefined") return { left: 0, top: 0 };
    const menuWidth = 208;
    const menuHeight = 160;
    return {
      left: Math.min(menu.x, Math.max(8, window.innerWidth - menuWidth - 8)),
      top: Math.min(menu.y, Math.max(8, window.innerHeight - menuHeight - 8)),
    };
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
          style={clampedMenuPosition()}
          onClick={(e) => e.stopPropagation()}
        >
          {!isFile && (
            <>
              <button
                type="button"
                className="mx-1 flex w-[calc(100%-8px)] cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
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
                className="mx-1 flex w-[calc(100%-8px)] cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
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
            className="mx-1 flex w-[calc(100%-8px)] cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            onClick={() => {
              setMenu(null);
              handleRename(node);
            }}
          >
            <Pencil size={14} />
            <span>Rename</span>
          </button>

          {!isRoot && (
            <button
              type="button"
              disabled={isDeleting}
              className="mx-1 flex w-[calc(100%-8px)] cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
              onClick={() => {
                setMenu(null);
                handleDelete(node);
              }}
            >
              <Trash size={14} />
              <span>{isDeleting ? "Deleting..." : "Delete"}</span>
            </button>
          )}
        </motion.div>
      </>,
      document.body
    );

  const renderRenameInput = () => (
    <motion.input
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      autoFocus
      value={renameValue}
      onClick={(e) => e.stopPropagation()}
      onFocus={(e) => {
        const dotIndex = e.target.value.lastIndexOf(".");
        if (dotIndex > 0) {
          e.target.setSelectionRange(0, dotIndex);
        } else {
          e.target.select();
        }
      }}
      className="min-w-0 flex-1 rounded border border-sky-400/60 bg-[#1e1e24] px-2 py-0.5 text-[13px] text-white outline-none focus:ring-2 focus:ring-sky-400/20"
      onChange={(e) => setRenameValue(e.target.value)}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === "Enter") {
          e.preventDefault();
          handleConfirmRename();
        }
        if (e.key === "Escape") {
          e.preventDefault();
          setRenamingId(null);
          setRenameValue("");
        }
      }}
      onBlur={handleConfirmRename}
    />
  );

  const renderCreationInputs = () => (
    <>
      {creatingFolderIn === node._id && (
        <div className="flex items-center gap-1.5 py-1 pl-1 pr-1">
          {getFolderIcon(folderName || "folder", false, 15)}
          <motion.input
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            autoFocus
            value={folderName}
            placeholder="Folder Name"
            className="min-w-0 w-full rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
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
          />
        </div>
      )}

      {creatingFileIn === node._id && (
        <div className="flex items-center gap-1.5 py-1 pl-1 pr-1">
          {getFileIcon(fileName, 15)}
          <motion.input
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            autoFocus
            value={fileName}
            placeholder="File Name"
            className="min-w-0 w-full rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white placeholder-zinc-500 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/15"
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
          onClick={() => openFile(node)}
          whileHover={{ x: 2 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="group flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.05]"
        >
          <div className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 pl-3 sm:pl-4">
            {getFileIcon(isRenaming ? renameValue : node?.name, 16)}
            {isRenaming ? (
              renderRenameInput()
            ) : (
              <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
                {node?.name}
              </span>
            )}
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
        className="group flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.05]"
      >
        <div
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5"
          onClick={() => {
            if (!isRenaming) {
              setOpen((prev) => !prev);
            }
          }}
        >
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="shrink-0"
          >
            <ChevronRight size={14} className="text-zinc-500" />
          </motion.div>
          {getFolderIcon(isRenaming ? renameValue : node?.name, open, 16)}
          {isRenaming ? (
            renderRenameInput()
          ) : (
            <span className="truncate text-[13px] text-zinc-300 transition-colors group-hover:text-white">
              {node?.name}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:hidden sm:group-hover:flex">
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            aria-label="New file"
            className="cursor-pointer rounded-md p-1 text-amber-500 hover:bg-white/10 hover:text-yellow-500"
            onClick={(e) => {
              e.stopPropagation();
              handleNewFile(node);
            }}
          >
            <FilePlus2 size={13} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            aria-label="New folder"
            className="cursor-pointer rounded-md p-1 text-blue-500 hover:bg-white/10 hover:text-blue-500"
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
            className="ml-3 overflow-hidden border-l border-white/[0.05] pl-1 sm:ml-5"
          >
            {renderCreationInputs()}
            {node.children?.map((child, index) => (
              <Folder
                key={child?._id || `${node?._id}-${child?.name}-${index}`}
                projectId={projectId}
                reloadTree={reloadTree}
                node={child}
                tree={tree}
                openFile={openFile}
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