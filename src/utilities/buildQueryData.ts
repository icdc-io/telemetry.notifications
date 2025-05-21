import { SortDirection } from "@/constants/initialData";

type QueryParamsType = {
	pageLimit: number;
	pageOffset: number;
	search: string;
	sortBy: string | null;
	sortOrder: SortDirection | null;
	service: string | null;
};

export type QueryObjectType = {
	"page[limit]"?: number;
	"page[offset]"?: number;
	"filter[search]"?: string;
	"filter[service]"?: string;
	sort?: string;
};

export const buildQueryData = (params: QueryParamsType): QueryObjectType => {
	const queryObject: QueryObjectType = {
		"page[limit]": params.pageLimit,
		"page[offset]": params.pageOffset,
	};

	if (params.search?.trim()) {
		queryObject["filter[search]"] = params.search;
	}

	if (params.service) {
		queryObject["filter[service]"] = params.service;
	}

	if (params.sortBy) {
		queryObject.sort = `${params.sortOrder === SortDirection.ASCENDING ? "" : "-"}${params.sortBy}`;
	}

	return queryObject;
};
