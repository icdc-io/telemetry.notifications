export const getFullPath = (url: string) => `/api/notification/v1${url}`;

export const NOTIFICATIONS_URL = "/notifications";
export const SERVICES_OPTIONS_URL = "/options/services";
export const notificationUrl = (id: number) => `${NOTIFICATIONS_URL}/${id}`;
