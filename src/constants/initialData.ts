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

export type MockNotificationType = {
	title: string;
	message: string;
	type: string;
	service: string;
	date: string;
	notificationStatus: string;
	read: boolean;
	id: string;
};

export type MockNotificationsType = {
	notificationsData: MockNotificationType[];
	total: string;
};

export const notificationsListHeaders: NotificationsListHeadersType[] = [
	{ name: "title", headerName: "title", sortable: true, width: 3 },
	{ name: "message", headerName: "message", sortable: true, width: 3 },
	{ name: "type", headerName: "type", sortable: true, width: 2 },
	{
		name: "service",
		headerName: "service",
		sortable: true,
		width: 1,
	},
	{
		name: "date",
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

// type AttributeValue = {
//   stringValue: string;
// };

// export type Attribute = {
//   key: string;
//   value: AttributeValue;
// };

// type ResourceAttributes = {
//   resource: {
//     attributes: Attribute[];
//   };
// };

// type LogRecord = {
//   timeUnixNano: string;
//   observedTimeUnixNano: string;
//   eventName: string;
//   severityNumber: number;
//   severityText: string;
//   attributes: Attribute[];
//   body: {
//     stringValue: string;
//   };
// };

// type ScopeLog = {
//   scope: {
//     name: string;
//     version: string;
//   };
//   logRecords: LogRecord[];
// };

// export type ResourceLogType = ResourceAttributes & {
//   scopeLogs: ScopeLog[];
// };

// export type EventsType = {
//   resourceLogs: Array<ResourceLogType>;
// };
// export enum ExtendedEventFields {
//   TIME_UNIX_NANO = "timeUnixNano",
//   EVENT_ID = "eventId",
//   EVENT_NAME = "eventName",
//   RESOURCE_USER_NAME = "resource.user.name",
//   RESOURCE_SERVICE_NAME = "resource.service.name",
//   RESOURCE_CLOUD_RESOURCE_ID = "resource.cloud.resource_id",
// }
// export type ProcessedResourceLogType = {
//   [ExtendedEventFields.TIME_UNIX_NANO]: string;
//   [ExtendedEventFields.EVENT_ID]: string;
//   [ExtendedEventFields.EVENT_NAME]: string;
//   [ExtendedEventFields.RESOURCE_USER_NAME]: string;
//   [ExtendedEventFields.RESOURCE_SERVICE_NAME]: string;
//   [ExtendedEventFields.RESOURCE_CLOUD_RESOURCE_ID]: string;
// } & ResourceLogType;
