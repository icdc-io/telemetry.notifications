import { dependencies } from "./package.json";

export const mfConfig = (envMode) => ({
	name: "telemetry_notifications",
	filename: "remoteEntry.js",
	exposes: {
		"./notifications": "./src/notifications",
	},
	remotes: {
		container:
			envMode === "development"
				? "host@http://localhost:8000/general.js"
				: "host@/general.js",
	},
	shared: {
		react: {
			singleton: true, // true - load this module once
			strictVersion: true, // only necessary version
			requiredVersion: dependencies.react, // define required module version
		},
		"react-router-dom": {
			singleton: true,
			strictVersion: true,
			requiredVersion: dependencies["react-router-dom"],
		},
		"react-i18next": {
			singleton: true,
			strictVersion: true,
			requiredVersion: dependencies["react-i18next"],
		},
		i18next: {
			singleton: true,
			strictVersion: true,
			requiredVersion: dependencies.i18next,
		},
		"@tanstack/react-query": {
			singleton: true,
			strictVersion: true,
			requiredVersion: dependencies["@tanstack/react-query"],
		},
	},
	types: false,
});
