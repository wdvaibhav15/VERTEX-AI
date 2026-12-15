// import React, { useState } from "react";
// import { motion } from "motion/react";
// import { TerminalSquare, X } from "lucide-react";
// import { useSelector } from "react-redux";
// import Terminal from "./Terminal.jsx";

// const BottomPanel = ({ projectId: propProjectId, onClose }) => {
//   const [activeTab, setActiveTab] = useState("terminal");

//   const { currentProject } = useSelector((state) => state.project);
//   const { userData } = useSelector((state) => state.user);

//   const projectDetails = currentProject?.project ?? currentProject;
//   const projectId = projectDetails?._id ?? propProjectId;
//   const userId = projectDetails?.owner ?? userData?.user?._id;
  
//   return (
//     <motion.div
//       key="vscode-bottom-panel"
//       initial={{ height: 0, opacity: 0 }}
//       animate={{ height: 256, opacity: 1 }}
//       exit={{ height: 0, opacity: 0 }}
//       transition={{ duration: 0.2, ease: "easeOut" }}
//       className="flex w-full shrink-0 flex-col overflow-hidden border-t border-white/[0.08] bg-[#0d0d0f] text-zinc-300"
//     >
//       {/* Header bar */}
//       <div className="flex h-9 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#111113] px-3">
//         <button
//           type="button"
//           onClick={() => setActiveTab("terminal")}
//           className={`flex h-full items-center gap-2 border-b-2 px-1 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
//             activeTab === "terminal"
//               ? "border-zinc-200 text-zinc-100"
//               : "border-transparent text-zinc-400 hover:text-zinc-200"
//           }`}
//         >
//           <TerminalSquare className="h-3.5 w-3.5 text-zinc-400" />
//           <span>TERMINAL</span>
//         </button>

//         {onClose && (
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close terminal panel"
//             className="rounded p-1 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
//           >
//             <X className="h-3.5 w-3.5" />
//           </button>
//         )}
//       </div>

//       {/* Terminal body */}
//       <div className="min-h-0 flex-1 bg-[#0d0d0f]">
//         <Terminal projectId={projectId} userId={userId} />
//       </div>
//     </motion.div>
//   );
// };

// export default BottomPanel;
import React, { useState } from "react";
import { motion } from "motion/react";
import { TerminalSquare, X } from "lucide-react";
import { useSelector } from "react-redux";
import Terminal from "./Terminal.jsx";

const BottomPanel = ({ projectId: propProjectId, onClose }) => {
  const [activeTab, setActiveTab] = useState("terminal");

  const { currentProject } = useSelector((state) => state.project);
  const { userData } = useSelector((state) => state.user);

  const projectDetails = currentProject?.project ?? currentProject;
  const projectId = projectDetails?._id ?? propProjectId;
  const userId = projectDetails?.owner ?? userData?.user?._id;

  return (
    <motion.div
      key="vscode-bottom-panel"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 224, opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex max-h-[45dvh] w-full shrink-0 flex-col overflow-hidden border-t border-white/[0.08] bg-[#0d0d0f] text-zinc-300 sm:h-64"
    >
      {/* Header bar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#111113] px-2.5 sm:px-3">
        <button
          type="button"
          onClick={() => setActiveTab("terminal")}
          className={`flex h-full cursor-pointer items-center gap-2 border-b-2 px-1 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
            activeTab === "terminal"
              ? "border-zinc-200 text-zinc-100"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <TerminalSquare className="h-3.5 w-3.5 text-zinc-400" />
          <span>TERMINAL</span>
        </button>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal panel"
            className="cursor-pointer rounded p-1 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Terminal body */}
      <div className="min-h-0 flex-1 bg-[#0d0d0f]">
        <Terminal projectId={projectId} userId={userId} />
      </div>
    </motion.div>
  );
};

export default BottomPanel;