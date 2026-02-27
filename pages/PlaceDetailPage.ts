import { BasePage } from './BasePage';

export class PlaceDetailPage extends BasePage {

    private get placeName() {
        return '//android.widget.TextView[contains(@content-desc, "Packeta")]';
    }

    private get placeAddress() {
        return '//android.widget.TextView[contains(@text, "2408")]';
    }

    async getPlaceName(): Promise<string> {
        const element = await this.waitForElement(this.placeName);
        return element.getText();
    }

    async getPlaceAddress(): Promise<string> {
        const element = await this.waitForElement(this.placeAddress);
        return element.getText();
    }

    async isPlaceDetailLoaded(): Promise<boolean> {
        return this.isDisplayed(this.placeName);
    }
}