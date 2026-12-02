
import type { Metadata } from "next";

interface PageMetadataOptions {
    title: string;
    description: string;
    path: string;
    image?: string;
    imageAlt?: string;
}

const SITE_NAME = "SkyOzark";

export function createPageMetadata({
    title,
    description,
    path,
    image = "/images/hero-horizon.jpg",
    imageAlt = "SkyOzark architecture and interior design",
}: PageMetadataOptions): Metadata {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    const canonicalPath = path.startsWith("/")
        ? path
        : `/${path}`;

    const imageUrl = image.startsWith("http")
        ? image
        : `${siteUrl || ""}${image}`;

    return {
        title: {
            default: title,
            template: `%s | ${SITE_NAME}`,
        },

        description,

        alternates: {
            canonical: canonicalPath,
        },

        openGraph: {
            title,
            description,
            type: "website",
            siteName: SITE_NAME,
            url: canonicalPath,
            images: [
                {
                    url: imageUrl,
                    alt: imageAlt,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [imageUrl],
        },

        robots: {
            index: true,
            follow: true,
        },
    };
}
