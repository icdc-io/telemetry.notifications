export const getFullPath = (url: string) => `/api/notification/v1${url}`;

export const NOTIFICATIONS_URL = "/notifications";
export const notificationUrl = (id: number) => `${NOTIFICATIONS_URL}/${id}`;
