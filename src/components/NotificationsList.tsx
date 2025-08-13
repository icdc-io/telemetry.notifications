import {
	NOTIFICATIONS_URL,
	getFullPath,
	notificationUrl,
} from "@/AppConstants";
import {
	DEFAULT_PER_PAGE,
	NotificationSeverity,
	type NotificationType,
	type ServiceOptionType,
	type ServiceType,
	SortDirection,
	notificationsListHeaders,
} from "@/constants/initialData";
import { getNotificationsList } from "@/queries/getNotificationsList";
import { getServicesOptions } from "@/queries/getServicesOptions";
import { buildQueryData } from "@/utilities/buildQueryData";
import { debounce } from "@/utilities/debounce";
import {
	formatDateToDateRange,
	formatDateToLocale,
	getDifferentHours,
} from "@/utilities/formatDate";
import { useQueryClient } from "@tanstack/react-query";
import { getAppId } from "container/Api";
import { useMutateData } from "container/Api";
import { Button } from "container/Button";
import { Checkbox } from "container/Checkbox";
import ErrorScreen from "container/ErrorScreen";
import { Input } from "container/Input";
import Loader from "container/Loader";
import Paginator from "container/Paginator";
import Popup from "container/Popup";
import { useAppSelector } from "container/ReduxActions";
import { Segment } from "container/Segment";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "container/Select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "container/Table";
import { TitleWithCounter } from "container/TitleWithCounter";
import type { RootState } from "container/compiled-types/src/redux/store";
import {
	CircleCheck,
	CircleX,
	Info,
	RefreshCw,
	SquareArrowOutUpRight,
	Trash2,
	TriangleAlert,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const NotificationsList = () => {
	const { t, i18n } = useTranslation();
	const navigate = useNavigate();

	const queryClient = useQueryClient();
	const appId = getAppId(window.location.pathname);

	const user = useAppSelector((state: RootState) => state.host.user);

	const vendorDomain = window.location.origin.split(".").slice(-2).join(".");
	const HELP_LINK = `https://docs.${vendorDomain}/${i18n.language}/telemetry`;

	const [search, setSearch] = useState("");

	const [currentPage, setCurrentPage] = useState<number>(1);
	const [direction, setDirection] = useState<SortDirection | null>(null);
	const [column, setColumn] = useState<string | null>(null);

	const [isSelectedAll, setIsSelectedAll] = useState<boolean>(false);
	const [selectedNotifications, setSelectedNotifications] = useState<
		NotificationType[]
	>([]);

	const [serviceFilter, setServiceFilter] = useState<string>("");
	const [isAwaitFetching, setIsAwaitFetching] = useState<boolean>(false);

	const {
		data: notifications,
		refetch,
		isFetching,
		isError,
	} = getNotificationsList(
		buildQueryData({
			pageLimit: DEFAULT_PER_PAGE,
			pageOffset: (currentPage - 1) * DEFAULT_PER_PAGE,
			search,
			sortBy: column,
			sortOrder: direction,
			service: serviceFilter,
		}),
		{
			enabled: false,
		},
	);

	const {
		data: servicesOptionsData,
		isFetching: isFetchingServicesOptions,
		isError: isErrorServicesOptions,
	} = getServicesOptions();

	const servicesOptions = servicesOptionsData?.map((option: ServiceType) => ({
		label: option.name,
		value: option.name,
	}));

	const isNoNotifications = notifications?.data.length === 0;

	const { mutateAsync: readNotification } = useMutateData({
		notificationDisabled: true,
	});

	const handleRead = async (id: number) => {
		await readNotification({
			method: "PATCH",
			endpoint: getFullPath(notificationUrl(id)),
			body: {},
			id,
		});
	};

	const { mutateAsync: deleteNotification } = useMutateData({
		onSuccess: () => {
			refetch();
		},
	});

	const handleDeleteOne = async (id: number) => {
		await deleteNotification({
			method: "DELETE",
			endpoint: getFullPath(notificationUrl(id)),
			id,
		});
		setSelectedNotifications([]);
		setIsSelectedAll(false);
	};

	const { mutateAsync: deleteMarkedNotifications } = useMutateData({
		onSuccess: () => {
			refetch();
		},
	});

	const handleDeleteMarked = async () => {
		if (selectedNotifications.length > 0) {
			await deleteMarkedNotifications({
				method: "DELETE",
				endpoint: getFullPath(NOTIFICATIONS_URL),
				body: {
					ids: selectedNotifications.map((notification) => notification.id),
				},
			});
		}
		setSelectedNotifications([]);
		setIsSelectedAll(false);
	};

	const notificationsQueryKey = [
		appId,
		getFullPath(NOTIFICATIONS_URL),
		buildQueryData({
			pageLimit: DEFAULT_PER_PAGE,
			pageOffset: (currentPage - 1) * DEFAULT_PER_PAGE,
			search,
			sortBy: column,
			sortOrder: direction,
			service: serviceFilter,
		}),
	];

	const { mutateAsync: readMarkedNotification } = useMutateData({
		onSuccess: (updatedNotifications: { data: NotificationType[] }) => {
			queryClient.setQueryData(
				notificationsQueryKey,
				(oldData: { data: NotificationType[]; total: number }) => {
					return {
						...oldData,
						data: oldData.data.map((notification: NotificationType) => {
							const matchingNotification = updatedNotifications.data.find(
								(un: NotificationType) => un.id === notification.id,
							);
							if (matchingNotification) {
								return {
									...notification,
									read_at: matchingNotification.read_at,
								};
							}
							return notification;
						}),
					};
				},
			);
		},
	});

	const handleMarkAsRead = async () => {
		await readMarkedNotification({
			method: "PATCH",
			endpoint: getFullPath(NOTIFICATIONS_URL),
			body: selectedNotifications.length
				? {
						ids: selectedNotifications.map((notification) => notification.id),
					}
				: {},
		});
		setSelectedNotifications([]);
		setIsSelectedAll(false);
	};

	if (isError) return <ErrorScreen />;

	const debouncedRefetch = useCallback(
		debounce(() => {
			setIsAwaitFetching(false);
			refetch();
		}, 1000),
		[refetch],
	);

	useEffect(() => {
		if (search.trim()) {
			debouncedRefetch();
		} else setIsAwaitFetching(false);
	}, [search]);

	useEffect(() => {
		refetch();
	}, [direction, currentPage, user, serviceFilter]);

	const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setIsAwaitFetching(true);
		setSearch(e.target.value);
		setCurrentPage(1);
	};

	const handleSort = (column: string) => {
		setColumn(column);
		setDirection(
			direction === SortDirection.ASCENDING
				? SortDirection.DESCENDING
				: SortDirection.ASCENDING,
		);
	};

	const displayHeaders = notificationsListHeaders.map((header, key) =>
		header.name === "checkbox" ? (
			<TableHead
				key={key}
				className={header.name === "checkbox" ? "text-center" : "text-left"}
			>
				<Checkbox
					disabled={notifications?.data?.length === 0}
					checked={isSelectedAll}
					onCheckedChange={(checked: boolean) => {
						setIsSelectedAll(checked);
						if (checked) {
							const newNotifications = notifications?.data.filter(
								(notification: NotificationType) =>
									!selectedNotifications.some(
										(selected) => selected.id === notification.id,
									),
							);
							setSelectedNotifications([
								...selectedNotifications,
								...newNotifications,
							]);
						} else {
							setSelectedNotifications(
								selectedNotifications.filter(
									(item) =>
										!notifications?.data?.some(
											(notification: NotificationType) =>
												notification.id === item.id,
										),
								),
							);
						}
					}}
				/>
			</TableHead>
		) : (
			<TableHead
				key={key}
				sorted={column === header.name ? direction : null}
				onSort={
					header.sortable
						? () => {
								if (header.sortable && !isNoNotifications) {
									handleSort(header.name);
								}
							}
						: undefined
				}
			>
				{t(header.headerName)}
			</TableHead>
		),
	);

	const tableCells = (notification: NotificationType) => {
		return notificationsListHeaders.map((header) => {
			let content: string | React.ReactNode =
				notification[header.name as keyof NotificationType]?.toString();
			const isSelected = selectedNotifications.some(
				(selected) => selected.id === notification.id,
			);
			const severity = notification.severity
				? notification.severity.toLowerCase()
				: NotificationSeverity.SUCCESS;

			const isNotificationRead = notification.read_at;
			const severityIcon =
				severity === NotificationSeverity.ERROR ? (
					<CircleX color="#F1422F" size={24} />
				) : severity === NotificationSeverity.WARN ? (
					<TriangleAlert color="#F6A01B" size={24} />
				) : severity === NotificationSeverity.INFO ? (
					<Info color="#0973DC" size={24} />
				) : (
					<CircleCheck color="#0AA953" size={24} />
				);

			if (header.name === "checkbox") {
				content = (
					<Checkbox
						checked={isSelected}
						onCheckedChange={(checked: boolean) => {
							if (checked) {
								setSelectedNotifications([
									...selectedNotifications,
									notification,
								]);
							} else {
								setSelectedNotifications(
									selectedNotifications.filter(
										(item) => item.id !== notification.id,
									),
								);
							}
						}}
					/>
				);
			}

			if (header.name === "created_at") {
				const { diffHours } = getDifferentHours(notification[header.name]);
				const timeRange = formatDateToDateRange(
					notification[header.name],
					i18n.language,
				);
				const localeDate = formatDateToLocale(
					notification[header.name],
					i18n.language,
				);

				content =
					diffHours < 24 ? (
						<Popup content={localeDate}>
							<p>{t(timeRange)}</p>
						</Popup>
					) : (
						timeRange
					);
			}

			if (header.headerName === "title") {
				content = (
					<span className="cursor-pointer color--primary flex items-center gap-2">
						<div className="flex items-center justify-center w-[24px] h-[24px]">
							{severityIcon}
						</div>
						<p
							className={`font-bold text-16px ${isNotificationRead ? "opacity-70" : ""}`}
						>
							{content}
						</p>
					</span>
				);
			}

			if (header.name === "delete") {
				content = (
					<Button
						variant="ghost"
						className="p-2"
						onClick={() => handleDeleteOne(notification.id)}
					>
						<Trash2 size={20} />
					</Button>
				);
			}

			return (
				<TableCell
					onClick={() => {
						if (header.headerName === "title") {
							handleRead(notification.id);
							navigate(`/telemetry/events/${notification.event_id}`);
						}
					}}
					key={header.name}
					className={`${header.name === "checkbox" || header.name === "delete" ? "text-center" : "text-left"} ${
						isNotificationRead &&
						header.name !== "delete" &&
						header.name !== "checkbox" &&
						header.headerName !== "title"
							? "opacity-70"
							: ""
					}`}
					width={header.width}
				>
					{content || "—"}
				</TableCell>
			);
		});
	};

	const notificationsList = notifications?.data.map(
		(notification: NotificationType, index: number) => {
			return (
				<TableRow
					key={index}
					className={`${!notification.read_at ? "bg-muted/50" : ""} h-[40px]`}
				>
					{tableCells(notification)}
				</TableRow>
			);
		},
	);

	const notificationsNotFound = (
		<TableRow className="hover:bg-transparent">
			<TableCell colSpan="5">
				<div className="flex items-center justify-center">
					<p className="text-center text-lg p-4">{t("noNotifications")}</p>
				</div>
			</TableCell>
		</TableRow>
	);

	const onSelectValueChange = (value: string) => {
		if (value !== "all") {
			setServiceFilter(value);
		} else {
			setServiceFilter("");
		}
	};

	return (
		<Segment>
			<TitleWithCounter
				title={t("notifications")}
				counter={notifications?.total}
			/>
			<div className="flex gap-1">
				<p className="color--grey text-[16px]">
					{t("notificationsDescription")}
				</p>
				<a
					href={HELP_LINK}
					target="_blank"
					rel="noreferrer"
					className="flex items-center gap-1"
				>
					{t("learnMore")} <SquareArrowOutUpRight color="#2185d0" size={16} />
				</a>
			</div>
			<div className="notifications-action__container flex justify-between items-center flex-wrap gap-2">
				<section className="flex gap-2">
					<Input
						placeholder={t("searchByKeyword")}
						value={search}
						variant="search"
						onChange={handleInputSearch}
					/>
					<Select value={serviceFilter} onValueChange={onSelectValueChange}>
						<SelectTrigger>
							<SelectValue placeholder={t("filterByService")} />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{!isFetchingServicesOptions &&
									!isErrorServicesOptions &&
									[{ label: "all", value: "all" }, ...servicesOptions]?.map(
										(option: ServiceOptionType) => (
											<SelectItem key={option.value} value={option.value}>
												{option.label === "all"
													? t(option.label)
													: option.label}
											</SelectItem>
										),
									)}
							</SelectGroup>
						</SelectContent>
					</Select>
				</section>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						className="p-2 color--primary"
						onClick={() => refetch()}
					>
						<RefreshCw size={20} />
					</Button>
					<Button
						variant="outline"
						className="p-2 color--red"
						disabled={selectedNotifications.length === 0}
						onClick={handleDeleteMarked}
					>
						{t("delete")}{" "}
						{selectedNotifications.length > 0 && selectedNotifications.length}
					</Button>
					<Button
						disabled={notifications?.data.length === 0}
						onClick={handleMarkAsRead}
					>
						{selectedNotifications.length === 0
							? t("markAllAsRead")
							: `${t("mark")} ${selectedNotifications.length} ${t("asRead")}`}
					</Button>
				</div>
			</div>

			{isFetching || isAwaitFetching ? (
				<Loader />
			) : (
				<>
					<Table>
						<TableHeader>
							<TableRow>{displayHeaders}</TableRow>
						</TableHeader>
						<TableBody>
							{isNoNotifications ? notificationsNotFound : notificationsList}
						</TableBody>
					</Table>
					<div className="flex justify-between items-center mt-4">
						{!isNoNotifications && (
							<p className="color--grey w-full">
								{selectedNotifications.length} {t("of")} {notifications?.total}{" "}
								{t("rowsSelected")}
							</p>
						)}
						<Paginator
							currentPage={currentPage}
							totalPages={Math.ceil(
								Number(notifications?.total) / DEFAULT_PER_PAGE,
							)}
							onPageChange={setCurrentPage}
							containerClassName="flex justify-end "
						/>
					</div>
				</>
			)}
		</Segment>
	);
};

export default NotificationsList;
