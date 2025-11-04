import { useFetchData } from "container/Api";
import { getFullPath, NOTIFICATIONS_URL } from "@/AppConstants";
import type { QueryObjectType } from "@/utilities/buildQueryData";

export const getNotificationsList = (
	queryParams: QueryObjectType,
	options: Record<string, unknown>,
) =>
	useFetchData({
		endpoint: getFullPath(NOTIFICATIONS_URL),
		params: queryParams,
		...options,
	});
