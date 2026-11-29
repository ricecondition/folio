import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";

export const deleteTokenService = async (templateId: string, tokenId: string) => {
  const res = await authFetch(`/api/templates/${templateId}/tokens/${tokenId}`, {method: 'DELETE'});

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.detail);
  }
};
