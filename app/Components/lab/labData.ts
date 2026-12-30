export interface MachinePart {
    id: string;
    name: string;
    category: 'Stitching Head' | 'Thread System' | 'Feed & Lower' | 'Controls';
    /** Hotspot position on 760x480 SVG canvas */
    x: number;
    y: number;
    labelX: number;
    labelY: number;
    shortFunction: string;
    description: string;
    practicalUse: string;
    proTip: string;
    safetyNote: string;
    relatedStitches: string[];
}

export const MACHINE_PARTS: MachinePart[] = [
    {
        id: 'spool-pin',
        name: 'Spool Pin',
        category: 'Thread System',
        x: 505,
        y: 112,
        labelX: 505,
        labelY: 52,
        shortFunction: 'Holds the upper thread spool securely',
        description:
            'A vertical or horizontal spindle mounted on top of the machine body that anchors the main thread spool so yarn feeds smoothly without tangling or snagging.',
        practicalUse:
            'Place the spool with its thread unwinding counter-clockwise (or as marked for your machine) and lock it with a spool cap slightly wider than the spool.',
        proTip: 'For slippery metallic Tilla or silk threads, use a spool net to stop thread from pooling around the base.',
        safetyNote: 'Never force a bent spool pin—uneven drag causes skipped stitches and broken needles.',
        relatedStitches: ['Straight Stitch', 'Decorative Stitch'],
    },
    {
        id: 'tension-dial',
        name: 'Thread Tension Dial',
        category: 'Thread System',
        x: 205,
        y: 192,
        labelX: 88,
        labelY: 145,
        shortFunction: 'Regulates upper thread tightness',
        description:
            'A numbered dial controlling spring-loaded tension discs that squeeze the upper thread. Balanced tension locks the upper and bobbin threads cleanly inside the center of the fabric.',
        practicalUse:
            'Start at 4 for medium cotton. Lower to 2–3 for delicate silk, chiffon, or Pashmina; raise to 5–6 for heavy denim or multilayer seams.',
        proTip: 'If loops appear underneath the fabric, the upper thread tension is too loose—always re-thread with the presser foot UP first!',
        safetyNote: 'Avoid turning the dial past extreme settings without testing on a scrap swatch of the same fabric.',
        relatedStitches: ['Straight Stitch', 'Zigzag Stitch', 'Overlock Stitch'],
    },
    {
        id: 'handwheel',
        name: 'Handwheel',
        category: 'Controls',
        x: 615,
        y: 175,
        labelX: 688,
        labelY: 130,
        shortFunction: 'Raises and lowers the needle manually',
        description:
            'The large spoked wheel on the right side of the machine connected directly to the main drive shaft. Turning it gives millimeter-precise control over needle placement.',
        practicalUse:
            'Use the handwheel to lower the needle into exact corner points before pivoting, start thick seams slowly, and finish a stitch cycle cleanly.',
        proTip: 'Always rotate the handwheel TOWARD yourself (counter-clockwise facing the wheel) to prevent thread jams inside the bobbin race.',
        safetyNote: 'Disengage the clutch or hold it still when winding a bobbin so the needle does not move unexpectedly.',
        relatedStitches: ['Backstitch', 'Blind Hem Stitch'],
    },
    {
        id: 'stitch-selector',
        name: 'Stitch Selector',
        category: 'Controls',
        x: 472,
        y: 232,
        labelX: 650,
        labelY: 258,
        shortFunction: 'Chooses stitch pattern, length & width',
        description:
            'The front control dial or digital panel used to pick straight, zigzag, blind hem, overlock, or decorative patterns along with stitch length (mm) and swing width.',
        practicalUse:
            'Switch from Straight (2.5 mm) for construction seams to Zigzag (width 3.5 mm) for raw-edge finishing or stretchy knits.',
        proTip: 'Always raise the needle to its highest position before changing stitch patterns to avoid bending the needle sideways.',
        safetyNote: 'Never switch to a wide zigzag while a straight-stitch presser foot or plate is mounted—the needle will shatter.',
        relatedStitches: ['Zigzag Stitch', 'Overlock Stitch', 'Decorative Stitch'],
    },
    {
        id: 'needle',
        name: 'Needle',
        category: 'Stitching Head',
        x: 192,
        y: 292,
        labelX: 78,
        labelY: 238,
        shortFunction: 'Carries upper thread through the fabric',
        description:
            'A precision-hardened steel shaft with an eye near the tip and a scarf groove that allows the bobbin hook to catch the upper thread loop and form a lockstitch.',
        practicalUse:
            'Match needle size and point to the fabric: 60/8–70/10 Microtex for silk/chiffon, 80/12 Universal for cotton, 90/14–100/16 Denim needle for heavy twill.',
        proTip: 'Replace your needle after every 8 hours of stitching or at the start of every new garment—dull needles snag Pashmina and silk.',
        safetyNote: 'Keep fingers clear of the needle bar and switch off power before loosening the needle clamp screw.',
        relatedStitches: ['Straight Stitch', 'Backstitch', 'Blind Hem Stitch'],
    },
    {
        id: 'presser-foot',
        name: 'Presser Foot',
        category: 'Stitching Head',
        x: 196,
        y: 332,
        labelX: 78,
        labelY: 312,
        shortFunction: 'Holds fabric flat against the feed dogs',
        description:
            'A removable metal attachment pressed down by a spring lever to keep multiple fabric plies aligned and smooth as each stitch penetrates.',
        practicalUse:
            'Lower the presser foot before stitching so tension engages. Swap to specialized feet: zipper foot, blind-hem foot, rolled-hem foot, or Teflon foot for velvet.',
        proTip: 'To prevent velvet or silk from creeping, gently hold both thread tails behind the foot for the first 3 stitches.',
        safetyNote: 'Lower the foot carefully—never pull fabric forcibly under a locked presser foot, as it can snap the needle.',
        relatedStitches: ['Straight Stitch', 'Blind Hem Stitch', 'Overlock Stitch'],
    },
    {
        id: 'feed-dog',
        name: 'Feed Dog',
        category: 'Feed & Lower',
        x: 192,
        y: 356,
        labelX: 90,
        labelY: 405,
        shortFunction: 'Gripping teeth that advance fabric forward',
        description:
            'Rows of serrated metal teeth beneath the needle plate that rise in an elliptical motion after every needle lift, advancing the fabric evenly by exactly one stitch length.',
        practicalUse:
            'Let the feed dogs move the cloth naturally—your hands only steer lightly. Drop the feed dogs for free-motion embroidery or darning.',
        proTip: 'Brush lint off the feed dog teeth regularly with a dry lint brush; packed lint causes uneven seam lengths and puckering.',
        safetyNote: 'Never push or yank thick layers through faster than the feed dogs advance—it causes needle deflection.',
        relatedStitches: ['Straight Stitch', 'Backstitch', 'Decorative Stitch'],
    },
    {
        id: 'bobbin',
        name: 'Bobbin',
        category: 'Feed & Lower',
        x: 256,
        y: 368,
        labelX: 300,
        labelY: 446,
        shortFunction: 'Stores lower thread inside the machine bed',
        description:
            'A small cylindrical spool hidden beneath the throat plate that supplies the underside lockstitch thread to interlock with every loop carried down by the needle.',
        practicalUse:
            'Wind bobbins smoothly at medium speed using the same thread fiber/weight as your top spool so stitches remain balanced on both sides.',
        proTip: 'Avoid hand-winding a bobbin unevenly—uneven loops create bird-nesting and snapping underneath your seam.',
        safetyNote: 'Always use the exact bobbin class (e.g., Class 15 or Class 66) specified for your machine model.',
        relatedStitches: ['Straight Stitch', 'Zigzag Stitch', 'Backstitch'],
    },
    {
        id: 'bobbin-case',
        name: 'Bobbin Case',
        category: 'Feed & Lower',
        x: 294,
        y: 356,
        labelX: 432,
        labelY: 446,
        shortFunction: 'Holds the bobbin and sets lower tension',
        description:
            'The precision metal housing (front-loading) or drop-in cradle that keeps the bobbin rotating smoothly and guides lower thread through a tiny leaf-spring tension slot.',
        practicalUse:
            'Drop the bobbin in so the thread forms a “P” shape (counter-clockwise on most drop-in models) and snap the thread cleanly into the side tension slit.',
        proTip: 'If your bobbin case gets lint or broken needle tips inside, remove the throat plate and clean gently—never use compressed air inward.',
        safetyNote: 'Make sure the front-loading bobbin case clicks fully into place before stitching or the hook will jam.',
        relatedStitches: ['Straight Stitch', 'Overlock Stitch'],
    },
    {
        id: 'foot-pedal',
        name: 'Foot Pedal',
        category: 'Controls',
        x: 660,
        y: 422,
        labelX: 590,
        labelY: 446,
        shortFunction: 'Controls stitching speed with your foot',
        description:
            'A variable-speed electrical controller connected to the motor. Gentle ankle pressure produces slow precision stitches; deeper pressure accelerates for long straight seams.',
        practicalUse:
            'Rest the ball of your right foot comfortably on the pedal. Feather the pedal gently around curves, corners, and delicate Kashmiri silk edges.',
        proTip: 'Practice sewing straight lines on unthreaded lined paper first to build silky-smooth foot control.',
        safetyNote: 'Unplug the foot pedal or turn power OFF whenever threading the needle, changing feet, or stepping away.',
        relatedStitches: ['Straight Stitch', 'Zigzag Stitch', 'Decorative Stitch'],
    },
];

