import { SERVICES_OPTIONS_URL, getFullPath } from "@/AppConstants";
import type { QueryObjectType } from "@/utilities/buildQueryData";
import { useFetchData } from "container/Api";

export const getServicesOptions = () =>
	useFetchData({
		endpoint: getFullPath(SERVICES_OPTIONS_URL),
	});
