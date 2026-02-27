import { browser, $ } from '@wdio/globals';

export abstract class BasePage {

    protected async waitForElement(selector: string, timeout = 10000) {
        const element = await $(selector);
        await element.waitForDisplayed({ timeout });
        return element;
    }

    protected async tapElement(selector: string) {
        const element = await this.waitForElement(selector);
        await element.click();
    }

    protected async typeText(selector: string, text: string) {
        const element = await this.waitForElement(selector);
        await element.waitForEnabled({ timeout: 5000 });
        await element.click();
        await browser.keys(text.split(''));
    }

    protected async isDisplayed(selector: string, timeout = 5000): Promise<boolean> {
        try {
            const element = await $(selector);
            return element.waitForDisplayed({ timeout });
        } catch {
            return false;
        }
    }
}