export type StitchId =
    | 'straight'
    | 'zigzag'
    | 'backstitch'
    | 'overlock'
    | 'blind_hem'
    | 'decorative';

export interface StitchType {
    id: StitchId;
    name: string;
    shortLabel: string;
    defaultLength: number;
    defaultWidth: number;
    hasWidth: boolean;
    minLength: number;
    maxLength: number;
    minWidth: number;
    maxWidth: number;
    bestFor: string;
    strength: string;
    description: string;
    uses: string;
    tensionNote: string;
}

export const STITCH_TYPES: StitchType[] = [
    {
        id: 'straight',
        name: 'Straight Stitch',
        shortLabel: 'Straight',
        defaultLength: 2.5,
        defaultWidth: 0,
        hasWidth: false,
        minLength: 1.0,
        maxLength: 5.0,
        minWidth: 0,
        maxWidth: 0,
        bestFor: 'Cotton, Linen, Silk, Denim seams',
        strength: 'High (woven seams)',
        description:
            'The foundational lockstitch forming a single neat line of interlocking upper and lower threads. Short lengths (1.5–2 mm) reinforce silk; long lengths (4–5 mm) create basting and gathering.',
        uses: 'Garment side seams, darts, topstitching, collars, zippers, and basting.',
        tensionNote: 'Optimal tension 4–5 produces identical flat dashes on both faces.',
    },
    {
        id: 'zigzag',
        name: 'Zigzag Stitch',
        shortLabel: 'Zigzag',
        defaultLength: 2.5,
        defaultWidth: 4.0,
        hasWidth: true,
        minLength: 0.8,
        maxLength: 4.5,
        minWidth: 1.0,
        maxWidth: 7.0,
        bestFor: 'Raw-edge finishing, knits & elastic',
        strength: 'Very High (stretches)',
        description:
            'The needle swings laterally between stitches to form triangular peaks. Absorbs stretch without snapping thread and neatly binds raw woven edges against fraying.',
        uses: 'Seam edge overcasting, attaching elastic, buttonholes, and appliqué borders.',
        tensionNote: 'Reduce tension slightly (3–4) on thin silk to prevent edge tunnelling.',
    },
    {
        id: 'backstitch',
        name: 'Backstitch',
        shortLabel: 'Backstitch',
        defaultLength: 2.5,
        defaultWidth: 0,
        hasWidth: false,
        minLength: 1.5,
        maxLength: 4.5,
        minWidth: 0,
        maxWidth: 0,
        bestFor: 'High-stress seams & lock endpoints',
        strength: 'Maximum (triple-reinforced)',
        description:
            'Advances forward, steps backward along the exact same line, then moves forward again—doubling or tripling thread strength at seam beginnings, pockets, and stress points.',
        uses: 'Anchoring start/end of every seam, crotch curves, sleeve seams, and mending.',
        tensionNote: 'Balanced tension 4 keeps stacked threads clean and ridge-free.',
    },
    {
        id: 'overlock',
        name: 'Overlock Stitch',
        shortLabel: 'Overlock',
        defaultLength: 2.2,
        defaultWidth: 5.0,
        hasWidth: true,
        minLength: 1.0,
        maxLength: 4.0,
        minWidth: 2.5,
        maxWidth: 7.0,
        bestFor: 'Fray-prone linen, rayon & trouser hems',
        strength: 'Very High (enclosed edge)',
        description:
            'A simulated serger stitch combining a straight anchor pass along the seam line with looping diagonal wraps over the raw fabric edge to prevent unravelling.',
        uses: 'Clean interior seam finishing for kurtas, pherans, linen trousers, and cotton shirts.',
        tensionNote: 'Keep tension near 3.5–4.5 so raw edge lies crisp without curling.',
    },
    {
        id: 'blind_hem',
        name: 'Blind Hem Stitch',
        shortLabel: 'Blind Hem',
        defaultLength: 3.0,
        defaultWidth: 3.5,
        hasWidth: true,
        minLength: 1.5,
        maxLength: 5.0,
        minWidth: 1.5,
        maxWidth: 6.0,
        bestFor: 'Tailored trousers, skirts & wool coats',
        strength: 'Moderate (invisible finish)',
        description:
            'Alternates straight running stitches along the folded hem allowance with one wide bite that catches just 1–2 yarns of the outer garment, staying virtually invisible from the front.',
        uses: 'Formal wool trousers, tailored coats, silk dupattas, and luxury dresses.',
        tensionNote: 'Use slightly softer tension (3–3.5) and fine thread so catches disappear.',
    },
    {
        id: 'decorative',
        name: 'Decorative Stitch',
        shortLabel: 'Decorative',
        defaultLength: 1.6,
        defaultWidth: 5.5,
        hasWidth: true,
        minLength: 0.8,
        maxLength: 3.5,
        minWidth: 2.5,
        maxWidth: 7.0,
        bestFor: 'Pheran cuffs, necklines & dupatta borders',
        strength: 'Ornamental',
        description:
            'Rhythmic scalloped/diamond wave pattern inspired by traditional Kashmiri border embroidery—adds refined surface detail along necklines, sleeves, and hems.',
        uses: 'Kurtas, Pheran borders, table linens, bridal dupattas, and decorative trims.',
        tensionNote: 'Use stabilizer underneath thin fabrics and slightly looser tension (3–4).',
    },
];

