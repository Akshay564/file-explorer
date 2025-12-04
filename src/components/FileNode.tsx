import { useState } from "react";
import type { FileNode, NodeType } from "../types/fileSystem";

interface Props {
  node: FileNode;
  onAdd: (parentId: string, type: NodeType) => void;
}

const FileNodeComponent = ({ node, onAdd }: Props) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ marginLeft: "20px", marginTop: "5px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        {node.type === "folder" ? (
          <span
            onClick={() => setExpanded(!expanded)}
            style={{ cursor: "pointer" }}
          >
            {expanded ? "📂" : "📁"} {node.name}
          </span>
        ) : (
          <span>📄 {node.name}</span>
        )}

        {node.type === "folder" && (
          <>
            <button
              onClick={() => {
                onAdd(node.id, "file");
                setExpanded(true);
              }}
            >
              +File
            </button>
            <button
              onClick={() => {
                onAdd(node.id, "folder");
                setExpanded(true);
              }}
            >
              +Folder
            </button>
          </>
        )}
      </div>

      {expanded && node.children && (
        <div>
          {node.children.map((child) => (
            <FileNodeComponent key={child.id} node={child} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FileNodeComponent;
