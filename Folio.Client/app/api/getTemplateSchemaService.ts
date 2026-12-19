import type { SchemaWrapper } from "~/types/SchemaWrapper";
import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";



export const getTemplateSchemaService = async (id: string): Promise<SchemaWrapper> =>  {
  const res = await authFetch(`/api/templates/${id}/schema`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.title);
  }

  const payload: SchemaWrapper = await res.json();

  return payload;
};