export interface FabricSwatch {
    id: string;
    name: string;
    canvasBg: string;
    weaveColor: string;
    label: string;
    type: 'woven' | 'twill' | 'pile' | 'sheer';
}

export const SIM_FABRICS: FabricSwatch[] = [
    { id: 'linen', name: 'Natural Linen', canvasBg: '#DCD2BE', weaveColor: 'rgba(120,104,78,0.18)', label: 'Linen', type: 'woven' },
    { id: 'denim', name: 'Indigo Denim', canvasBg: '#273C5C', weaveColor: 'rgba(200,218,245,0.16)', label: 'Denim', type: 'twill' },
    { id: 'velvet', name: 'Crimson Velvet', canvasBg: '#5B1424', weaveColor: 'rgba(255,180,195,0.12)', label: 'Velvet', type: 'pile' },
    { id: 'cotton', name: 'Ivory Cotton', canvasBg: '#F4F1E8', weaveColor: 'rgba(140,130,115,0.14)', label: 'Cotton', type: 'woven' },
    { id: 'wool', name: 'Kashmiri Teal Wool', canvasBg: '#0E5C73', weaveColor: 'rgba(255,255,255,0.12)', label: 'Teal Wool', type: 'twill' },
    { id: 'silk', name: 'Mulberry Plum Silk', canvasBg: '#4A2545', weaveColor: 'rgba(245,215,240,0.15)', label: 'Silk', type: 'sheer' },
];

export interface LabFabric {
    id: string;
    name: string;
    group: 'Natural' | 'Heritage' | 'Synthetic' | 'Heavyweight';
    image: string;
    alt: string;
    gsm: string;
    weave: string;
    texture: string;
    characteristics: string;
    needleSize: string;
    stitchType: string;
    stitchLength: string;
    seamAllowance: string;
    threadType: string;
    applications: string;
    care: string;
    pitfall: string;
}

export const LAB_FABRICS: LabFabric[] = [
    {
        id: 'cotton',
        name: 'Cotton',
        group: 'Natural',
        image: '/images/fabrics/cotton.webp',
        alt: 'Close-up photograph of colorful handwoven Indian cotton check fabric',
        gsm: '100–250 GSM',
        weave: 'Plain / Twill / Check',
        texture: 'Crisp, soft, breathable, matte finish',
        characteristics: 'Absorbent, stable under the needle, minimal slip—ideal beginner learning fabric.',
        needleSize: '80/12 Universal',
        stitchType: 'Straight + Overlock/Zigzag edge',
        stitchLength: '2.5 mm',
        seamAllowance: '1.5 cm (5/8 in)',
        threadType: '100% Cotton or Core-spun Poly',
        applications: 'Kurtas, shirts, summer dresses, linings, bedsheets',
        care: 'Pre-wash warm before cutting to account for shrinkage; iron medium-high.',
        pitfall: 'Skipping pre-wash causes up to 5% shrinkage after the first laundry cycle.',
    },
    {
        id: 'silk',
        name: 'Silk',
        group: 'Heritage',
        image: '/images/fabrics/silk.webp',
        alt: 'Lustrous amber silk warp threads on a traditional wooden Indian handloom',
        gsm: '30–100 GSM',
        weave: 'Plain / Twill / Jacquard',
        texture: 'Smooth, luminous sheen, fluid drape',
        characteristics: 'Protein fiber with exceptional luster, lightweight warmth, and slippery surface.',
        needleSize: '60/8–70/10 Microtex Sharp',
        stitchType: 'French seam or narrow Straight',
        stitchLength: '1.8–2.2 mm',
        seamAllowance: '1.5 cm (trimmed for French seam)',
        threadType: 'Fine Silk or 60wt Poly',
        applications: 'Bridal ensembles, scarves, sarees, formal blouses, linings',
        care: 'Dry clean recommended; steam gently on low silk setting with a pressing cloth.',
        pitfall: 'Blunt needles create permanent pinhole runs; heavy tension puckers seams immediately.',
    },
    {
        id: 'wool',
        name: 'Wool',
        group: 'Natural',
        image: '/images/fabrics/wool.webp',
        alt: 'Macro photograph of embroidered Kashmiri wool shawl with floral chain stitches',
        gsm: '180–400 GSM',
        weave: 'Twill / Plain / Herringbone',
        texture: 'Warm, springy, lofted and slightly fuzzy',
        characteristics: 'Naturally insulating, shapes beautifully with steam pressing, resists light creasing.',
        needleSize: '80/12–90/14 Universal or Ballpoint',
        stitchType: 'Straight + Blind Hem / Hong Kong seam',
        stitchLength: '2.8–3.2 mm',
        seamAllowance: '1.5–2.0 cm (pinked or bound)',
        threadType: 'All-purpose Polyester or Silk',
        applications: 'Pherans, tailored coats, winter suits, shawls, trousers',
        care: 'Air after wear; dry clean or gentle cold hand wash with wool detergent.',
        pitfall: 'Dragging a dry iron scorches wool—always hover steam with a damp pressing cloth.',
    },
    {
        id: 'linen',
        name: 'Linen',
        group: 'Natural',
        image: '/images/fabrics/linen.webp',
        alt: 'Macro photograph of natural unbleached flax linen fabric weave',
        gsm: '120–250 GSM',
        weave: 'Plain basket weave (flax)',
        texture: 'Crisp, cool hand, natural slub texture',
        characteristics: 'Highly breathable and strong when wet; softens gracefully over years; frays quickly.',
        needleSize: '80/12 Universal or Microtex',
        stitchType: 'Straight + French seam or Overlock',
        stitchLength: '2.5–2.8 mm',
        seamAllowance: '1.5 cm (enclosed edges mandatory)',
        threadType: 'Cotton or Core-spun Polyester',
        applications: 'Summer kurtas, tailored trousers, tunics, heritage home textiles',
        care: 'Wash cool or warm; press while slightly damp with high steam.',
        pitfall: 'Unfinished linen raw edges unravel drastically after just one gentle wash.',
    },
    {
        id: 'polyester',
        name: 'Polyester',
        group: 'Synthetic',
        image: '/images/fabrics/polyester.webp',
        alt: 'Close-up photograph of water droplet beading on tightly woven polyester fabric',
        gsm: '50–250 GSM',
        weave: 'Plain / Twill / Technical filament',
        texture: 'Smooth, wrinkle-resistant, slight sheen',
        characteristics: 'Durable, quick-drying, holds sharp pleats well; melts easily under high heat.',
        needleSize: '70/10–80/12 Microtex / Stretch',
        stitchType: 'Straight or narrow Zigzag',
        stitchLength: '2.5–3.0 mm',
        seamAllowance: '1.5 cm (overlocked)',
        threadType: '100% Polyester filament',
        applications: 'Outerwear, uniforms, pleated dresses, linings, blended suits',
        care: 'Machine wash cold; low-heat ironing with a pressing barrier.',
        pitfall: 'Hot irons glaze or melt fibers instantly; reduce tension slightly to stop seam waves.',
    },
    {
        id: 'velvet',
        name: 'Velvet',
        group: 'Heavyweight',
        image: '/images/fabrics/velvet.webp',
        alt: 'Macro photograph of deep crimson plush velvet fabric folds',
        gsm: '180–350 GSM',
        weave: 'Cut-pile weave (nap direction)',
        texture: 'Dense plush pile, luminous depth',
        characteristics: 'Shifts light depending on nap direction; layers slide apart ("creeping") while sewing.',
        needleSize: '80/12–90/14 Microtex or Stretch',
        stitchType: 'Long Straight (baste first!)',
        stitchLength: '3.0–3.5 mm',
        seamAllowance: '1.5 cm (pressed lightly on needle board)',
        threadType: 'All-purpose Polyester',
        applications: 'Kashmiri Makhmal suits, bridal wear, blazers, winter sherwanis',
        care: 'Professional dry clean; steam gently from reverse side—never flatten pile.',
        pitfall: 'Cutting pattern pieces in opposite nap directions makes panels look like two different colors!',
    },
    {
        id: 'denim',
        name: 'Denim',
        group: 'Heavyweight',
        image: '/images/lab/denim.webp',
        alt: 'Close-up photograph of indigo woven cotton denim twill with double gold topstitching and copper rivet',
        gsm: '250–450 GSM',
        weave: '3×1 Indigo warp-faced cotton twill',
        texture: 'Sturdy diagonal ridge, crisp structure',
        characteristics: 'Extremely strong, develops patina over time, thick crossed seams stress needles.',
        needleSize: '90/14–100/16 Denim / Jeans Needle',
        stitchType: 'Flat-felled seam + Backstitch + Topstitch',
        stitchLength: '3.0–4.0 mm (topstitching)',
        seamAllowance: '1.5 cm (graded/trimmed at bulky corners)',
        threadType: 'Heavy Topstitching Polyester',
        applications: 'Trousers, chore jackets, structured bags, workwear',
        care: 'Wash cold inside out; hang dry to preserve indigo dye and seam crispness.',
        pitfall: 'Forcing a standard 80/12 needle over a felled seam corner will snap the needle.',
    },
    {
        id: 'pashmina',
        name: 'Pashmina',
        group: 'Heritage',
        image: '/images/fabrics/makhmal.webp',
        alt: 'Close-up of fine dark Kashmiri Pashmina wool with delicate floral embroidery',
        gsm: '90–160 GSM',
        weave: 'Diamond or plain handloom twill',
        texture: 'Cloud-soft, gossamer-fine, weightless warmth',
        characteristics: 'Hand-combed Changthangi goat down (12–16 microns)—extraordinarily delicate and prized.',
        needleSize: '60/8–70/10 Fine Sharp (or hand-sew)',
        stitchType: 'Hand Sozni / rolled hem / fine French seam',
        stitchLength: '2.0 mm (minimal perforations)',
        seamAllowance: '1.0–1.5 cm (bound delicately)',
        threadType: 'Pure Fine Silk or matching Pashmina yarn',
        applications: 'Heritage shawls, Kani & Sozni wraps, heirloom stoles, luxury Pherans',
        care: 'Dry clean with trusted specialist only; fold in breathable muslin with cedarwood.',
        pitfall: 'Machine feed dogs or standard pins easily bruise and pull delicate Pashmina yarns—always hand-baste with silk thread.',
    },
];

