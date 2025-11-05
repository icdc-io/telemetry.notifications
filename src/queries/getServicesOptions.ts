import { useFetchData } from "container/Api";
import { getFullPath, SERVICES_OPTIONS_URL } from "@/AppConstants";

export const getServicesOptions = () =>
	useFetchData({
		endpoint: getFullPath(SERVICES_OPTIONS_URL),
	});
