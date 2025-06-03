import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";
import {
	type BundlerPluginInstance,
	defineConfig,
	loadEnv,
} from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSass } from "@rsbuild/plugin-sass";
import Dotenv from "dotenv-webpack";
import { mfConfig } from "./module-federation.config";

const { publicVars } = loadEnv({ prefixes: ["REACT_APP_"] });

export default ({ envMode }) => {
	return defineConfig({
		server: {
			port: 8047,
		},
		source: {
			define: publicVars,
		},
		tools: {
			rspack: (config, { appendPlugins }) => {
				// config.output?.publicPath = "auto";
				// config?.output?.publicPath = "auto";
				const plugins: BundlerPluginInstance[] = [
					new ModuleFederationPlugin(mfConfig(envMode)),
				];
				if (envMode === "development")
					plugins.push(
						new Dotenv({
							path: "./.env.local",
							safe: true,
						}),
					);
				appendPlugins(plugins);
				return {
					...config,
					output: {
						publicPath: "auto",
					},
				};
			},
		},
		plugins: [
			pluginReact({
				splitChunks: {
					router: false,
					react: false,
				},
			}),
			pluginSass(),
		],
	});
};