export interface EmbroideryStep {
    title: string;
    detail: string;
    tool: string;
}

export interface EmbroideryModule {
    id: string;
    name: string;
    originLabel: string;
    image: string;
    alt: string;
    summary: string;
    fabricPairing: string;
    primaryTool: string;
    typicalTime: string;
    stitchAnatomy: string;
    steps: EmbroideryStep[];
    signatureMotifs: string[];
}

export const KASHMIRI_EMBROIDERIES: EmbroideryModule[] = [
    {
        id: 'sozni',
        name: 'Kashmiri Sozni Embroidery',
        originLabel: 'Old City, Srinagar • Hand Needle',
        image: '/images/lab/kashmiri-sozni.webp',
        alt: 'Macro photograph of intricate Kashmiri Sozni floral needlework on fine dark Pashmina cloth',
        summary:
            'The pinnacle of Kashmiri needlecraft. Performed with a razor-fine sewing needle and silk threads, Sozni achieves near-reversible precision where floral motifs blend seamlessly into fine Pashmina twill.',
        fabricPairing: 'Pure Pashmina, Fine Raffal, Silk-Wool Blends',
        primaryTool: 'Fine No. 10–12 steel sewing needle & untwisted silk floss',
        typicalTime: '2 months – 2 years for a full heirloom shawl',
        stitchAnatomy: 'Micro satin-stitch & stem-stitch filling laid flat along grain lines',
        signatureMotifs: ['Badam (Paisley)', 'Chinar Leaf', 'Hashiya Border', 'Jaal Lattice'],
        steps: [
            {
                title: '1. Wooden Block Printing (Naqqashi)',
                detail: 'A master designer (Naqqash) carves walnut-wood blocks and stamps delicate charcoal/chalk floral outlines precisely onto the Pashmina warp.',
                tool: 'Hand-carved walnut block & washable charcoal paste',
            },
            {
                title: '2. Color Palette Coding (Talim)',
                detail: 'Thread shades are coded across stems, petals, and leaves—often blending 6 to 12 harmonious muted tones echoing Srinagar gardens.',
                tool: 'Dyed silk & Pashmina floss skeins',
            },
            {
                title: '3. Fine Outline Tracing',
                detail: 'Using micro stem stitches, the artisan locks down every curve without pulling or puckering the cloud-soft Pashmina base.',
                tool: 'Ultra-fine needle with short working thread',
            },
            {
                title: '4. Reversible Satin Filling',
                detail: 'Adjacent stitches sit tightly side by side in the same direction. Master Dorukha artisans mirror the pattern flawlessly on both faces of the shawl.',
                tool: 'Thumb-guided tension & daylight window light',
            },
        ],
    },
    {
        id: 'aari',
        name: 'Aari (Hook) Embroidery',
        originLabel: 'Kashmir Valley • Tambour Hook',
        image: '/images/lab/kashmiri-aari.webp',
        alt: 'Close-up DSLR photograph of Kashmiri Aari chain-stitch floral embroidery in terracotta, rose, and gold wool on turquoise fabric',
        summary:
            'Known for its rhythmic chain-stitch flow, Aari uses a specialized hooked needle (aari) to pull continuous loops through taut fabric—creating vibrant, textured botanical motifs on Pherans, shawls, and rugs.',
        fabricPairing: 'Wool Pherans, Cotton Suites, Silk Crepe, Velvet',
        primaryTool: 'Traditional Kashmiri hooked Aari needle & wooden Adda frame',
        typicalTime: '3 days – 4 weeks per garment',
        stitchAnatomy: 'Interlocking continuous chain loops formed rapidly along curves',
        signatureMotifs: ['Sunburst Dahlia', 'Lotus Blossom', 'Trailing Vine', 'Peacock Feather'],
        steps: [
            {
                title: '1. Frame Tensioning',
                detail: 'The cloth is stretched drum-tight on a wooden frame (Adda) or handheld hoop so the hook pierces cleanly without distorting loops.',
                tool: 'Wooden Adda embroidery frame & binding strips',
            },
            {
                title: '2. Piercing & Catching the Loop',
                detail: 'Holding the working yarn underneath the fabric, the artisan pushes the hook down, catches the thread, and draws a tiny loop upward.',
                tool: 'Steel hooked Aari needle (wooden handle)',
            },
            {
                title: '3. Continuous Chain Progression',
                detail: 'Each new loop threads directly through the previous loop, turning fluidly into bold petals, spiral stems, and dense concentric fills.',
                tool: 'Wool or resham (silk) embroidery thread',
            },
            {
                title: '4. Knot Lock & Reverse Steam',
                detail: 'The final loop is locked neatly underneath, loose tails are tucked, and the panel is softly steamed from the back to bloom the yarn.',
                tool: 'Reverse damp-cloth steam press',
            },
        ],
    },
    {
        id: 'tilla',
        name: 'Kashmiri Tilla Embroidery',
        originLabel: 'Royal Bridal Craft • Metallic Thread',
        image: '/images/lab/kashmiri-tilla.webp',
        alt: 'Master artisan hand-embroidering shimmering gold metallic zari and tilla motifs onto silk',
        summary:
            'Traditionally worked with real silver and gold-coated metallic threads, Tilla crowns Kashmiri bridal Pherans, shawls, and festive suits with luminous raised borders along necklines and cuffs.',
        fabricPairing: 'Makhmal (Velvet), Raw Silk, Brocade, Fine Wool',
        primaryTool: 'Metallic Tilla wire, fine couching thread & sharp needle',
        typicalTime: '1 week – 2 months for a bridal Pheran',
        stitchAnatomy: 'Couching: thick metallic thread laid on top and tacked down invisibly',
        signatureMotifs: ['Chinar Leaf Medallion', 'Royal Placket', 'Scalloped Cuff', 'Floral Crown'],
        steps: [
            {
                title: '1. Pattern Drafting on Heavy Base',
                detail: 'Bold symmetrical neckline, cuff, and hem borders are transferred onto deep crimson, emerald, or royal plum velvet/silk.',
                tool: 'Perforated stencil & chalk powder',
            },
            {
                title: '2. Laying the Metallic Tilla Wire',
                detail: 'Instead of pulling heavy metal thread through the cloth (which tears fabric), the artisan lays Tilla flat along the traced line.',
                tool: 'Gold or silver metallic Tilla spool',
            },
            {
                title: '3. Invisible Couching Tack',
                detail: 'A second fine cotton/silk thread comes up from below, loops delicately over the Tilla wire, and returns down—locking it at tiny intervals.',
                tool: 'Matching fine cotton couching thread',
            },
            {
                title: '4. Backing & Finishing',
                detail: 'A smooth soft cotton lining is stitched behind the embroidery so metallic stitches never touch the wearer’s skin.',
                tool: 'Soft cambric or silk inner facing',
            },
        ],
    },
    {
        id: 'kashida',
        name: 'Kashida Embroidery',
        originLabel: 'Heritage Storytelling • Nature Motifs',
        image: '/images/lab/kashmiri-kashida.webp',
        alt: 'Detailed macro photograph of textured Kashmiri Kashida embroidery petals and swirling leaf tendrils',
        summary:
            'One of South Asia’s oldest living embroidery traditions, Kashida uses single-thread flowing strokes—combining satin, stem, herringbone, and darning stitches—to paint Kashmir’s birds, blossoms, and seasons.',
        fabricPairing: 'Wool, Cotton, Silk, Linen, Canvas Decor',
        primaryTool: 'Blunt-tipped tapestry needle & twisted multi-ply silk/wool yarns',
        typicalTime: '1 – 6 weeks depending on coverage',
        stitchAnatomy: 'Layered directional strokes that mimic hand-painted brushstrokes',
        signatureMotifs: ['Kingfisher & Bulbul', 'Almond Blossom', 'Saffron Crocus', 'Zabarwan Flora'],
        steps: [
            {
                title: '1. Composing the Nature Story',
                detail: 'Designs draw directly from Mughal gardens—flowing vines, songbirds, almonds, and seasonal saffron blossoms.',
                tool: 'Freehand charcoal sketch or wooden stamp',
            },
            {
                title: '2. Single-Thread Base Flow',
                detail: 'Kashida favors graceful single-line outlines using split and stem stitches so stems taper organically like calligraphy.',
                tool: 'Two-ply twisted wool or silk yarn',
            },
            {
                title: '3. Multi-Hue Petal Layering',
                detail: 'Outer edges receive darker tones while inner petal folds glow warmer, creating realistic sunlit depth on the fabric.',
                tool: 'Color-graded thread bundle',
            },
            {
                title: '4. Quality Check & Gentle Blocking',
                detail: 'Artisans inspect tension uniformity across the reverse, trim stray knots cleanly, and lightly block the textile flat.',
                tool: 'Fine embroidery snips & damp blocking cloth',
            },
        ],
    },
    {
        id: 'patterns',
        name: 'Traditional Kashmiri Patterns',
        originLabel: 'Iconic Visual Grammar • 400+ Years',
        image: '/images/lab/kashmiri-patterns.webp',
        alt: 'Authentic 18th-century Kashmiri Dochalla shawl showing woven floral Boteh paisley motifs',
        summary:
            'Every Kashmiri textile speaks a poetic visual language. Understanding the historic geometry of Badam (paisley), Chinar leaves, Hashiya borders, and Shikargah hunting scenes helps designers craft authentic heritage collections.',
        fabricPairing: 'Kani & Jamawar Shawls, Brocades, Suits, Carpets',
        primaryTool: 'Graph paper Talim notation & wooden block library',
        typicalTime: 'Design drafting takes 1–3 weeks before weaving begins',
        stitchAnatomy: 'Repeating symmetrical grids, curved drop motifs & ornate corner medallions',
        signatureMotifs: ['Badam / Boteh', 'Chinar', 'Doshala Palla', 'Lotus Pond'],
        steps: [
            {
                title: '1. The Badam (Paisley / Boteh)',
                detail: 'Inspired by the sprouting almond/cypress motif symbolizing life and eternity—evolved from delicate individual sprigs into sweeping flame curves.',
                tool: 'Archival pattern cards',
            },
            {
                title: '2. The Chinar Leaf',
                detail: 'Kashmir’s signature maple-like autumn leaf, rendered in deep crimson, ochre gold, and olive green across borders and corner spandrels.',
                tool: 'Five-pointed symmetrical leaf grid',
            },
            {
                title: '3. Hashiya & Palla Composition',
                detail: 'A classic shawl frames an airy center (Matan) with crisp running side borders (Hashiya) and heavily ornate end panels (Palla).',
                tool: 'Proportional width ratio template',
            },
            {
                title: '4. Harmonizing Color Theory',
                detail: 'Authentic Kashmiri palettes avoid harsh neon—pairing deep saffron, madder crimson, indigo, pistachio, and walnut brown in balanced ratios.',
                tool: 'Natural mineral & vegetable dye swatches',
            },
        ],
    },
];

