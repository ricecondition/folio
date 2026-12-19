import type { ErrorPayload } from "~/types/ErrorPayload";
import { authFetch } from "./api";

const parseSchemaService = async (comment: string, file: File) => {

  const formData = new FormData();

  formData.append("userInstruction", comment);
  formData.append("file", file);

  const res = await authFetch('/api/schemas', {
    method: 'POST',
    body: formData
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.detail);
  }

  return res.json();
};

export default parseSchemaService;
