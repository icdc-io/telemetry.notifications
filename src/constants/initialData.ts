type NotificationsListHeadersType = {
	name: string;
	headerName: string;
	sortable: boolean;
	width: number;
};

export enum SortDirection {
	ASCENDING = "ascending",
	DESCENDING = "descending",
}

export type NotificationType = {
	body: string;
	created_at: string;
	event_at: string;
	event_id: string;
	id: number;
	namespace_id: number;
	read_at: string;
	service: string;
	severity: string;
	summary: string;
	updated_at: string;
	user_id: number;
};

export type NotificationsType = {
	notificationsData: NotificationType[];
	total: string;
};

export const notificationsListHeaders: NotificationsListHeadersType[] = [
	{ name: "summary", headerName: "title", sortable: true, width: 3 },
	{ name: "body", headerName: "message", sortable: true, width: 3 },
	{ name: "severity", headerName: "type", sortable: true, width: 1 },
	{
		name: "service",
		headerName: "service",
		sortable: true,
		width: 1,
	},
	{
		name: "created_at",
		headerName: "date",
		sortable: true,
		width: 2,
	},
	{
		name: "delete",
		headerName: "",
		sortable: false,
		width: 1,
	},
];

export const DEFAULT_PER_PAGE = 50;
