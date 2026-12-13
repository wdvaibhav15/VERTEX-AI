import React, { useEffect, useRef } from "react";
import { Terminal as XTerminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { FitAddon } from "@xterm/addon-fit";
import {io} from "socket.io-client"

const Terminal = ({ projectId, userId }) => {

  const containerRef = useRef(null);
  useEffect(()=>{
    if(!projectId || !userId ) return;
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
       fitAddon.fit()

    } catch (error) {
      console.log(error)
    }
   }
   fitTerminal()

  const terminal_url = import.meta.env.VITE_TERMINAL_SERVICE_URL;

  if(!terminal_url){

    terminal.write("\r\n\x1b[31mVITE_TERMINAL_URL missing\x1b[0m\r\n")
    return ()=>terminal.dispose()
  }

  const socket = io(terminal_url, {
    transports:["websocket"],
    withCredentials:true
  })

  socket.on("connect", () => {
    console.log("socket connected ->")
  })
  },[])

 

  return (
  <div ref={containerRef}>

    <div ref={containerRef}/>
  </div>
)
};

export default Terminal;