export interface PracticalCourse {
    id: string;
    number: number;
    title: string;
    duration: string;
    level: 'Beginner' | 'Intermediate' | 'Heritage';
    objectives: string[];
    explanation: string;
    keyTakeaways: string[];
    practicalActivity: string;
    knowledgeCheck: {
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
    };
}

export const PRACTICAL_COURSES: PracticalCourse[] = [
    {
        id: 'intro-sewing',
        number: 1,
        title: 'Introduction to Sewing',
        duration: '20 min',
        level: 'Beginner',
        objectives: [
            'Identify essential hand-sewing & cutting tools used in a textile workshop.',
            'Understand warp, weft, and bias grain directions on woven cloth.',
            'Prepare your workspace safely and ergonomically before stitching.',
        ],
        explanation:
            'Every great garment begins with understanding the geometry of cloth. Woven fabrics consist of lengthwise warp yarns (strongest, least stretch), crosswise weft yarns (slight give), and the 45° bias diagonal (maximum drape and stretch). Cutting accurately along grain ensures garments hang straight after washing.',
        keyTakeaways: [
            'Use sharp dedicated fabric shears—never paper scissors.',
            'Always find the selvage edge to align the lengthwise grainline.',
            'Keep pins perpendicular to the seam edge and remove them before the needle reaches them.',
        ],
        practicalActivity:
            'Take a 20×20 cm scrap of cotton. Gently pull along the selvage (warp), across it (weft), and diagonally (bias). Observe which axis stretches most and mark grain direction with tailor’s chalk.',
        knowledgeCheck: {
            question: 'Which direction of woven fabric has the greatest natural stretch and fluid drape?',
            options: ['Lengthwise warp', 'Selvage edge', '45° Bias diagonal', 'Crosswise fold'],
            correctIndex: 2,
            explanation: 'Cutting at a 45° angle across warp and weft allows yarns to shift diagonally, giving the bias edge maximum stretch and drape.',
        },
    },
    {
        id: 'understanding-machines',
        number: 2,
        title: 'Understanding Sewing Machines',
        duration: '30 min',
        level: 'Beginner',
        objectives: [
            'Locate all 10 core sewing machine components accurately.',
            'Thread both upper spool path and lower bobbin case without tangling.',
            'Diagnose common loop/pucker tension problems quickly.',
        ],
        explanation:
            'A lockstitch sewing machine works like two hands shaking beneath the fabric: the needle drives an upper thread loop downward while the rotating bobbin hook catches it around the lower thread. Proper upper threading with the presser foot UP lets the thread settle deep between the tension discs.',
        keyTakeaways: [
            'Raise the presser foot while threading the upper path so tension discs open.',
            'Always turn the handwheel toward yourself to avoid bird-nesting.',
            'Replace needles regularly and match needle gauge to fabric weight.',
        ],
        practicalActivity:
            'Open the Sewing Machine Lab tab and click through all 10 components, toggle the Thread Path overlay, and test setting tension to 2 vs 4 vs 8 inside the Stitch Simulator.',
        knowledgeCheck: {
            question: 'Why must the presser foot be raised while threading the upper tension path?',
            options: [
                'To disengage the foot pedal',
                'To open the tension discs so thread seats properly',
                'To lock the bobbin in place',
                'To change the stitch length dial',
            ],
            correctIndex: 1,
            explanation: 'Lowering the presser foot squeezes the tension discs shut. If you thread with the foot down, the thread floats outside the discs, causing big messy loops underneath.',
        },
    },
    {
        id: 'basic-stitching',
        number: 3,
        title: 'Basic Stitching Techniques',
        duration: '35 min',
        level: 'Beginner',
        objectives: [
            'Control stitch length, width, and pivoting speed consistently.',
            'Backstitch cleanly to lock both ends of a seam.',
            'Choose between straight, zigzag, overlock, and blind hem stitches.',
        ],
        explanation:
            'Consistent seam quality comes from watching the seam allowance guide line on the throat plate rather than staring at the needle tip. Backstitch 3–4 stitches at the start and end of every construction seam to keep daily wear from opening endpoints.',
        keyTakeaways: [
            'Guide fabric lightly—let the feed dogs control forward speed.',
            'Pivot cleanly: stop with needle DOWN, lift presser foot, turn cloth, lower foot.',
            'Use 2.0 mm stitch length for fine silk/Pashmina, 2.5 mm for cotton, 3.5+ mm for denim topstitching.',
        ],
        practicalActivity:
            'Launch the Stitch Simulator, switch to Straight, Zigzag, Backstitch, and Overlock, and compare how stitch length 1.5 mm vs 4.5 mm alters seam density.',
        knowledgeCheck: {
            question: 'When pivoting neatly at a 90° collar or pocket corner, where should the needle be?',
            options: [
                'All the way up above the fabric',
                'Down embedded inside the fabric corner',
                'Removed from the clamp',
                'Set to maximum zigzag width',
            ],
            correctIndex: 1,
            explanation: 'Keeping the needle embedded in the corner anchors the pivot point so your seam line never shifts off course when rotating the garment.',
        },
    },
    {
        id: 'cutting-measurement',
        number: 4,
        title: 'Fabric Cutting and Measurement',
        duration: '30 min',
        level: 'Beginner',
        objectives: [
            'Take accurate body and garment measurements with proper ease.',
            'Add consistent seam allowances (1.5 cm standard, 2.5–4 cm hems).',
            'Cut mirrored left/right panels respecting directional nap and prints.',
        ],
        explanation:
            'Accurate cutting accounts for 70% of a garment’s final fit. Pre-shrink natural fibers (cotton, linen), press creases completely flat before pinning patterns, and keep fabric resting flat on the cutting table so lower blades glide cleanly along chalk lines.',
        keyTakeaways: [
            'Measure parallel to the floor and add wearing ease (5–10 cm for relaxed kurtas/pherans).',
            'Mark notches cleanly with tiny 3 mm snips inside the seam allowance.',
            'Always cut velvet and printed fabrics with all pieces facing the exact same nap direction.',
        ],
        practicalActivity:
            'Draft a simple 25×35 cm cushion or pocket template on paper, add a 1.5 cm seam allowance all around, mark grain arrow, and double-check both opposite sides are equal.',
        knowledgeCheck: {
            question: 'What happens if you cut two velvet kurta panels facing opposite nap directions?',
            options: [
                'The seam becomes twice as strong',
                'One panel reflects light differently and looks like a different shade',
                'The fabric stops fraying automatically',
                'The stitch length automatically doubles',
            ],
            correctIndex: 1,
            explanation: 'Cut-pile velvet absorbs light against the nap and reflects light with the nap, creating an obvious shade mismatch between reversed panels.',
        },
    },
    {
        id: 'seam-construction',
        number: 5,
        title: 'Seam Construction',
        duration: '40 min',
        level: 'Intermediate',
        objectives: [
            'Execute plain seams, French seams, flat-felled seams, and Hong Kong bindings.',
            'Grade and clip curved seam allowances so necklines lie flat.',
            'Match interior seam strength to fabric fray risk.',
        ],
        explanation:
            'A seam’s interior tells the truth about craftsmanship. Plain seams suit stable fabrics with overcast edges; delicate sheer silk and linen deserve enclosed French seams; rugged denim trousers rely on interlocking flat-felled seams that stay strong under heavy stress.',
        keyTakeaways: [
            'Press every seam flat first to meld stitches, then press open or to the side.',
            'Clip inward curves (V-neck/armhole) and notch outward curves before turning right-side out.',
            'French seam: sew WRONG sides together at 6 mm, trim to 3 mm, flip and sew RIGHT sides together at 9 mm.',
        ],
        practicalActivity:
            'Practice stitching a French seam on two scrap strips: verify that zero raw frayed threads are visible on either the inside or outside of the seam.',
        knowledgeCheck: {
            question: 'Which enclosed seam finish is best for sheer silk, chiffon, or fine cotton muslin?',
            options: ['Raw plain seam', 'Heavy flat-felled seam', 'French seam', 'Plastic tape binding'],
            correctIndex: 2,
            explanation: 'A French seam completely encases raw edges inside a tidy narrow tube with zero exposed fraying and looks luxurious from the inside.',
        },
    },
    {
        id: 'garment-basics',
        number: 6,
        title: 'Garment Stitching Basics',
        duration: '45 min',
        level: 'Intermediate',
        objectives: [
            'Assemble a garment in the optimal order (darts → shoulders → neckline → sleeves → sides → hem).',
            'Understand facing, placket, and side-slit (chaak) finishing for kurtas & Pherans.',
            'Perform a mid-construction fit check before final topstitching.',
        ],
        explanation:
            'Following a logical assembly sequence avoids sewing yourself into a tight corner. Always finish flat details (pockets, necklines, embroidery panels, darts) before joining side seams that turn the garment into a closed tube.',
        keyTakeaways: [
            'Stay-stitch curved necklines 1 cm from the edge immediately after cutting to stop stretching.',
            'Reinforce kurta/Pheran side slits with tiny triangle bar-tacks or backstitches.',
            'Baste sleeves gently before permanently locking armhole curves.',
        ],
        practicalActivity:
            'Sketch the assembly sequence for a classic 3-piece Kashmiri suit (kameez/pheran with neck placket, sleeves, and side slits) and list where you press after every step.',
        knowledgeCheck: {
            question: 'What is the purpose of stay-stitching a freshly cut curved neckline?',
            options: [
                'To add decorative gold sparkle',
                'To prevent the bias edge from stretching out of shape during assembly',
                'To attach the sleeve permanently',
                'To hem the bottom edge of the kurta',
            ],
            correctIndex: 1,
            explanation: 'Curved necklines lie on the stretchy bias grain; a single stay-stitch line stabilizes the curve immediately so facings and collars fit perfectly.',
        },
    },
    {
        id: 'textile-finishing',
        number: 7,
        title: 'Textile Finishing',
        duration: '25 min',
        level: 'Intermediate',
        objectives: [
            'Distinguish between pressing (up-and-down steam) and ironing (gliding).',
            'Choose pressing cloths and temperature settings per fiber.',
            'Finish hems, trim loose tails, and store heritage wool/silk properly.',
        ],
        explanation:
            'Tailors say: “Press as you sew.” Proper finishing transforms homemade work into boutique heritage quality. Always lift and lower the iron straight down (pressing) instead of sliding sideways, which stretches seams and creates shiny press marks.',
        keyTakeaways: [
            'Use a silk organza or cotton pressing cloth over wool, silk, velvet, and polyester.',
            'Trim every thread tail flush with sharp embroidery snips inside and outside.',
            'Store Pashmina and embroidered wool folded inside breathable unbleached muslin—never sealed plastic.',
        ],
        practicalActivity:
            'Test pressing one side of a stitched linen or cotton seam with steam vs leaving the other unpressed—compare crispness and garment hang.',
        knowledgeCheck: {
            question: 'How should fine heirloom Kashmiri Pashmina shawls be stored between winter seasons?',
            options: [
                'Sealed tightly in airtight plastic bags',
                'Hung on thin wire hangers in sunlight',
                'Folded flat inside breathable unbleached cotton/muslin cloth',
                'Sprayed lightly with perfume and dampened',
            ],
            correctIndex: 2,
            explanation: 'Natural Pashmina fibers need breathable airflow and gentle darkness inside muslin to avoid moisture mildew, hanger distortion, and dye fading.',
        },
    },
    {
        id: 'kashmiri-embroidery-course',
        number: 8,
        title: 'Traditional Kashmiri Embroidery',
        duration: '35 min',
        level: 'Heritage',
        objectives: [
            'Differentiate Sozni, Aari, Tilla, and Kashida tools and stitch anatomy.',
            'Recognize classic Kashmiri motifs (Badam, Chinar, Hashiya, Palla).',
            'Pair the right embroidery craft with Pashmina, velvet, wool, or silk bases.',
        ],
        explanation:
            'Kashmir’s textile heritage blends disciplined geometry with poetic nature storytelling. Each craft excels on specific bases: feather-light Sozni belongs on gossamer Pashmina; rhythmic chain-stitch Aari blooms on wool Pherans and cotton; metallic couched Tilla commands bridal Makhmal velvet.',
        keyTakeaways: [
            'Sozni = micro sewing needle (near-reversible); Aari = hooked needle (flowing chain stitch).',
            'Tilla = metallic wire couched onto the surface with a second locking thread.',
            'Hashiya frames the long edges while Palla ornaments the wide ends of a shawl.',
        ],
        practicalActivity:
            'Visit the Kashmiri Embroidery Lab tab, step through all 5 artisan techniques and motif stages, and mark each technique practiced.',
        knowledgeCheck: {
            question: 'Which Kashmiri embroidery technique uses a hooked needle to create rapid continuous chain stitches?',
            options: ['Sozni', 'Aari', 'Tilla couching', 'Hemming'],
            correctIndex: 1,
            explanation: 'Aari embroidery employs a traditional hooked needle (aari) to pull continuous interlocking chain loops smoothly across stretched fabric.',
        },
    },
];

