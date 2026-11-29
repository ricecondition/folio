import type { Document } from "~/types/Document";
import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";

export const listDocumentsService = async (): Promise<Document[]> =>  {
  const res = await authFetch("/api/documents", {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.title);
  }

  const payload: Document[] = await res.json();

  return payload;
};
