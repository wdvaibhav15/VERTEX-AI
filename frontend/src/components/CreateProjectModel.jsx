// import React, { useState } from "react";
// import { motion } from "motion/react";
// import { X } from "lucide-react";
// import { createProject } from "../apiCalls/project.Api";
// import { useDispatch, useSelector } from "react-redux";
// import { addNewProjects, setProjects } from "../redux/projectSlice";
// import { createRootFolder } from "../apiCalls/file";

// function CreateProjectModal({ openModal, onClose }) {
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(false);
//   const dispatch = useDispatch();

//   const handleCreateProject = async () => {
//   if (!name.trim()) return;

//   try {
//     setLoading(true);

//     const data = await createProject({
//       name,
//       description,
//     });

//     await createRootFolder({
//       projectId: data.project._id,
//       projectName: data.project.name,
//     });

//     dispatch(addNewProjects(data.project));

//     setName("");
//     setDescription("");
//     onClose();
//   } catch (error) {
//     console.error("Create Project Error:", error);
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <motion.div
//         onClick={onClose}
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.2, ease: "easeOut" }}
//         className="fixed inset-0 bg-black/20 backdrop-blur-sm dark:bg-black/60"
//       />

//       <motion.div
//         initial={{ opacity: 0, y: 10, scale: 0.98 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//         exit={{ opacity: 0, y: 10, scale: 0.98 }}
//         transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
//         className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-black/[0.08] 
//       bg-white/70 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] backdrop-blur-2xl dark:border-white/[0.1] 
//       dark:bg-white/[0.05] dark:shadow-[0_20px_70px_-15px_rgba(0,0,0,0.7)]"
//       >
//         <div className="pointer-events-none absolute inser-x-0 top-0 h-px bg-gredient-to-r from-transparent via-white/90 to-transparent dark:via-white/30" />
//         <div className="flex item-center justify-between border-b border-black/[0.06] px-7 py-6 dark:border-white/[0.08]">
//           <div>
//             <h2 className="text-[17px] font-semibold tracking-tight text-zink-900 dark:text-white">
//               Create Project
//             </h2>
//             <p className="text-xs text-zinc-500 dark:text-zinc-400">
//               Set up a new workspace in seconds
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="rounded-full p-2 text-red-500 transition-colors hover:bg-red-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white"
//           >
//             <X size={18} />
//           </button>
//         </div>
//         <div className="space-y-6 px-7 py-6">
//           <div>
//             <div className="mb-2 block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
//               Project Name
//             </div>

//             <input
//               onChange={(e) => setName(e.target.value)}
//               placeholder="My Awesome Project"
//               autoFocus
//               className="w-full rounded-xl border border-black/[0.08] bg-black/[0.02] px-4 py-3 text-[15px] text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-sky-400/60 focus:bg-white focus:ring-4 focus:ring-sky-400/15 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-white dark:placeholder-zinc-500 dark:focus:bg-white/[0.06] dark:focus:ring-sky-400/..."
//             />
//           </div>

//           <div>
//             <div className="mb-2 block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
//               Description
//             </div>

//             <textarea
//               onChange={(e) => setDescription(e.target.value)}
//               rows={4}
//               placeholder="What is your project about?"
//               autoFocus
//               className="w-full rounded-xl border border-black/[0.08] bg-black/[0.02] px-4 py-3 text-[15px] text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-sky-400/60 focus:bg-white focus:ring-4 focus:ring-sky-400/15 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-white dark:placeholder-zinc-500 dark:focus:bg-white/[0.06] dark:focus:ring-sky-400/..."
//             />
//           </div>
//         </div>
//         <div className="flex justify-end gap-3 border-t border-black/[0.06] px-7 py-5 dark:border-white/[0.08]">
//           <button
//             onClick={onClose}
//             className="rounded-xl border border-black/[0.08] bg-black/[0.02] px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-black/[0.05] hover:text-zinc-900 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handleCreateProject}
//             className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_8px_24px_-8px_rgba(0,0,0,0.4)] transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
//           >
//             {loading ? "Creating..." : "Create Project"}
//           </button>
//         </div>
//       </motion.div>

//       <div className="pointer-event-none absolute -z-10 h-[460px] w-[460px] rounded-full bg-sky-300/20 blue-[130px] dark:bg-sky-500/8" />
//     </div>
//   );
// }

// export default CreateProjectModal;
import React, { useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { createProject } from "../apiCalls/project.Api";
import { useDispatch } from "react-redux";
import { addNewProjects } from "../redux/projectSlice";
import { createRootFolder } from "../apiCalls/file";

function CreateProjectModal({ onClose }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleCreateProject = async (e) => {
    e?.preventDefault();
    if (!name.trim() || loading) return;

    try {
      setLoading(true);

      const data = await createProject({
        name: name.trim(),
        description: description.trim(),
      });

      await createRootFolder({
        projectId: data.project._id,
        projectName: data.project.name,
      });

      dispatch(addNewProjects(data.project));

      setName("");
      setDescription("");
      onClose?.();
    } catch (error) {
      console.error("Create Project Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="fixed inset-0 bg-black/20 backdrop-blur-sm dark:bg-black/60"
      />

      <motion.form
        onSubmit={handleCreateProject}
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[24px] border border-black/[0.08] bg-white/85 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:rounded-[28px] dark:border-white/[0.1] dark:bg-[#111115]/90 dark:shadow-[0_20px_70px_-15px_rgba(0,0,0,0.7)]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-white/30" />

        <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-4 sm:px-7 sm:py-6 dark:border-white/[0.08]">
          <div className="min-w-0">
            <h2 className="truncate text-[17px] font-semibold tracking-tight text-zinc-900 dark:text-white">
              Create Project
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Set up a new workspace in seconds
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="shrink-0 cursor-pointer rounded-full p-2 text-zinc-500 transition-colors hover:bg-black/[0.05] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5 sm:space-y-6 sm:px-7 sm:py-6">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Project Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Awesome Project"
              autoFocus
              className="w-full rounded-xl border border-black/[0.08] bg-black/[0.02] px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-sky-400/60 focus:bg-white focus:ring-4 focus:ring-sky-400/15 sm:px-4 sm:py-3 sm:text-[15px] dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-white dark:placeholder-zinc-500 dark:focus:bg-white/[0.06] dark:focus:ring-sky-400/15"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="What is your project about?"
              className="w-full resize-y rounded-xl border border-black/[0.08] bg-black/[0.02] px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-sky-400/60 focus:bg-white focus:ring-4 focus:ring-sky-400/15 sm:rows-4 sm:px-4 sm:py-3 sm:text-[15px] dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-white dark:placeholder-zinc-500 dark:focus:bg-white/[0.06] dark:focus:ring-sky-400/15"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-black/[0.06] px-5 py-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-7 sm:py-5 dark:border-white/[0.08]">
          <button
            type="button"
            onClick={onClose}
            className="w-full cursor-pointer rounded-xl border border-black/[0.08] bg-black/[0.02] px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-black/[0.05] hover:text-zinc-900 sm:w-auto dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full cursor-pointer rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_8px_24px_-8px_rgba(0,0,0,0.4)] transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}

export default CreateProjectModal;