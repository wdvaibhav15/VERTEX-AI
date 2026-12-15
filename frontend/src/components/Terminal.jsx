// import React, { useEffect, useRef, useState } from "react";
// import { Terminal as XTerminal } from "@xterm/xterm";
// import "@xterm/xterm/css/xterm.css";
// import { FitAddon } from "@xterm/addon-fit";
// import { io } from "socket.io-client";
// import { Eraser } from "lucide-react";

// const Terminal = ({ projectId, userId }) => {
//   const containerRef = useRef(null);
//   const terminalRef = useRef(null);
//   const [connected, setConnected] = useState(false);

//   useEffect(() => {
//     if (!projectId || !userId || !containerRef.current) return;
//     console.log("projectId:", projectId, "userId:", userId);

//     const terminal = new XTerminal({
//       cursorBlink: true,
//       cursorStyle: "block",
//       fontSize: 13,
//       fontFamily: "Menlo, Monaco, Consolas, monospace",
//       scrollback: 5000,
//       theme: {
//         background: "#0d0d0f",
//         foreground: "#d4d4d4",
//         cursor: "#ffffff",
//         selectionBackground: "#264f78",
//       },
//     });

//     const fitAddon = new FitAddon();
//     terminal.loadAddon(fitAddon);
//     terminal.open(containerRef.current);
//     terminalRef.current = terminal;

//     const fitTerminal = () => {
//       try {
//         fitAddon.fit();
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     fitTerminal();

//     const terminalUrl = import.meta.env.VITE_TERMINAL_SERVICE_URL;
//     if (!terminalUrl) {
//       terminal.write(
//         "\r\n\x1b[31mVITE_TERMINAL_SERVICE_URL missing\x1b[0m\r\n"
//       );
//       return () => {
//         terminalRef.current = null;
//         terminal.dispose();
//       };
//     }

//     const socket = io(terminalUrl, {
//       transports: ["websocket"],
//       withCredentials: true,
//     });

//     let isInitialized = false;

//     const emitInit = () => {
//       fitTerminal();
//       socket.emit("terminal:init", {
//         projectId,
//         userId,
//         rows: terminal.rows || 30,
//         cols: terminal.cols || 80,
//       });
//     };

//     const emitResize = () => {
//       if (!isInitialized || !socket.connected) return;
//       if (terminal.cols >= 1 && terminal.rows >= 1) {
//         socket.emit("terminal:resize", {
//           cols: terminal.cols,
//           rows: terminal.rows,
//         });
//       }
//     };

//     if (socket.connected) {
//       setConnected(true);
//       emitInit();
//     }

//     socket.on("connect", () => {
//       setConnected(true);
//       console.log("socket connected ->");
//       emitInit();
//     });

//     socket.on("terminal:ready", ({ cols, rows } = {}) => {
//       console.log("terminal:ready", { cols, rows });
//       isInitialized = true;
//       fitTerminal();
//       emitResize();
//     });

//     socket.on("terminal:data", (data) => {
//       terminal.write(String(data || ""));
//     });

//     socket.on("connect_error", (error) => {
//       setConnected(false);
//       terminal.write(
//         `\r\n\x1b[31m${error?.message || "Connection error"}\x1b[0m\r\n`
//       );
//     });

//     socket.on("disconnect", (reason) => {
//       setConnected(false);
//       console.log("socket disconnected ->", reason);
//       isInitialized = false;
//       terminal.write("\r\n\x1b[33m[terminal disconnected]\x1b[0m\r\n");
//     });

//     const dataDisposable = terminal.onData((data) => {
//       if (socket.connected) {
//         socket.emit("terminal:write", data);
//       }
//     });

//     const resizeObserver = new ResizeObserver(() => {
//       fitTerminal();
//       emitResize();
//     });
//     resizeObserver.observe(containerRef.current);

//     return () => {
//       isInitialized = false;
//       setConnected(false);
//       resizeObserver.disconnect();
//       dataDisposable.dispose();
//       socket.off("connect");
//       socket.off("terminal:ready");
//       socket.off("terminal:data");
//       socket.off("connect_error");
//       socket.off("disconnect");
//       socket.disconnect();
//       terminalRef.current = null;
//       terminal.dispose();
//     };
//   }, [projectId, userId]);

//   const clearTerminal = () => {
//     const terminal = terminalRef.current;
//     if (!terminal) return;
//     terminal.clear();
//     terminal.write("\x1b[2J\x1b[H");
//     terminal.focus();
//   };

//   return (
//     <div className="flex h-full flex-col bg-[#0d0d0f]">
//       <div className="flex h-7 shrink-0 items-center justify-between border-b border-white/[0.05] px-3">
//         <div className="flex items-center gap-2">
//           <span
//             className={`h-1.5 w-1.5 rounded-full ${
//               connected ? "bg-emerald-400" : "bg-zinc-600"
//             }`}
//           />
//           <span className="text-[11px] font-medium text-zinc-400">
//             {connected ? "Terminal - Connected" : "Terminal - Disconnected"}
//           </span>
//         </div>
//         <button
//           type="button"
//           onClick={clearTerminal}
//           title="Clear terminal"
//           aria-label="Clear terminal"
//           className="text-[11px] text-zinc-400 hover:text-zinc-200"
//         >
//           <Eraser size={16} />
//         </button>
//       </div>
//       <div ref={containerRef} className="min-h-0 flex-1 cursor-text overflow-hidden" />
//     </div>
//   );
// };

