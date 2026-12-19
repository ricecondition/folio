import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";
import type { Template } from "~/types/Template";
import type { UpdateTemplateRequest } from "~/types/UpdateTemplateRequest";

export const patchTemplateService = async (payload: UpdateTemplateRequest, id: string) => {
  const res = await authFetch(`/api/templates/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.title);
  }
};
