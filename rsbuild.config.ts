import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";

export default defineConfig({
	html:{
		title: "Microfront Chat",
	},
	plugins: [
		pluginReact(),
		pluginModuleFederation({
			name: "chat",
			exposes: {
				"./button": "./src/Button.tsx",
				"./chat": "./src/components/Chat.tsx",
			},
			shared: {
				"react": { singleton: true, eager: true, requiredVersion: "^18.0.0" },
				"react-dom": { singleton: true, eager: true, requiredVersion: "^18.0.0" }
			  },
		}),
	],
	tools: {
		rspack: (config) => {
			config.output!.publicPath = "auto";
		},
	},
	server: {
		port: 3000,
		headers: {
			"Access-Control-Allow-Origin": "*",
		},
	},
});
