import type { Metadata } from 'next';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import PracticalLabApp from '../Components/lab/PracticalLabApp';
import { absoluteUrl } from '../lib/siteConfig';

export const metadata: Metadata = {
    title: 'Stitching & Textile Practical Lab | Magray Textiles',
    description:
        'Interactive educational virtual lab by Magray Textiles featuring sewing machine anatomy, live stitch simulator, fabric learning lab, Kashmiri traditional embroidery courses, practical assessments, and progress tracking.',
    alternates: { canonical: absoluteUrl('/practical-lab') },
    openGraph: {
        title: 'Stitching & Textile Practical Lab | Magray Textiles',
        description:
            'Interactive sewing machine anatomy, stitch simulator, fabric guide, Kashmiri embroidery lab, and assessments.',
        url: absoluteUrl('/practical-lab'),
    },
};

export default function PracticalLabPage() {
    return (
        <>
            <Navbar overDarkHero />
            <PracticalLabApp />
            <Footer />
        </>
    );
}
