import { ErrorMessage, type ApiErrorResponse } from "@/types/response.type";
import axios, { AxiosError, HttpStatusCode } from "axios";

export function isAxiosError<T>(error: unknown): error is AxiosError<T> {
	return axios.isAxiosError(error);
}

export function isAxiosUnprocessableEntityError<FormError>(
	error: unknown
): error is AxiosError<FormError> {
	return (
		isAxiosError(error) &&
		error.response?.status === HttpStatusCode.UnprocessableEntity
	);
}

export function isAxiosUnauthorizedError<UnauthorizedError>(
	error: unknown
): error is AxiosError<UnauthorizedError> {
	return (
		isAxiosError(error) &&
		error.response?.status === HttpStatusCode.Unauthorized
	);
}

export function isAxiosExpiredTokenError(
	error: unknown
): error is AxiosError<ApiErrorResponse> {
	if (!isAxiosUnauthorizedError<ApiErrorResponse>(error)) return false;
	const payload = error.response?.data as ApiErrorResponse | undefined;
	return payload?.message === ErrorMessage.EXPIRED_TOKEN;
}
