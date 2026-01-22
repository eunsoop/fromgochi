const CachedAssets = {};

export class Asset {
    constructor(url) {
        CachedAssets[url] = this;
        this.url = url;
        this.image = new Image();
        this.image.src = url;
    }

    getId() {
        return this.id;
    }

    getImage() {
        return this.image;
    }

    getUrl() {
        return this.url;
    }

    static get(url) {
        return CachedAssets[url];
    }

    static getOrLoad(url) {
        if (CachedAssets[url]) {
            return CachedAssets[url];
        } else {
            return new Asset(url);
        }
    }
}

