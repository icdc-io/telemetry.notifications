import { useQueryClient } from "@tanstack/react-query";
import { getAppId } from "container/Api";
import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.scss";
import { useSpecificTranslations } from "container/useSpecificTranslations";
import NotificationsList from "./components/NotificationsList";

const Notifications = () => {
	const queryClient = useQueryClient();
	const location = useLocation();

	const { isReady } = useSpecificTranslations(
		new URL(__webpack_public_path__).origin,
	);

	useEffect(() => {
		return () => {
			const appId = getAppId(location.pathname);
			queryClient.removeQueries({ queryKey: [appId], exact: false });
		};
	}, []);

	if (!isReady) {
		return null;
	}

	return (
		<div className="telemetry_notifications">
			<Routes>
				<Route path={"/"} index element={<NotificationsList />} />
				<Route path="*" element={<Navigate to={"/"} replace />} />
			</Routes>
		</div>
	);
};

export default Notifications;