export interface MCQQuestion {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
}

export const MCQ_QUIZ: MCQQuestion[] = [
    {
        id: 'mcq-1',
        question: 'Which stitch is best suited for finishing raw edges on linen or cotton to prevent fraying?',
        options: ['Blind hem stitch', 'Zigzag or Overlock stitch', 'Long basting stitch', 'Button stitch'],
        correctIndex: 1,
        explanation: 'Zigzag and Overlock stitches wrap thread across the raw fabric edge, locking loose yarns so they cannot unravel.',
    },
    {
        id: 'mcq-2',
        question: 'What needle size should you install when sewing delicate pure silk or Pashmina?',
        options: ['100/16 Denim needle', '60/8 or 70/10 Fine Microtex Sharp', '110/18 Leather needle', 'Blunt tapestry needle'],
        correctIndex: 1,
        explanation: 'Fine sharp needles (60/8–70/10) slip cleanly between silk and Pashmina yarns without bruising or creating permanent pinhole snags.',
    },
    {
        id: 'mcq-3',
        question: 'If messy loops ("bird-nesting") appear underneath your fabric while sewing, what is the first fix to check?',
        options: [
            'Oil the foot pedal',
            'Re-thread the upper thread with the presser foot UP',
            'Switch to the widest decorative stitch',
            'Pull the fabric faster with both hands',
        ],
        correctIndex: 1,
        explanation: 'Upper thread tension only engages when the presser foot is lowered—threading with the foot down leaves thread outside the tension discs, creating loose loops underneath.',
    },
    {
        id: 'mcq-4',
        question: 'Which traditional Kashmiri embroidery lays metallic gold or silver wire flat and locks it with couching stitches?',
        options: ['Sozni', 'Tilla', 'Cross-stitch', 'Smocking'],
        correctIndex: 1,
        explanation: 'Tilla uses couching: the thick metallic thread rests gracefully on the fabric surface while a second fine thread tacks it down securely.',
    },
    {
        id: 'mcq-5',
        question: 'Why must you rotate a sewing machine handwheel toward yourself instead of away?',
        options: [
            'It winds the spool automatically',
            'It keeps the bobbin hook timing aligned and prevents thread tangles',
            'It cools down the motor',
            'It enlarges the stitch width',
        ],
        correctIndex: 1,
        explanation: 'The bobbin hook rotates in one engineered direction; turning the handwheel backward catches loose loops and jams the shuttle race.',
    },
    {
        id: 'mcq-6',
        question: 'What is the traditional Kashmiri term for the wide, heavily ornamented end panels of a shawl?',
        options: ['Matan', 'Hashiya', 'Palla', 'Bias'],
        correctIndex: 2,
        explanation: 'A classic shawl pairs a quieter central field (Matan) with running side borders (Hashiya) and richly patterned end panels (Palla).',
    },
];

