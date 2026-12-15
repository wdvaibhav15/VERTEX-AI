// import React, { useEffect, useState } from "react";
// import { FiMoon } from "react-icons/fi";
// import { IoIosSunny } from "react-icons/io";
// import { useDispatch, useSelector } from "react-redux";
// import { IoChevronDown } from "react-icons/io5";
// import { IoMdLogOut } from "react-icons/io";
// import { logout } from "../apiCalls/Logout.js";
// import { setUserData } from "../redux/userSlice.js";
// function NavBar() {
//   const [isDark, setIsDark] = useState(true);
//   const [meneOpen, setMeneOpen] = useState(false);
//   const dispatch = useDispatch();
//   const userData = useSelector((state) => state.user?.userData?.user);
//   const name = userData?.name || "Guest";
//   const initials = name
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean)
//     .map((word) => word[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

//   const handleLogout = async () => {
//     await logout();
//     dispatch(setUserData(null));
//   };

//   useEffect(() => {
//     if (typeof window !== "undefined") return;
//     const theme = window.localStorage.getItem("theme");
//     const dark = theme ? theme === "dark" : true;
//     document.documentElement.classList.toggle("dark", dark);
//     setIsDark(dark);
//   }, []);

//   const toggleTheme = () => {
//     const next = !isDark;
//     setIsDark(next);
//     document.documentElement.classList.toggle("dark", next);
//     window.localStorage.setItem("theme", next ? "dark" : "light");
//   };

//   return (
//     <div className="w-full h-16 bg-slate-100 dark:bg-white/[0.03] backdrop-blur-xl border-b border-slate-200/70 dark:border-white/[0.07] flex items-center justify-between px-6 gap-5 font-sans transition-colors duration-300">
//       <div className="flex items-center gap-2 shrink-0">
//         <span className="text-slate-900 dark:text-white font-bold text-[17px] tracking-tight">
//           VertexAI
//         </span>
//       </div>

//       <div className="flex items-center gap-2 shrink-0">
//         <button
//           onClick={toggleTheme}
//           className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors duration-150"
//         >
//           {isDark ? (
//             <FiMoon className="w-5 h-5" />
//           ) : (
//             <IoIosSunny className="w-5 h-5" />
//           )}
//         </button>

//         <div className="relative ml-1">
//           <button
//             onClick={() => setMeneOpen(!meneOpen)}
//             className="flex items-center gap-2 pl-1.5 pr-2 h-10 rounded-lg hover:bg-slate-200 dark:hover:bg-white/[0.06] transition-colors duration-150"
//           >
//             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-white flex items-center justify-center overflow-hidden ring-1 ring-black/5 dark:ring-white/20">
//               <span className="text-[12px] font-semibold text-white dark:text-slate-900">
//                 {initials}
//               </span>
//             </div>
//             <span className="text-[13.5px] font-medium text-slate-700 dark:text-slate-200 hidden sm:inline">
//               {name}
//             </span>
//             <IoChevronDown
//               size={14}
//               className={`text-slate-400 dark:text-slate-500 transition-tranform duration-150 ${meneOpen ? "rotate-180" : ""}`}
//             />
//           </button>

