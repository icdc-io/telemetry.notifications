import { getFullPath } from "@/AppConstants";
import { NOTIFICATIONS_URL } from "@/AppConstants";
import type { QueryObjectType } from "@/utilities/buildQueryData";
import { useFetchData } from "container/Api";

export const getNotificationsList = (
	queryParams: QueryObjectType,
	options: Record<string, unknown>,
) =>
	useFetchData({
		endpoint: "http://localhost:8000/mock.json", //getFullPath(NOTIFICATIONS_URL),
		params: queryParams,
		...options,
	});
