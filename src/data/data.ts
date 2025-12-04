import type { FileNode } from "../types/fileSystem";

const initialData: FileNode = {
  id: "root",
  name: "Root",
  type: "folder",
  children: [
    {
      id: "public",
      name: "Public",
      type: "folder",
    },
  ],
};

export default initialData;
