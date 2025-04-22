import { DEFAULT_PER_PAGE, type MockNotificationType, SortDirection, notificationsListHeaders } from "@/constants/initialData";
import { getNotificationsList } from "@/queries/getNotificationsList";
import { buildQueryData } from "@/utilities/buildQueryData";
import { debounce } from "@/utilities/debounce";
import { formatDateToDateRange, formatDateToLocale, getDifferentHours } from "@/utilities/formatDate";
import { Button } from "container/Button";
import ErrorScreen from "container/ErrorScreen";
import { Input } from "container/Input";
import Loader from "container/Loader";
import Paginator from "container/Paginator";
import Popup from "container/Popup";
import { useAppSelector } from "container/ReduxActions";
import { Segment } from "container/Segment";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "container/Select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "container/Table";
import { TitleWithCounter } from "container/TitleWithCounter";
import type { RootState } from "container/compiled-types/src/redux/store";
import { RefreshCw, SquareArrowOutUpRight, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import NotificationRowTitle from "./NotificationRowTitle";

const NotificationsList = () => {
  const { t, i18n } = useTranslation();

  const user = useAppSelector((state: RootState) => state.host.user);

  const vendorDomain = window.location.origin.split(".").slice(-2).join(".");
  const HELP_LINK = `https://docs.${vendorDomain}/${i18n.language}/telemetry`;

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [direction, setDirection] = useState<SortDirection | null>(null);
  const [column, setColumn] = useState<string | null>(null);

  const [filter, setFilter] = useState<string>("");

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
    }),
    {
      enabled: false,
    }
  );

  if (isError) return <ErrorScreen />;

  const debouncedRefetch = useCallback(
    debounce(() => {
      refetch();
    }, 1000),
    [refetch]
  );

  useEffect(() => {
    if (search.trim()) debouncedRefetch();
  }, [search]);

  useEffect(() => {
    refetch();
  }, [direction, currentPage, user]);

  const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (column: string) => {
    setColumn(column);
    setDirection(direction === SortDirection.ASCENDING ? SortDirection.DESCENDING : SortDirection.ASCENDING);
  };

  const displayHeaders = notificationsListHeaders.map((header, key) => (
    <TableHead
      key={key}
      sorted={column === header.name ? direction : null}
      onSort={() => {
        if (header.sortable) {
          handleSort(header.name);
        }
      }}
    >
      {t(header.headerName)}
    </TableHead>
  ));

  const tableCells = (notification: MockNotificationType) => {
    return notificationsListHeaders.map((header) => {
      let content: string | React.ReactNode = notification[header.name as keyof MockNotificationType]?.toString();

      if (header.name === "date") {
        const { diffHours } = getDifferentHours(notification.date);
        const timeRange = formatDateToDateRange(notification.date, t, i18n.language);
        const localeDate = formatDateToLocale(notification.date, i18n.language);

        content =
          diffHours < 24 ? (
            <Popup content={localeDate}>
              <p>{timeRange}</p>
            </Popup>
          ) : (
            timeRange
          );
      }

      if (header.name === "title") {
        content = <NotificationRowTitle notification={notification} />;
      }

      if (header.name === "delete") {
        content = (
          <Button variant="ghost" className="p-2" onClick={() => console.log("delete " + notification.id)}>
            <Trash2 size={20} />
          </Button>
        );
      }

      return (
        <TableCell key={header.name} className={header.name === "checkbox" ? "text-center" : "text-left"}>
          {content}
        </TableCell>
      );
    });
  };

  const notificationsList = notifications?.notificationsData.map((notification: MockNotificationType, index: number) => {
    return (
      <TableRow key={index} className={`${!notification.read ? "bg-muted/50" : ""} h-[40px]`}>
        {tableCells(notification)}
      </TableRow>
    );
  });

  const options = [
    { label: "Test option 1", value: "test-option-1" },
    { label: "Test option 2", value: "test-option-2" },
    { label: "Test option 3", value: "test-option-3" },
  ];

  return (
    <Segment>
      <TitleWithCounter title={t("notifications")} counter={notifications?.total} />
      <div className="flex gap-1">
        <p className="color--grey text-[16px]">{t("notificationsDescription")}</p>
        <a href={HELP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-1">
          {t("learnMore")} <SquareArrowOutUpRight color="#2185d0" size={16} />
        </a>
      </div>
      <div className="notifications-action__container flex justify-between items-center flex-wrap gap-2">
        <section className="flex gap-2">
          <Input placeholder={t("searchByKeyword")} value={search} variant="search" onChange={handleInputSearch} />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger>
              <SelectValue placeholder={t("filterByService")} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </section>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="p-2 color--primary" onClick={() => refetch()}>
            <RefreshCw size={20} />
          </Button>
          <Button>{t("markAllAsRead")}</Button>
        </div>
      </div>

      {isFetching ? (
        <Loader />
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>{displayHeaders}</TableRow>
            </TableHeader>
            <TableBody>{notificationsList}</TableBody>
          </Table>
          <div className="flex justify-between items-center mt-4">
            <Paginator
              currentPage={currentPage}
              totalPages={Math.ceil(Number(notifications?.total) / DEFAULT_PER_PAGE)}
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
