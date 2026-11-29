import { authFetch } from "./api";

export const getUsernameService = async () : Promise<Response> => {
    return await authFetch("/api/whoami", {method: 'GET'});
};
