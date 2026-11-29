import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";
import type { PostTemplateTokenRequest } from "~/types/PostTemplateTokenRequest";

export const postTokenService = async (templateId: string, payload: PostTemplateTokenRequest) => {
  const res = await authFetch(`/api/templates/${templateId}/tokens`, {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.detail);
  }
};
