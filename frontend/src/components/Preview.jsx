// import React, { useMemo } from "react";

// const Preview = ({ tree, openTabs = [], isFullScreen = false }) => {
//   const srcDoc = useMemo(() => {
//     let html = null;
//     const cssChunks = [];
//     const jsChunks = [];

//     const tabContentById = new Map(
//       (openTabs || [])
//         .filter((tab) => tab && tab._id)
//         .map((tab) => [tab._id, tab.content ?? ""])
//     );

//     const walk = (items = []) => {
//       for (const item of items) {
//         const hasChildren = Array.isArray(item.children) && item.children.length > 0;
//         const isFile = item.type === "file" || (!hasChildren && item.name);

//         if (isFile) {
//           const content =
//             item._id && tabContentById.has(item._id)
//               ? tabContentById.get(item._id)
//               : item.content || "";
//           const name = (item.name || "").toLowerCase();

//           if (name === "index.html" && html === null) {
//             html = content;
//           } else if (name.endsWith(".css")) {
//             cssChunks.push(content);
//           } else if (name.endsWith(".js")) {
//             jsChunks.push(content);
//           }
//         }

//         if (hasChildren) {
//           walk(item.children);
//         }
//       }
//     };

//     walk(tree);

//     if (html === null) {
//       return `
//         <!DOCTYPE html>
//         <html>
//           <body style="
//             margin:0;
//             background:#0a0a0c;
//             color:#999;
//             font-family:Arial,sans-serif;
//             display:flex;
//             align-items:center;
//             justify-content:center;
//             height:100vh;
//           ">
//             <div style="text-align:center;">
//               <h3 style="margin:0 0 6px;">No index.html found</h3>
//               <p style="margin:0;font-size:13px;color:#666;">Create an index.html file to see the live preview.</p>
//             </div>
//           </body>
//         </html>`;
//     }

//     const css = cssChunks.join("\n");
//     const js = jsChunks.join("\n");
//     let output = html;

//     if (css) {
//       output = output.includes("</head>")
//         ? output.replace("</head>", `<style>${css}</style></head>`)
//         : `<style>${css}</style>${output}`;
//     }

//     if (js) {
//       const script = `<script>\n${js}\n<\/script>`;
//       output = output.includes("</body>")
//         ? output.replace("</body>", `${script}</body>`)
//         : output + script;
//     }

//     return output;
//   }, [tree, openTabs]);

//   return (
//     <div
//       className={`flex h-full w-full flex-col bg-white ${
//         isFullScreen ? "fixed inset-0 z-50" : ""
//       }`}
//     >
//       <div className="flex h-10 shrink-0 items-center justify-between bg-[#111113] px-4">
//         <div className="flex items-center gap-2">
//           <div className="h-2 w-2 rounded-full bg-emerald-400" />
//           <span className="text-xs text-zinc-300">Preview</span>
//         </div>
//       </div>
//       <div className="min-h-0 flex-1 bg-white">
//         <iframe
//           title="Project Preview"
//           srcDoc={srcDoc}
//           sandbox="allow-scripts allow-forms allow-modals"
//           className="h-full w-full border-0"
//         />
//       </div>
//     </div>
//   );
// };

// export default Preview;
import React, { useMemo } from "react";

const Preview = ({ tree, openTabs = [], isFullScreen = false }) => {
  const srcDoc = useMemo(() => {
    let html = null;
    const cssChunks = [];
    const jsChunks = [];

    const tabContentById = new Map(
      (openTabs || [])
        .filter((tab) => tab && tab._id)
        .map((tab) => [tab._id, tab.content ?? ""])
    );

    const walk = (items = []) => {
      for (const item of items) {
        const hasChildren =
          Array.isArray(item.children) && item.children.length > 0;
        const isFile = item.type === "file" || (!hasChildren && item.name);

        if (isFile) {
          const content =
            item._id && tabContentById.has(item._id)
              ? tabContentById.get(item._id)
              : item.content || "";
          const name = (item.name || "").toLowerCase();

          if (name === "index.html" && html === null) {
            html = content;
          } else if (name.endsWith(".css")) {
            cssChunks.push(content);
          } else if (name.endsWith(".js")) {
            jsChunks.push(content);
          }
        }

        if (hasChildren) {
          walk(item.children);
        }
      }
    };

    walk(tree);

    if (html === null) {
      return `
        <!DOCTYPE html>
        <html>
          <body style="
            margin:0;
            padding:16px;
            background:#0a0a0c;
            color:#999;
            font-family:Arial,sans-serif;
            display:flex;
            align-items:center;
            justify-content:center;
            min-height:100vh;
            box-sizing:border-box;
          ">
            <div style="text-align:center;">
              <h3 style="margin:0 0 6px;">No index.html found</h3>
              <p style="margin:0;font-size:13px;color:#666;">Create an index.html file to see the live preview.</p>
            </div>
          </body>
        </html>`;
    }

    const css = cssChunks.join("\n");
    const js = jsChunks.join("\n");
    let output = html;

    if (css) {
      output = output.includes("</head>")
        ? output.replace("</head>", `<style>${css}</style></head>`)
        : `<style>${css}</style>${output}`;
    }

    if (js) {
      const script = `<script>\n${js}\n<\/script>`;
      output = output.includes("</body>")
        ? output.replace("</body>", `${script}</body>`)
        : output + script;
    }

    return output;
  }, [tree, openTabs]);

  return (
    <div
      className={`flex h-full w-full min-w-0 flex-col bg-white ${
        isFullScreen ? "fixed inset-0 z-50" : ""
      }`}
    >
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#111113] px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-zinc-300">Preview</span>
        </div>
      </div>
      <div className="min-h-0 flex-1 bg-white">
        <iframe
          title="Project Preview"
          srcDoc={srcDoc}
          sandbox="allow-scripts allow-forms allow-modals"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
};

export default Preview;