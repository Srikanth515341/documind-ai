export interface DocumentDTO {
  id: string;
  filename: string;
  storedName?: string;
  filepath?: string;
  mimetype?: string;
  size?: number;
  createdAt: string;
}

export interface ChunkDTO {
  id: string;
  content: string;
  documentId: string;
  createdAt: string;
}
