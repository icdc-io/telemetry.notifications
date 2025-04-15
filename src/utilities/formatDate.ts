export const formatDateToLocale = (timeUnixNano: string, lang: string) => {
	const milliseconds = Number(timeUnixNano) / 1000000;
	const date = new Date(milliseconds);

	const offsetHours = -date.getTimezoneOffset() / 60;
	const offsetString = `UTC${offsetHours >= 0 ? "+" : ""}${offsetHours}`;

	return `${date.toLocaleString(lang === "ru" ? "ru-RU" : "en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
	})} (${offsetString})`;
};

export const getDifferentHours = (timeUnixNano: string) => {
	const milliseconds = Number(timeUnixNano) / 1000000;
	const date = new Date(milliseconds);
	const now = new Date();
	const diffMs = now.getTime() - date.getTime();
	const diffMinutes = Math.floor(diffMs / (1000 * 60));
	const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
	return { diffMinutes, diffHours };
};

type TimeFormsType = {
	one: string;
	few: string;
	many: string;
};

export const formatDateToDateRange = (
	timeUnixNano: string,
	t: (key: string) => string,
	lang: string,
) => {
	const { diffMinutes, diffHours } = getDifferentHours(timeUnixNano);

	// Helper function for Russian pluralization
	const getPluralForm = (number: number, forms: TimeFormsType) => {
		if (number % 100 >= 11 && number % 100 <= 14) {
			return forms.many;
		}
		if (number % 10 === 1) {
			return forms.one;
		}
		if (number % 10 >= 2 && number % 10 <= 4) {
			return forms.few;
		}
		return forms.many;
	};

	if (diffMinutes < 1) {
		return t("lessThan1MinuteAgo");
	}

	if (diffMinutes < 60) {
		const minuteForms: TimeFormsType = {
			one: t("minuteAgo"),
			few: t("fewMinutesAgo"),
			many: t("manyMinutesAgo"),
		};
		return `${diffMinutes} ${getPluralForm(diffMinutes, minuteForms)}`;
	}

	if (diffHours < 24) {
		const hourForms: TimeFormsType = {
			one: t("hourAgo"),
			few: t("fewHourAgo"),
			many: t("manyHoursAgo"),
		};
		return `${diffHours} ${getPluralForm(diffHours, hourForms)}`;
	}

	return formatDateToLocale(timeUnixNano, lang);
};

export const getFormattedDate = (date: Date | null, defaultValue: string) => {
	return date ? date.toISOString() : defaultValue;
};
