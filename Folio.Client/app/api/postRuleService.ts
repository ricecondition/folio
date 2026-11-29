import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";
import type { PostRuleRequest } from "~/types/PostRuleRequest";
import type { Template } from "~/types/Template";

export const postRuleService = async (templateId: string, payload: PostRuleRequest) => {
  const res = await authFetch(`/api/templates/${templateId}/rules`, {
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
