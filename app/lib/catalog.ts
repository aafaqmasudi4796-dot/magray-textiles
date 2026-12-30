export type FabricCategory = 'Natural' | 'Luxury' | 'Sheer' | 'Everyday';

export interface ProductFabric {
    id: string;
    name: string;
    tag: string;
    category: FabricCategory;
    image: string;
    alt: string;
    gallery?: { src: string; alt: string; caption: string }[];
    description: string;
    composition: string;
    typicalGsm: string;
    texture: string;
    properties: string;
    uses: string;
    care: string;
    note?: string;
    cuts: string;
    cutOptions?: string[];
    badgeColor: string;
    gradient: string;
}

export const BUSINESS_CONTACT = {
    brand: 'Magray Textiles',
    phoneDisplay: '+91 7889330874',
    phoneRaw: '917889330874',
    email: 'irshadsuhaib858@gmail.com',
    mainAddress:
        '11, Barbar Shah, Satu Payeen, Near Saboor Shrine, Srinagar, Jammu and Kashmir 190001',
    secondaryAddress:
        'Molvi Chowk Doorch Wani, Lolab, Kupwara, Jammu and Kashmir 193223',
    hours: 'Mon – Sat, 9:00 AM – 7:00 PM IST',
} as const;

export const allFabrics: ProductFabric[] = [
    {
        id: 'cotton',
        name: 'Cotton',
        tag: 'Everyday Breathability',
        category: 'Natural',
        image: '/images/fabrics/cotton.webp',
        alt: 'Close-up photograph of colorful handwoven Indian cotton check fabric showing fine interlacing threads',
        gallery: [
            {
                src: '/images/fabrics/cotton.webp',
                alt: 'Handwoven Indian cotton check weave close-up',
                caption: 'Close-up weave detail',
            },
            {
                src: '/images/hero/hero-thaan.webp',
                alt: 'Wooden handloom strung with natural warp threads',
                caption: 'Traditional loom preparation',
            },
        ],
        description:
            'Cotton is a natural fibre obtained from the cotton plant. It is soft, breathable, lightweight and highly comfortable, making it suitable for everyday clothing and all-season wear.',
        composition: '100% natural cotton (or blended)',
        typicalGsm: '100–250',
        texture: 'Soft, smooth and breathable',
        properties: 'Absorbent, durable and skin-friendly',
        uses: 'Shirts, T-shirts, dresses, kurtas and bedsheets.',
        care: 'Machine wash; moderate ironing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#3F0D18] border-[#D9CBB6]',
        gradient: 'from-[#1C1615]/85 to-[#2D1A1E]/80',
    },
    {
        id: 'linen',
        name: 'Linen',
        tag: 'Crisp Natural Flax',
        category: 'Natural',
        image: '/images/fabrics/linen.webp',
        alt: 'Macro photograph of natural unbleached flax linen fabric weave in soft daylight',
        gallery: [
            {
                src: '/images/fabrics/linen.webp',
                alt: 'Natural unbleached flax linen macro weave',
                caption: 'Raw flax basket-weave texture',
            },
            {
                src: '/images/hero/hero-thaan.webp',
                alt: 'Sunlit loom warp threads prepared for natural weaving',
                caption: 'Handloom warp craft',
            },
        ],
        description:
            'Linen is a premium natural fabric made from flax plant fibres. It is known for its excellent breathability, cooling properties and elegant natural texture.',
        composition: '100% flax linen (or blended)',
        typicalGsm: '120–250',
        texture: 'Crisp, slightly coarse and textured',
        properties: 'Highly breathable, moisture-absorbent and strong',
        uses: 'Summer shirts, trousers, dresses and suits.',
        care: 'Gentle washing; iron while slightly damp.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#5C441D] border-[#D9CBB6]',
        gradient: 'from-[#1C1615]/85 to-[#332719]/80',
    },
    {
        id: 'silk',
        name: 'Silk',
        tag: 'Royal Protein Luster',
        category: 'Luxury',
        image: '/images/fabrics/silk.webp',
        alt: 'Lustrous amber silk warp threads wound onto a traditional wooden Indian handloom',
        gallery: [
            {
                src: '/images/fabrics/silk.webp',
                alt: 'Lustrous amber silk warp threads on a wooden handloom',
                caption: 'Natural mulberry warp sheen',
            },
            {
                src: '/images/hero/hero-gold.webp',
                alt: 'Dark silk embellished with antique gold zari paisley motifs',
                caption: 'Heritage zari silk detail',
            },
        ],
        description:
            'Silk is a luxurious natural protein fibre produced by silkworms. It is admired for its smooth surface, natural shine, elegant drape and premium appearance.',
        composition: '100% natural silk (or blended)',
        typicalGsm: '30–100',
        texture: 'Exceptionally smooth and soft',
        properties: 'Lustrous, lightweight and temperature-regulating',
        uses: 'Sarees, gowns, scarves, dresses and luxury garments.',
        care: 'Prefer professional dry cleaning.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#5A1424]/90 text-[#F5EFE6] border-[#A67C37]/50',
        gradient: 'from-[#2A0E16]/85 to-[#1C1615]/85',
    },
    {
        id: 'wool',
        name: 'Wool',
        tag: 'Insulating Natural Warmth',
        category: 'Natural',
        image: '/images/fabrics/wool.webp',
        alt: 'Macro photograph of traditional Kashmiri floral chain-stitch wool embroidery on a vibrant teal shawl',
        gallery: [
            {
                src: '/images/fabrics/wool.webp',
                alt: 'Kashmiri floral chain-stitch embroidery on teal wool shawl',
                caption: 'Embroidered Kashmiri wool surface',
            },
            {
                src: '/images/hero/hero-needlework.webp',
                alt: 'Master Kashmiri weaver at a traditional wooden handloom in Srinagar',
                caption: 'Srinagar handloom weaving',
            },
        ],
        description:
            'Wool is a natural animal fibre commonly obtained from sheep. It provides excellent insulation and warmth while remaining breathable and comfortable.',
        composition: '100% wool (or blended)',
        typicalGsm: '150–400',
        texture: 'Soft, warm and slightly fuzzy',
        properties: 'Insulating, elastic and moisture-regulating',
        uses: 'Sweaters, coats, jackets, suits and winter wear.',
        care: 'Gentle hand wash or dry clean, depending on the garment.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#1C1917] border-[#D9CBB6]',
        gradient: 'from-[#141A21]/85 to-[#1C1615]/85',
    },
    {
        id: 'polyester',
        name: 'Polyester',
        tag: 'Durable & Quick-Drying',
        category: 'Everyday',
        image: '/images/fabrics/polyester.webp',
        alt: 'Close-up photograph of water droplet beading on tightly woven water-resistant polyester fabric',
        description:
            'Polyester is a synthetic fabric made from polymer-based fibres. It is popular for its durability, wrinkle resistance, quick-drying properties and easy maintenance.',
        composition: '100% polyester (or blended)',
        typicalGsm: '50–250',
        texture: 'Smooth, soft or slightly textured',
        properties: 'Durable, wrinkle-resistant and quick-drying',
        uses: 'Sportswear, uniforms, dresses, jackets and casual clothing.',
        care: 'Machine wash; low-temperature ironing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#2F373D] border-[#D9CBB6]',
        gradient: 'from-[#161B20]/85 to-[#1C1615]/85',
    },
    {
        id: 'rayon-viscose',
        name: 'Rayon / Viscose',
        tag: 'Fluid Regenerated Cellulose',
        category: 'Everyday',
        image: '/images/fabrics/rayon.webp',
        alt: 'Detailed view of a golden and indigo cashmere-silk-viscose paisley shawl with hand-knotted fringe',
        description:
            'Rayon, commonly sold as viscose, is a regenerated cellulose fibre generally made from wood pulp. It offers a soft feel, fluid drape and appearance similar to natural fibres.',
        composition: 'Regenerated cellulose',
        typicalGsm: '80–180',
        texture: 'Smooth, soft and silky',
        properties: 'Breathable, absorbent and beautifully draped',
        uses: 'Dresses, kurtis, shirts, skirts and scarves.',
        care: 'Gentle washing; avoid excessive wringing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#3B332A] border-[#D9CBB6]',
        gradient: 'from-[#1B1814]/85 to-[#141E22]/85',
    },
    {
        id: 'velvet',
        name: 'Velvet',
        tag: 'Plush Dense Pile',
        category: 'Luxury',
        image: '/images/fabrics/velvet.webp',
        alt: 'Macro photograph of deep crimson plush velvet fabric folds catching natural sheen',
        gallery: [
            {
                src: '/images/fabrics/velvet.webp',
                alt: 'Deep crimson plush velvet folds catching light',
                caption: 'Crimson cut-pile drape',
            },
            {
                src: '/images/hero/hero-velvet.webp',
                alt: 'Forest emerald plush velvet texture close-up',
                caption: 'Emerald velvet finish',
            },
        ],
        description:
            'Velvet is a luxurious fabric characterised by a dense, short pile that gives it a soft touch and rich appearance. It can be produced using silk, cotton, polyester or blended fibres.',
        composition: 'Silk, cotton, polyester or blends',
        typicalGsm: '180–350',
        texture: 'Plush, soft and dense',
        properties: 'Rich appearance, smooth pile and warmth',
        uses: 'Evening gowns, blazers, jackets, ethnic wear and upholstery.',
        care: 'Professional dry cleaning is generally recommended.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#5A1424]/90 text-[#F5EFE6] border-[#A67C37]/50',
        gradient: 'from-[#320C16]/85 to-[#1C1615]/85',
    },
    {
        id: 'chiffon',
        name: 'Chiffon',
        tag: 'Delicate Sheer Twist',
        category: 'Sheer',
        image: '/images/fabrics/chiffon.webp',
        alt: 'Row of sheer flowing chiffon dupattas with delicate lace edging in crimson, saffron, peach, and indigo',
        description:
            'Chiffon is a lightweight, sheer fabric made with fine, tightly twisted yarns. It has a delicate appearance and flowing drape, making it popular for elegant garments.',
        composition: 'Silk, polyester or nylon',
        typicalGsm: '20–60',
        texture: 'Lightweight, airy and slightly grainy',
        properties: 'Transparent, fluid and delicate',
        uses: 'Sarees, dupattas, scarves, gowns and overlays.',
        care: 'Gentle hand washing or dry cleaning.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#4C392E] border-[#D9CBB6]',
        gradient: 'from-[#1C1615]/80 to-[#2B1F24]/85',
    },
    {
        id: 'makhmal',
        name: 'Makhmal',
        tag: 'Traditional Kashmiri Velvet',
        category: 'Luxury',
        image: '/images/fabrics/makhmal.webp',
        alt: 'Close-up of traditional hand-embroidered floral Kashmiri motifs on rich dark Pashmina twill',
        gallery: [
            {
                src: '/images/fabrics/makhmal.webp',
                alt: 'Hand-embroidered floral Kashmiri motifs on dark cloth',
                caption: 'Heritage embroidered finish',
            },
            {
                src: '/images/hero/hero-bridal.webp',
                alt: 'Antique Kashmiri Amlikar paisley needlework detail',
                caption: 'Traditional Amlikar border inspiration',
            },
            {
                src: '/images/craft/kashmiri-tilla.webp',
                alt: 'Master artisan hand-embroidering gold tilla work',
                caption: 'Gold tilla handcraft pairing',
            },
        ],
        description:
            'Makhmal is the traditional Urdu/Hindi name for velvet. It is a rich, soft and plush fabric with a raised pile surface, traditionally associated with luxury and traditional clothing.',
        composition: 'Silk, cotton, polyester or blends',
        typicalGsm: '180–350',
        texture: 'Thick, soft and velvety',
        properties: 'Luxurious finish, warmth and rich colour depth',
        uses: 'Traditional suits, sherwanis, bridal wear, shawls and decorative garments.',
        care: 'Prefer professional dry cleaning.',
        note: 'Makhmal and velvet refer to the same fabric category, so their specifications are generally identical.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#5A1424]/90 text-[#F5EFE6] border-[#A67C37]/50',
        gradient: 'from-[#2A1014]/90 to-[#1C1615]/85',
    },
    {
        id: 'georgette',
        name: 'Georgette',
        tag: 'Grainy Crêpe Fall',
        category: 'Sheer',
        image: '/images/fabrics/georgette.webp',
        alt: 'Macro photograph of lightweight fine ivory georgette fabric showing soft crinkled weave texture',
        description:
            'Georgette is a lightweight, flowing fabric traditionally made from silk and also available in synthetic fibres. Its slightly crinkled texture gives garments an elegant and graceful appearance.',
        composition: 'Silk, polyester or viscose',
        typicalGsm: '40–100',
        texture: 'Grainy, slightly rough and flowing',
        properties: 'Lightweight, semi-sheer and drapable',
        uses: 'Sarees, dresses, gowns, kurtis and dupattas.',
        care: 'Gentle washing or dry cleaning.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#3F352E] border-[#D9CBB6]',
        gradient: 'from-[#1D1815]/80 to-[#2B2520]/80',
    },
    {
        id: 'satin',
        name: 'Satin',
        tag: 'Glossy Front & Liquid Shine',
        category: 'Luxury',
        image: '/images/fabrics/satin.webp',
        alt: 'Macro photograph of lustrous ivory satin drapery showcasing smooth glossy sheen',
        description:
            'Satin is a fabric characterised by a glossy front surface and a relatively dull back. Its smooth finish and elegant shine make it popular for premium fashion and occasion wear.',
        composition: 'Silk, polyester, nylon or viscose',
        typicalGsm: '80–200',
        texture: 'Smooth, glossy and slippery',
        properties: 'Lustrous, soft and fluid',
        uses: 'Nightwear, gowns, bridal dresses, blouses and linings.',
        care: 'Gentle washing; low-temperature ironing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#5A1424]/90 text-[#F5EFE6] border-[#A67C37]/50',
        gradient: 'from-[#2A2018]/85 to-[#1C1615]/85',
    },
    {
        id: 'lace',
        name: 'Lace',
        tag: 'Openwork Pattern & Filigree',
        category: 'Luxury',
        image: '/images/fabrics/lace.webp',
        alt: 'Rolls of delicate floral openwork lace fabric in ivory, cream, and black inside a textile workshop',
        description:
            'Lace is a decorative openwork textile created through intricate loops, knots or embroidery patterns. It is widely used to add elegance and delicate detailing to garments.',
        composition: 'Cotton, silk, nylon or polyester',
        typicalGsm: '30–150',
        texture: 'Delicate, patterned and sometimes raised',
        properties: 'Decorative, lightweight and often transparent',
        uses: 'Bridal gowns, dresses, sleeves, dupattas and garment borders.',
        care: 'Gentle hand washing; avoid snagging.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#5A1424]/90 text-[#F5EFE6] border-[#A67C37]/50',
        gradient: 'from-[#23191D]/85 to-[#1C1615]/85',
    },
    {
        id: 'muslin',
        name: 'Muslin',
        tag: 'Gossamer Plain-Weave Cotton',
        category: 'Natural',
        image: '/images/fabrics/muslin.webp',
        alt: 'Macro photograph of soft unbleached plain-weave muslin cotton cloth in natural light',
        description:
            'Muslin is a lightweight, plain-weave fabric traditionally made from cotton. It is valued for its softness, breathability and versatility in clothing and textile applications.',
        composition: 'Usually 100% cotton',
        typicalGsm: '40–120',
        texture: 'Soft, lightweight and finely woven',
        properties: 'Breathable, absorbent and comfortable',
        uses: 'Baby clothing, summer dresses, kurtas, scarves and garment samples.',
        care: 'Machine wash or gentle hand wash.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#3F382F] border-[#D9CBB6]',
        gradient: 'from-[#211D19]/80 to-[#1C1615]/85',
    },
    {
        id: 'check',
        name: 'Check',
        tag: 'Classic Plaid & Tartan Weave',
        category: 'Everyday',
        image: '/images/fabrics/check.webp',
        alt: 'Rolls of woven check, buffalo plaid, and tartan textile fabrics in royal blue, crimson red, burgundy, navy, and charcoal tones',
        description:
            'Check fabric features classic yarn-dyed criss-cross, plaid, buffalo, and tartan patterns woven directly into the cloth for lasting colour depth and timeless casual-to-smart versatility.',
        composition: 'Cotton, wool-blend, flannel or polyester blends',
        typicalGsm: '120–280',
        texture: 'Soft brushed flannel or crisp yarn-dyed twill',
        properties: 'Yarn-dyed durability, versatile patterning and easy tailoring',
        uses: 'Shirts, kurtas, winter pherans, trousers, dresses, jackets and scarves.',
        care: 'Machine wash cold or gentle hand wash; iron on medium setting.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#5A1424] border-[#D9CBB6]',
        gradient: 'from-[#321016]/85 to-[#1C1615]/85',
    },
    {
        id: 'organza',
        name: 'Organza',
        tag: 'Crisp Luminous Sheer',
        category: 'Sheer',
        image: '/images/fabrics/organza.webp',
        alt: 'Macro photograph of luminous blush-peach sheer organza fabric catching delicate light along crisp folds',
        description:
            'Organza is a crisp, lightweight plain-weave sheer fabric valued for its translucent shimmer and architectural drape. It holds sculpted pleats, layered sleeves, and bridal silhouettes effortlessly.',
        composition: 'Pure silk, nylon or polyester',
        typicalGsm: '25–65',
        texture: 'Crisp, airy and subtly luminous',
        properties: 'Sheer structure, delicate volume and fine sheen',
        uses: 'Dupattas, bridal veils, sarees, statement sleeves and festive overlays.',
        care: 'Dry clean or gentle cold hand wash; steam softly on low heat.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#5A2D28] border-[#D9CBB6]',
        gradient: 'from-[#341E1C]/80 to-[#1C1615]/85',
    },
    {
        id: 'crepe',
        name: 'Crepe',
        tag: 'Pebbled Fluid Drape',
        category: 'Everyday',
        image: '/images/fabrics/crepe.webp',
        alt: 'Macro photograph of champagne cream satin-back crepe textile displaying crisp pebbled surface weave alongside a glossy satin seam',
        description:
            'Crepe is woven with tightly twisted yarns to create a distinctive finely pebbled texture and graceful, wrinkle-resistant fall. Available in matte crepe de chine and luminous satin-back variants.',
        composition: 'Silk, viscose, wool or polyester blends',
        typicalGsm: '90–200',
        texture: 'Lightly pebbled, smooth and fluid',
        properties: 'Wrinkle-resistant, flattering drape and soft matte sheen',
        uses: 'Ethnic suits, kurtas, evening dresses, blouses and tailored trousers.',
        care: 'Gentle wash or dry clean depending on fiber content; press inside out.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#4B3A24] border-[#D9CBB6]',
        gradient: 'from-[#282015]/80 to-[#1C1615]/85',
    },
    {
        id: 'denim',
        name: 'Denim',
        tag: '3×1 Indigo Cotton Twill',
        category: 'Everyday',
        image: '/images/fabrics/denim.webp',
        alt: 'Close-up photograph of classic indigo woven cotton denim twill with double gold topstitching and copper rivet',
        description:
            'Denim is a rugged warp-faced cotton twill fabric recognised by its diagonal weave ridge. Prized for strength and structure, it develops rich natural character over years of wear.',
        composition: '100% cotton (or cotton-elastane blends)',
        typicalGsm: '250–450',
        texture: 'Sturdy diagonal twill weave',
        properties: 'Highly durable, structured and breathable',
        uses: 'Trousers, chore jackets, overshirts, skirts, co-ords and structured bags.',
        care: 'Machine wash cold inside out; hang dry in shade.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#1C2A3B] border-[#D9CBB6]',
        gradient: 'from-[#141D29]/85 to-[#1C1615]/85',
    },
    {
        id: 'khadi',
        name: 'Khadi',
        tag: 'Handspun Indian Heritage',
        category: 'Natural',
        image: '/images/fabrics/khadi.webp',
        alt: 'Traditional wooden Indian charkha spinning wheel with handspun white cotton yarn representing heritage Khadi weaving',
        description:
            'Khadi is an authentic handspun and handwoven natural fabric spun traditionally on a wooden charkha. Its subtle organic slub weave stays remarkably cool in summer and gently insulating in winter.',
        composition: '100% handspun cotton (also silk & wool khadi)',
        typicalGsm: '110–220',
        texture: 'Artisanal organic slub, soft and breathable',
        properties: 'Eco-friendly, all-season comfort and softens with every wash',
        uses: 'Kurtas, Nehru jackets, shirts, sarees, stoles and heritage home textiles.',
        care: 'Gentle cold wash with mild detergent; iron slightly damp.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-[#F2ECE1] text-[#5C441D] border-[#D9CBB6]',
        gradient: 'from-[#2A2018]/85 to-[#1C1615]/85',
    },
];

