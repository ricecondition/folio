import type { TokenPayload } from "~/types/TokenPayload";
import { getAccessToken, setAccessToken, setRefreshToken } from "~/auth/auth";
import { refreshTokenService } from "./refreshTokenService";

export const authFetch = async (input: RequestInfo, init?: RequestInit): Promise<Response> => {

  // First attempt with current token
  let response = await fetch(input, {
    ...init,
    headers: {
      ...init?.headers,
      //'Content-Type': 'application/json',
      'Authorization': "Bearer " + getAccessToken(),
    },
  });

  // If unauthorized, try to refresh token and retry
  if (response.status === 401) {
    try {
        response = await refreshTokenService();
        const token: TokenPayload = await response.json();
        setAccessToken(token.accessToken);
        setRefreshToken(token.refreshToken);

        // Retry the original request with new token
        response = await fetch(input, {
            ...init,
            headers: {
            ...init?.headers,
            'Authorization': getAccessToken(),
            },
      });
    } catch (error) {
      // Refresh failed, rethrow the original error or handle accordingly
      throw new Error('Authentication failed: Could not refresh token');
    }
  }

  return response;
};
