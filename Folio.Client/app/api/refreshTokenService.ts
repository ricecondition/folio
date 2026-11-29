import { getRefreshToken } from "../auth/auth"

export const refreshTokenService = async (): Promise<Response> => {
  return await fetch("/api/refresh", {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
    "refreshToken": getRefreshToken()
    })
  });
};
