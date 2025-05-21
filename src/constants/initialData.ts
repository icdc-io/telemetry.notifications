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

export enum NotificationSeverity {
	ERROR = "error",
	WARN = "warn",
	INFO = "info",
	SUCCESS = "success",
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
	{ name: "checkbox", headerName: "", sortable: false, width: 1 },
	{ name: "summary", headerName: "title", sortable: true, width: 3 },
	{ name: "body", headerName: "message", sortable: true, width: 3 },
	// { name: "severity", headerName: "type", sortable: true, width: 1 },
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

type ServiceOption = {
	label: string;
	value: string;
};

export const servicesOptions: ServiceOption[] = [
	{ label: "all", value: "all" },
	{ label: "compute", value: "compute" },
	{ label: "storage", value: "storage" },
	{ label: "storage.s3", value: "storage.s3" },
	{ label: "storage.iscsi", value: "storage.iscsi" },
	{ label: "vpc", value: "vpc" },
	{ label: "vpn", value: "vpn" },
	{ label: "alb", value: "alb" },
	{ label: "account", value: "account" },
	{ label: "account.my", value: "account.my" },
	{ label: "invoice", value: "invoice" },
	{ label: "payment", value: "payment" },
	{ label: "billing.engine", value: "billing.engine" },
	{ label: "database", value: "database" },
	{ label: "mq", value: "mq" },
];
