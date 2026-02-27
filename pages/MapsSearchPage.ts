import { BasePage } from './BasePage';

export class MapsSearchPage extends BasePage {

    private get searchBarTrigger() {
        return '~Search here';
    }

    private get searchInput() {
        return '//android.widget.EditText[@resource-id="com.google.android.apps.maps:id/search_omnibox_edit_text"]';
    }

    private suggestionResult(query: string) {
        return `//android.widget.TextView[@text="${query}"]`;
    }

    async openSearchAndType(query: string) {
        await this.tapElement(this.searchBarTrigger);
        await this.waitForElement(this.searchInput);
        await this.typeText(this.searchInput, query);
        await this.waitForElement(this.suggestionResult(query));
        await this.tapElement(this.suggestionResult(query));
    }
}