export const PRACTICAL_SCENARIO_QUIZ: MCQQuestion[] = [
    {
        id: 'prac-1',
        question: 'Scenario: Your needle snaps right as you climb over a thick crossed seam on indigo denim. What should you do next?',
        options: [
            'Replace with a 90/14–100/16 Denim needle and slow down using the handwheel over the hump',
            'Increase the foot pedal to full speed',
            'Use a 60/8 silk needle for better agility',
            'Keep sewing with the bent tip',
        ],
        correctIndex: 0,
        explanation: 'Thick felled denim seams deflect light needles; stepping up to a denim needle and crawling over the ridge with the handwheel keeps stitches straight and safe.',
    },
    {
        id: 'prac-2',
        question: 'Scenario: Two crimson velvet panels you cut look slightly different shades when pinned together. Why?',
        options: [
            'You used white thread instead of black',
            'One panel was cut with the nap pointing UP and the other pointing DOWN',
            'The stitch length was too short',
            'Velvet always changes color after pinning',
        ],
        correctIndex: 1,
        explanation: 'Velvet has a directional pile nap—always lay all pattern pieces facing the exact same direction before cutting so light reflects uniformly.',
    },
    {
        id: 'prac-3',
        question: 'Scenario: You press a synthetic polyester blouse directly with a hot iron and see a shiny melted glaze mark. How do you prevent this?',
        options: [
            'Pour water directly onto the iron',
            'Set iron to low synthetic heat and always use a cotton pressing cloth barrier',
            'Increase upper thread tension to 9',
            'Iron faster back and forth',
        ],
        correctIndex: 1,
        explanation: 'Polyester softens rapidly under high heat; a low temperature plus a pressing cloth protects surface luster.',
    },
    {
        id: 'prac-4',
        question: 'Scenario: Your silk chiffon seam is puckering tightly along the stitch line. Which adjustment helps immediately?',
        options: [
            'Install a fresh 60/8 Microtex needle, slightly loosen tension (2.5–3), and shorten stitch length to ~2 mm',
            'Crank tension up to 8 and lengthen stitch to 5 mm',
            'Switch to a leather needle',
            'Tug hard from behind the presser foot',
        ],
        correctIndex: 0,
        explanation: 'Delicate sheer weaves pull tightly under stiff tension or dull needles. A crisp micro needle, gentle tension, and fine stitch smooth the seam instantly.',
    },
];

