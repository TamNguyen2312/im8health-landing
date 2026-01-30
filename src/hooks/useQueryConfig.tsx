import isUndefined from "lodash/isUndefined";
import omitBy from "lodash/omitBy";

import { requestStatus } from "@/constants/request-tutor.constant";
import type { CourseListConfig } from "@/types/course.type";
import type { RequestTutorListConfig } from "@/types/request-tutor.type";
import type { TutorListConfig } from "@/types/tutor.type";
import useQueryParams from "./useQueryParams";

export type CourseQueryConfig = {
	[key in keyof CourseListConfig]?: string;
};

export default function useCourseQueryConfig() {
	const queryParams: CourseQueryConfig = useQueryParams();
	const queryConfig: CourseQueryConfig = omitBy(
		{
			pageIndex: queryParams.pageIndex || "1",
			pageSize: queryParams.pageSize || "20",
			search: queryParams.search,
			sortBy: queryParams.sortBy,
			sortOrder: queryParams.sortOrder,
			status: queryParams.status,
			minFee: queryParams.minFee,
			maxFee: queryParams.maxFee,
			minRating: queryParams.minRating,
			subjectIds: queryParams.subjectIds,
		},
		isUndefined
	);
	return queryConfig;
}

export type RequestTutorQueryConfig = {
	[key in keyof RequestTutorListConfig]?: string;
};

export function useRequestTutorQueryConfig() {
	const queryParams: RequestTutorQueryConfig = useQueryParams();
	const queryConfig: RequestTutorQueryConfig = omitBy(
		{
			pageIndex: queryParams.pageIndex || "1",
			pageSize: queryParams.pageSize || "20",
			search: queryParams.search,
			status: queryParams.status || requestStatus.all,
			sortBy: queryParams.sortBy,
			sortOrder: queryParams.sortOrder,
		},
		isUndefined
	);
	return queryConfig;
}

export type TutorQueryConfig = {
	[key in keyof TutorListConfig]?: string;
};

export function useTutorQueryConfig() {
	const queryParams: TutorQueryConfig = useQueryParams();
	const queryConfig: TutorQueryConfig = omitBy(
		{
			pageIndex: queryParams.pageIndex || "1",
			pageSize: queryParams.pageSize || "20",
			search: queryParams.search,
			sortBy: queryParams.sortBy || "name",
			sortOrder: queryParams.sortOrder || "desc",
			minExperience: queryParams.minExperience,
			maxExperience: queryParams.maxExperience,
		},
		isUndefined
	);
	return queryConfig;
}
