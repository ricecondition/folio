import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";
import type { UpdateRuleRequest } from "~/types/UpdateRuleRequest";

export const updateRuleService = async (templateId: string, ruleId: string, payload: UpdateRuleRequest) => {
  const res = await authFetch(`/api/templates/${templateId}/rules/${ruleId}`, {
    method: 'PUT',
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
