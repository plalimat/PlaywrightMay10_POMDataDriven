export class KitchenPage {

    constructor(page) {
        this.page = page;
        this.kitchenHeading = page.getByRole('heading', { name: 'The Kitchen' });
    }

    async openWebsite() {
        await this.page.goto('https://kitchen.applitools.com/');
    }

    async getKitchenCount() {
        return await this.kitchenHeading.count();
    }

    async isKitchenVisible() {
        return await this.kitchenHeading.isVisible();
    }

}