export const FABRIC_CATEGORIES: { label: string; value: 'ALL' | FabricCategory; count: number }[] = [
    { label: 'All Fabrics', value: 'ALL', count: allFabrics.length },
    { label: 'Natural Fibers', value: 'Natural', count: allFabrics.filter((f) => f.category === 'Natural').length },
    { label: 'Luxury & Festive', value: 'Luxury', count: allFabrics.filter((f) => f.category === 'Luxury').length },
    { label: 'Sheer & Flowing', value: 'Sheer', count: allFabrics.filter((f) => f.category === 'Sheer').length },
    { label: 'Everyday & Blends', value: 'Everyday', count: allFabrics.filter((f) => f.category === 'Everyday').length },
];

export function getFabricById(id: string): ProductFabric | undefined {
    return allFabrics.find((f) => f.id === id);
}

export function getRelatedFabrics(fabric: ProductFabric, limit = 4): ProductFabric[] {
    const sameCategory = allFabrics.filter((f) => f.category === fabric.category && f.id !== fabric.id);
    const others = allFabrics.filter((f) => f.category !== fabric.category && f.id !== fabric.id);
    return [...sameCategory, ...others].slice(0, limit);
}

export const CURATED_COLLECTIONS = [
    {
        id: 'natural-heritage',
        title: 'Natural Heritage',
        category: 'Natural' as FabricCategory,
        subtitle: 'Cotton • Linen • Wool • Muslin • Khadi',
        description:
            'Breathable, skin-friendly natural weaves crafted for year-round tailoring, classic kurtas, and winter Kashmiri garments.',
        image: '/images/fabrics/khadi.webp',
        alt: 'Traditional wooden charkha representing heritage natural handspun fabrics',
    },
    {
        id: 'luxury-festive',
        title: 'Bridal & Festive Luxury',
        category: 'Luxury' as FabricCategory,
        subtitle: 'Silk • Velvet • Makhmal • Satin • Lace',
        description:
            'Lustrous silks, deep-pile velvets, and heirloom Makhmal cuts suited for ceremonial couture, bridal wear, and evening tailoring.',
        image: '/images/hero/hero-bridal.webp',
        alt: 'Antique Kashmiri Amlikar paisley textile detail in crimson and indigo',
    },
    {
        id: 'sheer-draping',
        title: 'Sheer & Draping',
        category: 'Sheer' as FabricCategory,
        subtitle: 'Chiffon • Georgette • Organza',
        description:
            'Airy, luminous sheers engineered for flowing dupattas, layered bridal overlays, and graceful pleated silhouettes.',
        image: '/images/fabrics/organza.webp',
        alt: 'Luminous blush-peach sheer organza drapery folds',
    },
    {
        id: 'everyday-classics',
        title: 'Everyday & Tailored',
        category: 'Everyday' as FabricCategory,
        subtitle: 'Check • Crepe • Denim • Rayon • Polyester',
        description:
            'Reliable yarn-dyed checks, crisp indigo denim twill, and wrinkle-resistant crepes built for modern ateliers and retailers.',
        image: '/images/fabrics/check.webp',
        alt: 'Woven check, buffalo plaid, and tartan textile rolls',
    },
];
