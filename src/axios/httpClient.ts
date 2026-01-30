import { AuthUrl } from "@/constants/auth.constant";
import { HttpUrl } from "@/constants/http.constant";
import type { AuthResponse, RefreshTokenResponse } from "@/types/auth.type";
import { mapProfile } from "@/types/profile.type";
import type { ApiErrorResponse } from "@/types/response.type";
import {
	clearLS,
	getAccessTokenFromLS,
	getRefreshTokenFromLS,
	setAccessTokenToLS,
	setProfileToLS,
	setRefreshTokenToLS,
} from "@/utils/auth.util";
import {
	isAxiosExpiredTokenError,
	isAxiosUnauthorizedError,
} from "@/utils/error.util";
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import axios, { HttpStatusCode } from "axios";
import { toast } from "react-toastify";

const shouldShowErrorToast = (config?: AxiosRequestConfig | null) => {
	if (!config) return false;
	if (typeof config.showErrorToast === "boolean") {
		return config.showErrorToast;
	}
	const method = (config.method || "get").toLowerCase();
	return method !== "get";
};

class HttpClient {
	instance: AxiosInstance;
	private accessToken: string;
	private refreshToken: string;
	private refreshTokenRequest: Promise<string> | null | undefined;

	constructor() {
		this.accessToken = getAccessTokenFromLS();
		this.refreshToken = getRefreshTokenFromLS();
		this.instance = axios.create({
			baseURL: HttpUrl.baseUrl,
			timeout: 10000,
			headers: {
				"Content-Type": "application/json",
				"expire-access-token": 60 * 60 * 24,
				"expire-refresh-token": 60 * 60 * 24 * 160,
			},
		});

		// Request interceptor: đính kèm Bearer token nếu có
		this.instance.interceptors.request.use((config) => {
			if (this.accessToken) {
				config.headers = config.headers ?? {};
				config.headers["Authorization"] = `Bearer ${this.accessToken}`;
			}
			return config;
		});

		// Response interceptor
		this.instance.interceptors.response.use(
			(response) => {
				const { url } = response.config;

				// Lưu token/profile sau login/register/refresh
				if (
					url === AuthUrl.login ||
					url === AuthUrl.register ||
					url === AuthUrl.refreshToken
				) {
					const data = response.data as AuthResponse;
					const nextAccessToken = data?.data?.accessToken ?? "";
					const nextRefreshToken = data?.data?.refreshToken ?? "";

					if (nextAccessToken) {
						this.accessToken = nextAccessToken;
						setAccessTokenToLS(nextAccessToken);
					}
					if (nextRefreshToken) {
						this.refreshToken = nextRefreshToken;
						setRefreshTokenToLS(nextRefreshToken);
					}
					if (data?.data?.user) {
						const dataToSetProfile = mapProfile(data.data.user);
						setProfileToLS(dataToSetProfile);
					}
				} else if (url === AuthUrl.logout) {
					this.accessToken = "";
					this.refreshToken = "";
					clearLS();
				}

				return response;
			},
			(error: AxiosError) => {
				const originalConfig = error.config;
				const canToast = shouldShowErrorToast(originalConfig);

				// Network error (không có response)
				if (!error.response) {
					if (canToast) {
						toast.error(error.message || "Network error");
					}
					return Promise.reject(error);
				}

				const status = error.response.status;
				const payload = error.response.data as
					| ApiErrorResponse
					| undefined;

				if (
					canToast &&
					![
						HttpStatusCode.UnprocessableEntity,
						HttpStatusCode.Unauthorized,
					].includes(status as number)
				) {
					const message = payload?.message || error.message;
					if (message) {
						toast.error(message);
					}
				}

				// Xử lý Unauthorized (401)
				if (isAxiosUnauthorizedError<ApiErrorResponse>(error)) {
					const requestConfig = error.response?.config || {
						headers: {},
						url: "",
					};
					const { url } = requestConfig;

					// Chỉ refresh khi là expired token và không phải call refreshToken chính nó
					if (
						isAxiosExpiredTokenError(error) &&
						url !== AuthUrl.refreshToken
					) {
						this.refreshTokenRequest =
							this.refreshTokenRequest ??
							this.handleRefreshToken().finally(() => {
								this.refreshTokenRequest = null;
							});

						return this.refreshTokenRequest.then((access_token) => {
							return this.instance({
								...requestConfig,
								headers: {
									...requestConfig.headers,
									Authorization: `Bearer ${access_token}`,
								},
							});
						});
					}

					clearLS();
					this.accessToken = "";
					this.refreshToken = "";
					if (canToast) {
						toast.error(payload?.message || "Unauthorized");
					}
				}

				return Promise.reject(error);
			}
		);
	}

	private handleRefreshToken() {
		return this.instance
			.post<RefreshTokenResponse>(AuthUrl.refreshToken, {
				refresh_token: this.refreshToken,
			})
			.then((res) => {
				const { accessToken, refreshToken } = res.data.data;
				if (accessToken) {
					setAccessTokenToLS(accessToken);
					this.accessToken = accessToken;
				}
				if (refreshToken) {
					setRefreshTokenToLS(refreshToken);
					this.refreshToken = refreshToken;
				}
				return this.accessToken;
			})
			.catch((error) => {
				// Refresh thất bại: buộc logout
				clearLS();
				this.accessToken = "";
				this.refreshToken = "";
				throw error;
			});
	}

	public clearAuth() {
		this.accessToken = "";
		this.refreshToken = "";
	}
}

const httpClientInstance = new HttpClient();

export const clearHttpClientAuth = () => {
	httpClientInstance.clearAuth();
};

export default httpClientInstance.instance;
