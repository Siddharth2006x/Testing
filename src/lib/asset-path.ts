
export function assetPath(src: string): string {
    if (!src) return src;

    if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) {
        return src;
    }

    return src.startsWith("/") ? src : `/${src}`;
}
