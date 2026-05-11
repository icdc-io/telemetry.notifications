import type { NotificationType } from "@/constants/initialData";

type NotificationRowTitleType = {
	notification: NotificationType;
};

enum NotificationStatus {
	ADD = "add",
	DEL = "del",
	UPD = "upd",
}

const NotificationRowTitle = ({ notification }: NotificationRowTitleType) => {
	const _statusColor =
		notification.severity === NotificationStatus.ADD
			? "color--green"
			: notification.severity === NotificationStatus.DEL
				? "color--red"
				: "color--orange";

	return (
		<div className="notification-row-title">
			{/* <div className={`w-[40px] ${statusColor} font-bold`}>{notification.severity.toUpperCase()}</div> */}
			<div
				className={`color--primary ${notification.read_at ? "" : "font-bold"}`}
			>
				{notification.summary}
			</div>
		</div>
	);
};

export default NotificationRowTitle;
