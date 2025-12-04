import type { FileNode } from "../types/fileSystem";

export const addNodeToTree = (
  tree: FileNode,
  parentId: string,
  newNode: FileNode
): FileNode => {
  if (tree.id === parentId && tree.type === "folder") {
    return {
      ...tree,
      children: [...(tree.children || []), newNode],
    };
  }

  if (!tree.children) return tree;

  return {
    ...tree,
    children: tree.children.map((child) =>
      addNodeToTree(child, parentId, newNode)
    ),
  };
};