//           {/* popup */}
//           {meneOpen && (
//             <div className="absolute right-0 mt-2 w-52 bg-white/95 dark:bg-[#12121c]/95 backdrop-blur-xl border border-slate-200 dark:border-white.[0.08] rounded-xl shadow-xl py-1.5 z-50 animate-[fadenIn_0.2s_ease-out]">
//               <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-white/[0.06] flex items-center gap-2.5">
//                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-700 dark:to-white flex items-center justify-center overflow-hidden ring-1 ring-black/5 dark:ring-white/20">
//                   <span className="text-[12px] font-semibold text-white dark:text-slate-900">
//                     {initials}
//                   </span>
//                 </div>
//                 <div className="min-w-0">
//                   <p className="text-[13px] font-medium text-slate-800 dark:text-slate-200 truncate">
//                     {name}
//                   </p>
//                   <p className="text-[11px] text-slate-400 dark:text-slate-300 truncate">
//                     {userData.email}
//                   </p>
//                 </div>
//               </div>
//               <button
//                 onClick={handleLogout}
//                 type="button"
//                 className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
//                   text-[13px] font-medium text-red-500 dark:text-red-400
//                   hover:bg-red-50 dark:hover:bg-red-500/10
//                   hover:text-red-600 dark:hover:text-red-300
//                   transition-all duration-200 group"
//               >
//                 <IoMdLogOut
//                   size={18}
//                   className="group-hover:translate-x-0.5 transition-transform duration-200"
//                 />
//                 <span>Logout</span>
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default NavBar;
import React, { useEffect, useState } from "react";
import { FiMoon } from "react-icons/fi";
import { IoIosSunny } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { IoChevronDown } from "react-icons/io5";
import { IoMdLogOut } from "react-icons/io";
import { logout } from "../apiCalls/Logout.js";
import { setUserData } from "../redux/userSlice.js";

function NavBar() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user?.userData?.user);
  const name = userData?.name || "Guest";
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    await logout();
    dispatch(setUserData(null));
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const theme = window.localStorage.getItem("theme");
    const dark = theme ? theme === "dark" : true;
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", next ? "dark" : "light");
    }
  };

  return (
    <div className="flex h-14 w-full shrink-0 items-center justify-between gap-3 border-b border-slate-200/70 bg-slate-100 px-3 font-sans backdrop-blur-xl transition-colors duration-300 sm:h-16 sm:gap-5 sm:px-6 dark:border-white/[0.07] dark:bg-white/[0.03]">
      <div className="flex min-w-0 items-center gap-2 shrink-0">
        <span className="truncate text-[16px] font-bold tracking-tight text-slate-900 sm:text-[17px] dark:text-white">
          VertexAI
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors duration-150 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
        >
          {isDark ? (
            <FiMoon className="h-5 w-5" />
          ) : (
            <IoIosSunny className="h-5 w-5" />
          )}
        </button>

        <div className="relative ml-0.5 sm:ml-1">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg pl-1 pr-1.5 transition-colors duration-150 hover:bg-slate-200 sm:h-10 sm:gap-2 sm:pl-1.5 sm:pr-2 dark:hover:bg-white/[0.06]"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-slate-600 to-slate-700 ring-1 ring-black/5 dark:from-slate-700 dark:to-white dark:ring-white/20">
              <span className="text-[12px] font-semibold text-white dark:text-slate-900">
                {initials}
              </span>
            </div>
            <span className="hidden max-w-[140px] truncate text-[13.5px] font-medium text-slate-700 sm:inline dark:text-slate-200">
              {name}
            </span>
            <IoChevronDown
              size={14}
              className={`text-slate-400 transition-transform duration-150 dark:text-slate-500 ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-50 mt-2 w-56 max-w-[calc(100vw-1.5rem)] rounded-xl border border-slate-200 bg-white/95 py-1.5 shadow-xl backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#12121c]/95">
              <div className="flex items-center gap-2.5 border-b border-slate-100 px-3.5 py-2.5 dark:border-white/[0.06]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-slate-600 to-slate-700 ring-1 ring-black/5 dark:from-slate-700 dark:to-white dark:ring-white/20">
                  <span className="text-[12px] font-semibold text-white dark:text-slate-900">
                    {initials}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-slate-800 dark:text-slate-200">
                    {name}
                  </p>
                  {userData?.email && (
                    <p className="truncate text-[11px] text-slate-400 dark:text-slate-300">
                      {userData.email}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="group flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-red-500 transition-all duration-200 hover:bg-red-50 hover:text-red-600 dark:text-red-400 dark:hover:bg-red-500/10 dark:hover:text-red-300"
              >
                <IoMdLogOut
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NavBar;