export const MACHINE_ID_TARGETS = [
    { partId: 'tension-dial', prompt: 'Click the component that controls upper thread tightness to stop loops underneath.' },
    { partId: 'handwheel', prompt: 'Click the wheel you rotate TOWARD yourself to raise or lower the needle manually.' },
    { partId: 'presser-foot', prompt: 'Click the metal foot that presses fabric layers flat against the feed teeth.' },
    { partId: 'bobbin-case', prompt: 'Click the housing that cradles the lower bobbin and guides lower thread tension.' },
    { partId: 'spool-pin', prompt: 'Click the pin that holds the upper thread spool on top of the machine.' },
    { partId: 'foot-pedal', prompt: 'Click the speed controller operated with your foot.' },
];

export const STITCH_ID_QUIZ: { stitchId: StitchId; clue: string; options: StitchId[]; explanation: string }[] = [
    {
        stitchId: 'zigzag',
        clue: 'Look at this diagonal peak pattern—ideal for stretchy seams and stopping raw edges from fraying.',
        options: ['straight', 'zigzag', 'blind_hem', 'backstitch'],
        explanation: 'The Zigzag stitch swings left and right to create triangular peaks that flex with stretch and bind raw edges.',
    },
    {
        stitchId: 'overlock',
        clue: 'Combines an anchor line with wrapping edge loops to imitate an industrial serger.',
        options: ['straight', 'overlock', 'decorative', 'blind_hem'],
        explanation: 'The Overlock stitch encases fray-prone woven edges cleanly so linen and cotton kurtas survive repeated washing.',
    },
    {
        stitchId: 'blind_hem',
        clue: 'Mostly flat stitches along the fold punctuated by a single wide bite to catch just 1–2 outer yarns.',
        options: ['blind_hem', 'backstitch', 'zigzag', 'decorative'],
        explanation: 'Blind Hem keeps hems virtually invisible on tailored wool trousers, coats, and formal skirts.',
    },
    {
        stitchId: 'backstitch',
        clue: 'Reinforced double-pass straight line used to lock seam starts, ends, and high-stress pockets.',
        options: ['decorative', 'blind_hem', 'backstitch', 'overlock'],
        explanation: 'Backstitch overlaps itself forward-backward-forward to create maximum seam locking strength.',
    },
];

export const FABRIC_ID_QUIZ: { fabricId: string; clue: string; options: string[]; explanation: string }[] = [
    {
        fabricId: 'pashmina',
        clue: 'Cloud-soft hand-spun Changthangi goat down (12–16 microns), traditionally adorned with fine Sozni needlework.',
        options: ['denim', 'polyester', 'pashmina', 'linen'],
        explanation: 'Kashmiri Pashmina is ultra-fine, featherlight, warm, and always paired with fine needles or hand-sewn Sozni embroidery.',
    },
    {
        fabricId: 'denim',
        clue: 'Heavy 3×1 warp-faced indigo cotton twill requiring a 90/14–100/16 needle and flat-felled seams.',
        options: ['cotton', 'silk', 'denim', 'velvet'],
        explanation: 'Denim’s diagonal indigo twill weave and bulky crossed seams demand a sturdy denim needle and topstitching thread.',
    },
    {
        fabricId: 'polyester',
        clue: 'Water-beading synthetic filament fabric that dries quickly and resists wrinkles—but melts under high heat.',
        options: ['wool', 'polyester', 'linen', 'pashmina'],
        explanation: 'Tightly woven polyester repels moisture droplets and holds pleats nicely, requiring low heat when pressing.',
    },
    {
        fabricId: 'velvet',
        clue: 'Rich directional cut-pile fabric (known traditionally as Makhmal) that shifts light if cut upside down.',
        options: ['velvet', 'cotton', 'linen', 'polyester'],
        explanation: 'Velvet’s plush pile has a directional nap; reversing pattern pieces produces mismatched shades under natural light.',
    },
];
