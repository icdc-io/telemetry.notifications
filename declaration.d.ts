declare module "*.module.css";

declare module "*.svg" {
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	const content: any;
	export default content;
}

declare module "*.png" {
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	const content: any;
	export default content;
}

declare module "container/Api";
declare module "container/Button";
declare module "container/CopyButton";
declare module "container/Input";
declare module "container/ReduxActions";
declare module "container/ReturnBaseUrl";
declare module "container/Paginator";
declare module "container/ErrorScreen";
declare module "container/Loader";
declare module "container/Table";
declare module "container/Popup";
declare module "container/Segment";
declare module "container/TitleWithCounter";
declare module "container/CodeSnippet";
declare module "container/Separator";
declare module "container/Tooltip";
declare module "container/Popup";
declare module "container/GeneralSelect";
