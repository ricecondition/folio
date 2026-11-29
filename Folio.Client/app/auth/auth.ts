const accessToken = "accessToken";
const refreshToken = "refreshToken";

export const setAccessToken = (token: string) => localStorage.setItem(accessToken, token);
export const getAccessToken = () => localStorage.getItem(accessToken) ?? "";

export const setRefreshToken = (token: string) => localStorage.setItem(refreshToken, token);
export const getRefreshToken = () => localStorage.getItem(refreshToken) ?? "";

export const removeTokens = () => {localStorage.removeItem(accessToken); localStorage.removeItem(refreshToken)};
