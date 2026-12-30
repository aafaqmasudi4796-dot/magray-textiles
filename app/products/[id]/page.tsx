import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import ProductDetailClient from '../../Components/ProductDetailClient';
import { allFabrics, getFabricById, getRelatedFabrics } from '../../lib/catalog';
import { absoluteUrl } from '../../lib/siteConfig';

export function generateStaticParams() {
    return allFabrics.map((fabric) => ({ id: fabric.id }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const fabric = getFabricById(id);
    if (!fabric) {
        return { title: 'Fabric Not Found | Magray Textiles' };
    }
    const url = absoluteUrl(`/products/${fabric.id}`);
    const imageUrl = absoluteUrl(fabric.image);
    return {
        title: `${fabric.name} Fabric | Magray Textiles Collection`,
        description: `${fabric.description} Typical GSM: ${fabric.typicalGsm}. Available in ${fabric.cuts}. Request a quotation directly from Magray Textiles, Srinagar.`,
        alternates: { canonical: url },
        openGraph: {
            type: 'article',
            title: `${fabric.name} | Magray Textiles`,
            description: fabric.description,
            url,
            images: [{ url: imageUrl, alt: fabric.alt }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${fabric.name} | Magray Textiles`,
            description: fabric.description,
            images: [imageUrl],
        },
    };
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const fabric = getFabricById(id);
    if (!fabric) notFound();

    const related = getRelatedFabrics(fabric, 4);
    const productUrl = absoluteUrl(`/products/${fabric.id}`);

    // Product structured data explicitly WITHOUT price or offers
    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${fabric.name} Fabric`,
        description: fabric.description,
        image: [absoluteUrl(fabric.image)],
        category: `${fabric.category} Textile`,
        material: fabric.composition,
        brand: {
            '@type': 'Brand',
            name: 'Magray Textiles',
        },
        url: productUrl,
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: absoluteUrl('/'),
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Collection',
                item: absoluteUrl('/products'),
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: fabric.name,
                item: productUrl,
            },
        ],
    };

    return (
        <main className="min-h-screen flex flex-col justify-between bg-[#FAF7F2] dark:bg-[#110E0D]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <div>
                <Navbar />
                <ProductDetailClient fabric={fabric} related={related} />
            </div>
            <Footer />
        </main>
    );
}
