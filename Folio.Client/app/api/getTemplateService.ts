import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";
import type { TemplateWithDetails } from "~/types/TemplateWithDetails";

export const getTemplateService = async (id: string): Promise<TemplateWithDetails> =>  {
  const res = await authFetch(`/api/templates/${id}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.title);
  }

  const payload: TemplateWithDetails = await res.json();

  return payload;
};
