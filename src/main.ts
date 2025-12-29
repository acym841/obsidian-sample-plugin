import { Editor, MarkdownPostProcessor, MarkdownPreviewRenderer, MarkdownView, Plugin, PluginSettingTab, Setting } from 'obsidian';

import {CalendarViewRenderer} from './view/calendar_view_renderer';

export default class CalendarViewPlugin extends Plugin {
    private markdownProcessor: MarkdownPostProcessor;
    
    async onload() {
        // This adds a command that can be triggered in the command palette
        this.addCommand({
            id: 'insert-calendar-view',
            name: 'Insert Calendar View',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                // Insert the snippet into the editor
                editor.replaceSelection(`\`\`\`calendar-view\n\`\`\``);
            }
        });

        this.markdownProcessor = this.registerMarkdownCodeBlockProcessor("calendar-view", (source, el, ctx) => {
            // 'source' is the list of events from the code block
            // 'el' is the HTML element to render the UI in
            const renderer = new CalendarViewRenderer(this.app, el, source);
            renderer.render();
        });
    }

    onunload() {
        MarkdownPreviewRenderer.unregisterPostProcessor(this.markdownProcessor);
    }
}