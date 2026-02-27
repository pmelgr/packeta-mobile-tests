import { MapsSearchPage } from '../pages/MapsSearchPage';
import { PlaceDetailPage } from '../pages/PlaceDetailPage';

describe('Google Maps - Packeta Group search', () => {

    let searchPage: MapsSearchPage;
    let detailPage: PlaceDetailPage;

    before(async () => {
        searchPage = new MapsSearchPage();
        detailPage = new PlaceDetailPage();
    });

    it('should find Packeta Group and verify name and address', async () => {
        await searchPage.openSearchAndType('Packeta Group');

        const isLoaded = await detailPage.isPlaceDetailLoaded();
        expect(isLoaded).toBe(true);

        const placeName = await detailPage.getPlaceName();
        expect(
            placeName.includes('Packeta Group') || placeName.includes('Packeta s.r.o.')
        ).toBe(true);

        const placeAddress = await detailPage.getPlaceAddress();
        expect(placeAddress).toContain('Českomoravská 2408');
        expect(placeAddress).toContain('Praha 9');
    });
});