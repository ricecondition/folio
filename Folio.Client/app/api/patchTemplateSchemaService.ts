import type { SchemaWrapper } from "~/types/SchemaWrapper";
import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";



export const patchTemplateSchemaService = async (id: string, payload: SchemaWrapper) =>  {
  const res = await authFetch(`/api/templates/${id}/schema`, {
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