// export default Terminal;
import React, { useEffect, useRef, useState } from "react";
import { Terminal as XTerminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { FitAddon } from "@xterm/addon-fit";
import { io } from "socket.io-client";
import { Eraser } from "lucide-react";

const Terminal = ({ projectId, userId }) => {
  const containerRef = useRef(null);
  const terminalRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!projectId || !userId || !containerRef.current) return;
    console.log("projectId:", projectId, "userId:", userId);

    const terminal = new XTerminal({
      cursorBlink: true,
      cursorStyle: "block",
      fontSize: 13,
      fontFamily: "Menlo, Monaco, Consolas, monospace",
      scrollback: 5000,
      theme: {
        background: "#0d0d0f",
        foreground: "#d4d4d4",
        cursor: "#ffffff",
        selectionBackground: "#264f78",
      },
    });

    const fitAddon = new FitAddon();
    terminal.loadAddon(fitAddon);
    terminal.open(containerRef.current);
    terminalRef.current = terminal;

    const fitTerminal = () => {
      try {
        fitAddon.fit();
      } catch (error) {
        console.log(error);
      }
    };

    fitTerminal();

    const terminalUrl = import.meta.env.VITE_TERMINAL_SERVICE_URL;
    if (!terminalUrl) {
      terminal.write(
        "\r\n\x1b[31mVITE_TERMINAL_SERVICE_URL missing\x1b[0m\r\n"
      );
      return () => {
        terminalRef.current = null;
        terminal.dispose();
      };
    }

    const socket = io(terminalUrl, {
      transports: ["websocket"],
      withCredentials: true,
    });

    let isInitialized = false;

    const emitInit = () => {
      fitTerminal();
      socket.emit("terminal:init", {
        projectId,
        userId,
        rows: terminal.rows || 30,
        cols: terminal.cols || 80,
      });
    };

    const emitResize = () => {
      if (!isInitialized || !socket.connected) return;
      if (terminal.cols >= 1 && terminal.rows >= 1) {
        socket.emit("terminal:resize", {
          cols: terminal.cols,
          rows: terminal.rows,
        });
      }
    };

    if (socket.connected) {
      setConnected(true);
      emitInit();
    }

    socket.on("connect", () => {
      setConnected(true);
      console.log("socket connected ->");
      emitInit();
    });

    socket.on("terminal:ready", ({ cols, rows } = {}) => {
      console.log("terminal:ready", { cols, rows });
      isInitialized = true;
      fitTerminal();
      emitResize();
    });

    socket.on("terminal:data", (data) => {
      terminal.write(String(data || ""));
    });

    socket.on("connect_error", (error) => {
      setConnected(false);
      terminal.write(
        `\r\n\x1b[31m${error?.message || "Connection error"}\x1b[0m\r\n`
      );
    });

    socket.on("disconnect", (reason) => {
      setConnected(false);
      console.log("socket disconnected ->", reason);
      isInitialized = false;
      terminal.write("\r\n\x1b[33m[terminal disconnected]\x1b[0m\r\n");
    });

    const dataDisposable = terminal.onData((data) => {
      if (socket.connected) {
        socket.emit("terminal:write", data);
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      fitTerminal();
      emitResize();
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      isInitialized = false;
      setConnected(false);
      resizeObserver.disconnect();
      dataDisposable.dispose();
      socket.off("connect");
      socket.off("terminal:ready");
      socket.off("terminal:data");
      socket.off("connect_error");
      socket.off("disconnect");
      socket.disconnect();
      terminalRef.current = null;
      terminal.dispose();
    };
  }, [projectId, userId]);

  const clearTerminal = () => {
    const terminal = terminalRef.current;
    if (!terminal) return;
    terminal.clear();
    terminal.write("\x1b[2J\x1b[H");
    terminal.focus();
  };

  return (
    <div className="flex h-full w-full min-w-0 flex-col bg-[#0d0d0f]">
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-white/[0.05] px-2.5 sm:px-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              connected ? "bg-emerald-400" : "bg-zinc-600"
            }`}
          />
          <span className="truncate text-[11px] font-medium text-zinc-400">
            {connected ? "Terminal - Connected" : "Terminal - Disconnected"}
          </span>
        </div>
        <button
          type="button"
          onClick={clearTerminal}
          title="Clear terminal"
          aria-label="Clear terminal"
          className="shrink-0 cursor-pointer text-[11px] text-zinc-400 transition-colors hover:text-zinc-200"
        >
          <Eraser size={16} />
        </button>
      </div>
      <div
        ref={containerRef}
        className="min-h-0 flex-1 cursor-text overflow-hidden"
      />
    </div>
  );
};

export default Terminal;