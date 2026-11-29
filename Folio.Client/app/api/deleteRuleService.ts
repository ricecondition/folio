import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";

export const deleteRuleService = async (templateId: string, ruleId: string) => {
  const res = await authFetch(`/api/templates/${templateId}/rules/${ruleId}`, {method: 'DELETE'});

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.detail);
  }
};
