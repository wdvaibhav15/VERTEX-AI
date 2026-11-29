import React, { useState } from "react";
import { motion } from "motion/react";
import { Star, Trash2 } from "lucide-react";
import { deleteProject, toggleStar } from "../apiCalls/project.Api.js";
import { useDispatch } from "react-redux";
import { setCurrentproject, setDeleteProject, startProject } from "../redux/projectSlice.js";
import { useNavigate } from "react-router-dom";


function ProjectCard({ project }) {
  const [loadingStar, setLoadingStar] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const dispatch = useDispatch();
  const [ confirmDelete, setConfirmDelete ] = useState(false);
  const navigate = useNavigate();
  const handleToggleStar = async () => {
    setLoadingStar(true);
    await toggleStar(project?._id);
    setLoadingStar(false);
    dispatch(startProject(project?._id));
  };

  const deleteStarProject = async () => {
    
    await deleteProject(project?._id);
  };

  const handleDelete = async () => {
    setLoadingDelete(true);
    await deleteProject(project?._id);
    dispatch(setDeleteProject(project?._id));
    setLoadingDelete(false);
  }
  return (
    <motion.div
      
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 0.97 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="group relative cursor-pointer rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:border-white/[0.07] dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/[0.14] dark:hover:bg-white/[0.045]"
    >
      <motion.div
        whileTap={{
          scale: 0.9,
        }}
        disabled={loadingStar}
        onClick={handleToggleStar}
        className={`absolute right-4 top-4 rounded-md p-1 transition-opacity hover:text-amber-400 ${
          project.starred
            ? "opacity-100 text-amber-400"
            : "opacity-0 text-zinc-300 group-hover:opacity-100 dark:text-zinc-600"
        } ${loadingStar ? "cursor-wait opacity-60" : ""}`}
      >
        <Star size={15} className={project.starred ? "fill-amber-400 text-amber-400" : ""} />
      </motion.div>
      <h3 className="mb-1.5 truncate pr-6 text-[14px] font-semibold tracking-tight text-zinc-900 dark:text-white">{project.name}</h3>
      <p  className="line-clamp-2 min-h-[2.5em] text-[12.5px] leading-snug text-zinc-500 dark:text-zinc-400">{project.description || "No description"}</p>

      <div className="mt-4 flex items-center justify-end border-t border-black/[0.05] pt-3 dark:border-white/[0.06]">
          {confirmDelete ? (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center ga-2 text-red-500"
            >
              <button
              onClick={()=>setConfirmDelete(false)}
              className="rounded-md px-2 py-1 text-[11px] text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
              >Cancel</button>
              <button
              disabled={loadingDelete} 
              onClick={handleDelete}
              className="rounded-md bg-red-500/10 px-2 py-1 text-[11px] font-medium text-red-500 hover:bg-red-500/20 dark:text-red-400 disabled:cursor-wait disabled:opacity-50"
              >Yes!</button>
            </motion.button>
          ) : (
            <div className="flex justify-between w-full">
              <p 
              onClick={()=>{
                dispatch(setCurrentproject(project))
                navigate(`/project/${project._id}`)}}
              className="text-black dark:text-amber-400 font-medium cursor-pointer">View</p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e)=>setConfirmDelete(true)}
              className="flex items-center ga-1 rounded-md px-1.5 py-1 text-[11px] text-zinc-300 opacity-0 transition-opacity hover: text-red-500 group-hover:opacity-100 dark:text-zinc-600 dark:hover:text-red-400"
            >
              
              <Trash2 size={15} />
            </motion.button>
            </div>
          )}
      </div>
    </motion.div>
  );
}

export default ProjectCard;
