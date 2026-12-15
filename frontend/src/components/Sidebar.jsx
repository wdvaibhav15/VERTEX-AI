
// import React from "react";
// import { motion } from "motion/react";
// import { FaFolderOpen } from "react-icons/fa";
// import { PiFolderSimpleStarFill } from "react-icons/pi";
// import { BiSolidZap } from "react-icons/bi";
// function SideBar({ activeSession, setActiveSession }) {
//   const navItems = [
//     {
//       id: "projects",
//       label: "Projects",
//       icon: FaFolderOpen,
//     },
//     {
//       id: "starred",
//       label: "Starred Projects",
//       icon: PiFolderSimpleStarFill,
//     },
//   ];

//   return (
//     <div className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200/70 bg-white/60 px-3 py-5 font-sans backdrop-blur-xl transition-colors duration-300 dark:border-white/[0.06] dark:bg-white/[0.02]">
//       <div className="flex flex-col gap-1">
//         {navItems.map((item) => {
//           const isActive = activeSession === item.id;
//           const Icon = item.icon;

//           return (
//             <motion.div
//               key={item.id}
//               onClick={() => setActiveSession(item.id)}
//               whileTap={{ scale: 0.97 }}
//               whileHover={{ scale: 1.01 }}
//               className={`relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors duration-150 ${
//                 isActive
//                   ? "text-slate-900 dark:text-white"
//                   : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200"
//               }`}
//             >
//               {isActive && (
//                 <motion.div
//                   layoutId="sidebar-active"
//                   className="absolute inset-0 rounded-lg border border-slate-900/10 bg-slate-900/5 dark:border-white/10 dark:bg-white/10"
//                   transition={{
//                     type: "spring",
//                     stiffness: 350,
//                     damping: 30,
//                   }}
//                 />
//               )}

//               <Icon size={17} className="relative z-10 shrink-0" />

//               <span className="relative z-10">
//                 {item.label}
//               </span>
//             </motion.div>
//           );
//         })}
//       </div>

//       <div className="my-4 h-px bg-slate-200/70 dark:bg-white/[0.06]"/>
//       <div className="rounded-xl border border-slate-200/70 bg-white/70 p-3.5 shadow-sm backdrop-blur-xl dark:border-white/[0.07] dark:bg-white/[0.03] dark:shadow-none">
//         <p className="mb-1 text-[12px] font-medium text-slate-700 dark:text-slate-300">UpGrade Plan</p>
//         <p className="mb-3 text-[11.5px] leading-snug text-slate-400 dark:text-slate-500">Upgrade to Pro for more features</p>
//         <motion.button
//         whileHover={{ scale: 1.01 }}
//         whileTap={{scale:0.97}}
//         className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-opacity duration-150 hover:opacity-90 dark:bg-white dark:text-slate-900"
//         >
//           <BiSolidZap size={13} fill="currentColor" />
//           Upgrade Now
//         </motion.button>
//       </div>
//     </div>
//   );
// }

// export default SideBar;
import React from "react";
import { motion } from "motion/react";
import { FaFolderOpen } from "react-icons/fa";
import { PiFolderSimpleStarFill } from "react-icons/pi";
import { BiSolidZap } from "react-icons/bi";

function SideBar({ activeSession, setActiveSession }) {
  const navItems = [
    {
      id: "projects",
      label: "Projects",
      icon: FaFolderOpen,
    },
    {
      id: "starred",
      label: "Starred Projects",
      icon: PiFolderSimpleStarFill,
    },
  ];

  return (
    <div className="flex h-full w-48 shrink-0 flex-col border-r border-slate-200/70 bg-white/60 px-2.5 py-4 font-sans backdrop-blur-xl transition-colors duration-300 sm:w-64 sm:px-3 sm:py-5 dark:border-white/[0.06] dark:bg-white/[0.02]">
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeSession === item.id;
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveSession(item.id)}
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.01 }}
              className={`relative flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium transition-colors duration-150 sm:gap-3 sm:px-3 sm:py-2.5 sm:text-[13.5px] ${
                isActive
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg border border-slate-900/10 bg-slate-900/5 dark:border-white/10 dark:bg-white/10"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />
              )}

              <Icon size={16} className="relative z-10 shrink-0 sm:w-[17px]" />

              <span className="relative z-10 truncate">{item.label}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="my-4 h-px bg-slate-200/70 dark:bg-white/[0.06]" />

      <div className="rounded-xl border border-slate-200/70 bg-white/70 p-3 shadow-sm backdrop-blur-xl sm:p-3.5 dark:border-white/[0.07] dark:bg-white/[0.03] dark:shadow-none">
        <p className="mb-1 text-[12px] font-medium text-slate-700 dark:text-slate-300">
          Upgrade Plan
        </p>
        <p className="mb-3 text-[11px] leading-snug text-slate-400 sm:text-[11.5px] dark:text-slate-500">
          Upgrade to Pro for more features
        </p>
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-slate-900 py-2 text-[12px] font-semibold text-white shadow-sm transition-opacity duration-150 hover:opacity-90 sm:text-[12.5px] dark:bg-white dark:text-slate-900"
        >
          <BiSolidZap size={13} fill="currentColor" />
          <span className="truncate">Upgrade Now</span>
        </motion.button>
      </div>
    </div>
  );
}

export default SideBar;