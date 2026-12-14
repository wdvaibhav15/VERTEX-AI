import React, { useEffect, useRef } from "react";
import { Terminal as XTerminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { FitAddon } from "@xterm/addon-fit";
import { io } from "socket.io-client";

const Terminal = ({ projectId, userId }) => {
  const containerRef = useRef(null);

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
      terminal.write("\r\n\x1b[31mVITE_TERMINAL_SERVICE_URL missing\x1b[0m\r\n");
      return () => terminal.dispose();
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
      emitInit();
    }

    socket.on("connect", () => {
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

    socket.on("disconnect", (reason) => {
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
      resizeObserver.disconnect();
      dataDisposable.dispose();
      socket.off("connect");
      socket.off("terminal:ready");
      socket.off("terminal:data");
      socket.off("disconnect");
      socket.disconnect();
      terminal.dispose();
    };
  }, [projectId, userId]);

  return <div ref={containerRef} className="h-full w-full" />;
};

export default Terminal;