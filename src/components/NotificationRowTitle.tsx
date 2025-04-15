import type { MockNotificationType } from "@/constants/initialData";

type NotificationRowTitleType = {
	notification: MockNotificationType;
};

enum NotificationStatus {
	ADD = "add",
	DEL = "del",
	UPD = "upd",
}

const NotificationRowTitle = ({ notification }: NotificationRowTitleType) => {
	const statusColor =
		notification.notificationStatus === NotificationStatus.ADD
			? "color--green"
			: notification.notificationStatus === NotificationStatus.DEL
				? "color--red"
				: "color--orange";

	return (
		<div className="notification-row-title">
			<div className={`w-[40px] ${statusColor} font-bold`}>
				{notification.notificationStatus.toUpperCase()}
			</div>
			<div className={`color--primary ${notification.read ? "" : "font-bold"}`}>
				{notification.title}
			</div>
		</div>
	);
};

export default NotificationRowTitle;
