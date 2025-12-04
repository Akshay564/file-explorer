import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { FileNode, NodeType } from "../types/fileSystem";
import initialData from "../data/data";
import FileNodeComponent from "./FileNode";
import { addNodeToTree } from "../utils/treeUtils";

export default function FileExplorer() {
  const [treeData, setTreeData] = useState<FileNode>(initialData);

  const addNode = (parentId: string, type: NodeType) => {
    const name = prompt(`Enter ${type} name`);
    if (!name) return;

    const newNode: FileNode = {
      id: uuidv4(),
      name,
      type,
      children: type === "folder" ? [] : undefined,
    };

    setTreeData((prev) => addNodeToTree(prev, parentId, newNode));
  };

  return (
    <div style={{ fontFamily: "monospace", padding: "1rem" }}>
      <FileNodeComponent node={treeData} onAdd={addNode} />
    </div>
  );
}
