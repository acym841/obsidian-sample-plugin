import { App, Plugin, PluginSettingTab, Setting } from 'obsidian';

export interface PluginSettings {
	mySetting: string;
}

const DEFAULT_SETTINGS: PluginSettings = {
	mySetting: 'default'
}

export class SettingsManager {
	app: App;
	plugin: Plugin;
	settings: PluginSettings = DEFAULT_SETTINGS;

	constructor(app: App, plugin: Plugin) {
		this.app = app;
		this.plugin = plugin;
	}

	async loadSettings() {
		this.settings = Object.assign(this.settings, DEFAULT_SETTINGS, await this.plugin.loadData());
		this.addSettingTabs();
	}

	async updateSettings(partial: Partial<PluginSettings>) {
		this.settings = Object.assign(this.settings, partial);
		await this.plugin.saveData(this.settings);
	}

	private addSettingTabs() {
		this.plugin.addSettingTab(new SettingTab(this));
	}
}

class SettingTab extends PluginSettingTab {
	manager: SettingsManager;

	get settings(): PluginSettings {
		return this.manager.settings;
	}

	constructor(manager: SettingsManager) {
		super(manager.app, manager.plugin);
		this.manager = manager;
	}

	display(): void {
		const {containerEl} = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Setting #1')
			.setDesc('It\'s a secret')
			.addText(text => text
				.setPlaceholder('Enter your secret')
				.setValue(this.settings.mySetting)
				.onChange(async (value) => {
					await this.manager.updateSettings({mySetting: value});
				}));
	}
}