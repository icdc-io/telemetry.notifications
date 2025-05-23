export const formatDateToLocale = (dateString: string, lang: string) => {
	const date = new Date(dateString);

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

export const getDifferentHours = (dateString: string) => {
	const date = new Date(dateString);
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
	lang: string,
): string => {
	const { diffMinutes, diffHours } = getDifferentHours(timeUnixNano);

	if (diffHours >= 24) return formatDateToLocale(timeUnixNano, lang);

	const rtf = new Intl.RelativeTimeFormat(lang, {
		style: "long",
	});

	if (diffHours >= 1) {
		return rtf.format(-diffHours, "hours");
	}

	if (diffMinutes >= 1) {
		return rtf.format(-diffMinutes, "minutes");
	}

	return "lessThan1MinuteAgo";
};

export const getFormattedDate = (date: Date | null, defaultValue: string) => {
	return date ? date.toISOString() : defaultValue;
};
