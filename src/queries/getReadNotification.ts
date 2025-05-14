import { getFullPath, notificationUrl } from "@/AppConstants";
import { useFetchData } from "container/Api";

//! change to useMutation
export const getReadNotification = (
	notificationId: string,
	options: Record<string, unknown>,
) =>
	useFetchData({
		//@ts-ignore
		endpoint: getFullPath(notificationUrl(notificationId)),
		...options,
	});
