import "axios";

declare module "axios" {
	export interface AxiosRequestConfig {
		/**
		 * Force showing (true) or suppressing (false) error toast for this request.
		 * When not provided, defaults to showing toast for non-GET requests.
		 */
		showErrorToast?: boolean;
	}
}
