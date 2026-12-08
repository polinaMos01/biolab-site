import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

import imgClassic from '../assets/img/cat-classic.png';
import imgStereoZoom from '../assets/img/product-stereo.png';
import imgStereo from '../assets/img/cat-stereo.png';
import imgInverted from '../assets/img/cat-inverted.png';
import imgFluo from '../assets/img/cat-fluorescent.png';
import imgDigital from '../assets/img/cat-digital.png';
import imgEyepiece from '../assets/img/cat-accessories.png';

export type L = Record<Lang, string>;
export type CategoryId = 'biological' | 'stereo' | 'inverted' | 'fluorescence' | 'digital' | 'accessories';
export type Optics = 'monocular' | 'binocular' | 'trinocular' | 'digital' | 'none';
export type ApplicationId = 'biology' | 'medicine' | 'microbiology' | 'education' | 'kids' | 'chemistry' | 'pharma' | 'ecology';

export const categoryOrder: CategoryId[] = ['biological', 'stereo', 'inverted', 'fluorescence', 'accessories', 'digital'];

export const categoryImages: Record<CategoryId, ImageMetadata> = {
  biological: imgClassic,
  stereo: imgStereo,
  inverted: imgInverted,
  fluorescence: imgFluo,
  accessories: imgEyepiece,
  digital: imgDigital,
};

type SpecKey =
  | 'head' | 'magnification' | 'objectives' | 'eyepieces' | 'condenser' | 'stage' | 'focus'
  | 'illumination' | 'camera' | 'screen' | 'zoom' | 'workingDistance' | 'filters' | 'contrast'
  | 'fieldNumber' | 'compat' | 'power' | 'dimensions' | 'weight';

export const specLabels: Record<SpecKey, L> = {
  head: { en: 'Optical head', fr: 'Tête optique' },
  magnification: { en: 'Magnification', fr: 'Grossissement' },
  objectives: { en: 'Objectives (magnification / NA)', fr: 'Objectifs (grossissement / ON)' },
  eyepieces: { en: 'Eyepieces / field of view, mm', fr: 'Oculaires / champ, mm' },
  condenser: { en: 'Condenser', fr: 'Condenseur' },
  stage: { en: 'Stage, mm', fr: 'Platine, mm' },
  focus: { en: 'Focusing', fr: 'Mise au point' },
  illumination: { en: 'Illumination', fr: 'Éclairage' },
  camera: { en: 'Camera', fr: 'Caméra' },
  screen: { en: 'Screen', fr: 'Écran' },
  zoom: { en: 'Zoom range', fr: 'Plage de zoom' },
  workingDistance: { en: 'Working distance, mm', fr: 'Distance de travail, mm' },
  filters: { en: 'Fluorescence filters', fr: 'Filtres de fluorescence' },
  contrast: { en: 'Contrast methods', fr: 'Méthodes de contraste' },
  fieldNumber: { en: 'Field number, mm', fr: 'Indice de champ, mm' },
  compat: { en: 'Compatibility', fr: 'Compatibilité' },
  power: { en: 'Power supply', fr: 'Alimentation' },
  dimensions: { en: 'Dimensions, mm', fr: 'Dimensions, mm' },
  weight: { en: 'Weight, kg', fr: 'Poids, kg' },
};

export interface Review { name: string; date: string; rating: number; text: L }

export interface Product {
  slug: string;
  name: string;
  sku: string;
  category: CategoryId;
  image: ImageMetadata;
  price: number;
  rrp: number;
  optics: Optics;
  maxMag: number;
  applications: ApplicationId[];
  stock: 'in' | 'low';
  featured?: boolean;
  short: L;
  description: Record<Lang, string[]>;
  uses: Record<Lang, string[]>;
  inBox: Record<Lang, string[]>;
  specs: { key: SpecKey; value: string | L }[];
  reviews: Review[];
}

const same = (v: string): L => ({ en: v, fr: v });

export const products: Product[] = [
  {
    slug: 'biolab-b10-student',
    name: 'Biolab B-10 Student',
    sku: 'BL-B10-0101',
    category: 'biological',
    image: imgClassic,
    price: 189,
    rrp: 219,
    optics: 'monocular',
    maxMag: 400,
    applications: ['education', 'kids', 'biology'],
    stock: 'in',
    featured: true,
    short: { en: 'Monocular student microscope, 40–400×', fr: 'Microscope monoculaire pour élèves, 40–400×' },
    description: {
      en: [
        'The B-10 Student is a sturdy first microscope for classrooms and home learning. A 360° rotating monocular head lets students share one instrument comfortably, while the all-metal frame survives years of daily lessons.',
        'Three achromatic objectives cover everything from onion skin to pond-water protozoa. The cool LED illuminator runs on mains power or three AA batteries, so the microscope can follow you on field trips.',
      ],
      fr: [
        'Le B-10 Student est un premier microscope robuste pour la classe et l\'apprentissage à la maison. Sa tête monoculaire orientable à 360° se partage facilement, et son statif tout métal résiste à des années de cours.',
        'Trois objectifs achromatiques permettent d\'observer aussi bien la pelure d\'oignon que les protozoaires de l\'eau de mare. L\'éclairage LED fonctionne sur secteur ou avec trois piles AA : il suit les élèves en sortie.',
      ],
    },
    uses: {
      en: ['School biology lessons', 'Home science and hobby', 'Basic plant and tissue slides'],
      fr: ['Cours de SVT', 'Sciences à la maison et loisirs', 'Lames simples de végétaux et tissus'],
    },
    inBox: {
      en: ['Microscope with dust cover', 'WF10× eyepiece', '5 prepared slides', 'Power adapter', 'User manual'],
      fr: ['Microscope avec housse', 'Oculaire WF10×', '5 lames préparées', 'Adaptateur secteur', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Monocular, 45° inclined, 360° rotating', fr: 'Monoculaire, inclinée à 45°, rotative 360°' } },
      { key: 'magnification', value: same('40–400×') },
      { key: 'objectives', value: same('4× / 0.10 · 10× / 0.25 · 40× / 0.65') },
      { key: 'eyepieces', value: same('WF10× / 18') },
      { key: 'condenser', value: { en: 'Disc diaphragm, NA 0.65', fr: 'Diaphragme à disque, ON 0,65' } },
      { key: 'stage', value: same('90 × 90') },
      { key: 'focus', value: { en: 'Coaxial coarse and fine', fr: 'Macro et micrométrique coaxiales' } },
      { key: 'illumination', value: { en: 'LED 1 W, dimmable', fr: 'LED 1 W, variable' } },
      { key: 'power', value: { en: '230 V adapter or 3 × AA', fr: 'Adaptateur 230 V ou 3 piles AA' } },
      { key: 'dimensions', value: same('170 × 120 × 330') },
      { key: 'weight', value: same('1.9') },
    ],
    reviews: [
      { name: 'Sophie L.', date: '2026-09-02', rating: 5, text: { en: 'Bought it for my 11-year-old. Solid, simple to focus and the LED is bright enough even at 400×.', fr: 'Acheté pour mon fils de 11 ans. Solide, facile à régler et la LED est assez lumineuse même à 400×.' } },
      { name: 'Marc D.', date: '2026-06-14', rating: 4, text: { en: 'Great value for a classroom set. I would love a mechanical stage, but for the price it is excellent.', fr: 'Excellent rapport qualité-prix pour équiper une classe. Une platine mécanique serait un plus, mais à ce prix c\'est top.' } },
    ],
  },
  {
    slug: 'biolab-b50-binocular',
    name: 'Biolab B-50 Lab',
    sku: 'BL-B50-0214',
    category: 'biological',
    image: imgClassic,
    price: 690,
    rrp: 790,
    optics: 'binocular',
    maxMag: 1000,
    applications: ['biology', 'medicine', 'microbiology', 'education'],
    stock: 'in',
    featured: true,
    short: { en: 'Binocular laboratory microscope, 40–1000×', fr: 'Microscope de laboratoire binoculaire, 40–1000×' },
    description: {
      en: [
        'The B-50 Lab is our best-selling workhorse for universities and clinical training labs. A Siedentopf binocular head with adjustable interpupillary distance keeps long sessions comfortable.',
        'Four achromatic objectives, including a spring-loaded 100× oil immersion lens, and an Abbe NA 1.25 condenser deliver crisp images of blood smears and stained bacteria.',
      ],
      fr: [
        'Le B-50 Lab est notre best-seller pour les universités et les laboratoires de formation clinique. Sa tête binoculaire Siedentopf à écart pupillaire réglable reste confortable pendant de longues séances.',
        'Quatre objectifs achromatiques, dont un 100× à immersion rétractable, et un condenseur d\'Abbe ON 1,25 offrent des images nettes de frottis sanguins et de bactéries colorées.',
      ],
    },
    uses: {
      en: ['University practicals', 'Haematology and cytology training', 'Microbiology with oil immersion'],
      fr: ['Travaux pratiques universitaires', 'Formation en hématologie et cytologie', 'Microbiologie à immersion'],
    },
    inBox: {
      en: ['Microscope with dust cover', 'Pair of WF10× eyepieces', 'Immersion oil 5 ml', 'Blue filter', 'Power cord', 'User manual'],
      fr: ['Microscope avec housse', 'Paire d\'oculaires WF10×', 'Huile d\'immersion 5 ml', 'Filtre bleu', 'Cordon secteur', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Binocular, Siedentopf, 30° inclined', fr: 'Binoculaire Siedentopf, inclinée à 30°' } },
      { key: 'magnification', value: same('40–1000×') },
      { key: 'objectives', value: same('4× / 0.10 · 10× / 0.25 · 40× / 0.65 · 100× / 1.25 oil') },
      { key: 'eyepieces', value: same('WF10× / 20') },
      { key: 'condenser', value: { en: 'Abbe NA 1.25 with iris diaphragm', fr: 'Abbe ON 1,25 avec diaphragme à iris' } },
      { key: 'stage', value: { en: '140 × 132, mechanical, 80 × 35 travel', fr: '140 × 132, mécanique, course 80 × 35' } },
      { key: 'focus', value: { en: 'Coaxial coarse/fine, 0.002 mm', fr: 'Macro/micro coaxiales, 0,002 mm' } },
      { key: 'illumination', value: { en: 'LED 3 W, Köhler-type', fr: 'LED 3 W, type Köhler' } },
      { key: 'dimensions', value: same('310 × 190 × 365') },
      { key: 'weight', value: same('6.2') },
    ],
    reviews: [
      { name: 'Dr. Anna K.', date: '2026-10-21', rating: 5, text: { en: 'We run twelve of these in our training lab. Optics are consistent from unit to unit, which matters for teaching.', fr: 'Nous en utilisons douze en salle de TP. L\'optique est homogène d\'un appareil à l\'autre, essentiel pour enseigner.' } },
      { name: 'Julien P.', date: '2026-07-08', rating: 5, text: { en: 'Oil immersion images are surprisingly sharp for this price. Mechanical stage is smooth.', fr: 'Images à immersion étonnamment nettes pour ce prix. La platine mécanique est fluide.' } },
      { name: 'Eva S.', date: '2026-03-30', rating: 4, text: { en: 'Very good microscope. The included instructions could be more detailed.', fr: 'Très bon microscope. La notice pourrait être plus détaillée.' } },
    ],
  },
  {
    slug: 'biolab-b80-trinocular-pro',
    name: 'Biolab B-80 Trinocular Pro',
    sku: 'BL-B80-0330',
    category: 'biological',
    image: imgClassic,
    price: 1490,
    rrp: 1690,
    optics: 'trinocular',
    maxMag: 1000,
    applications: ['medicine', 'microbiology', 'biology', 'pharma'],
    stock: 'low',
    short: { en: 'Trinocular research microscope with plan optics', fr: 'Microscope de recherche trinoculaire, optique plan' },
    description: {
      en: [
        'The B-80 Trinocular Pro brings infinity-corrected plan achromatic optics and true Köhler illumination to research and diagnostic labs. Images stay flat and sharp across the whole field — exactly what you need for documentation.',
        'A 50/50 trinocular port accepts any C-mount camera, so you can observe and record at the same time. Ergonomic low-position controls reduce strain during long screening sessions.',
      ],
      fr: [
        'Le B-80 Trinocular Pro apporte une optique plan achromatique corrigée à l\'infini et un véritable éclairage de Köhler aux laboratoires de recherche et de diagnostic. L\'image reste plane et nette sur tout le champ — idéal pour la documentation.',
        'Le port trinoculaire 50/50 accepte toute caméra monture C : observez et enregistrez simultanément. Les commandes en position basse limitent la fatigue lors des longues séances.',
      ],
    },
    uses: {
      en: ['Clinical diagnostics', 'Research documentation with a camera', 'Pharmaceutical QC'],
      fr: ['Diagnostic clinique', 'Documentation de recherche avec caméra', 'Contrôle qualité pharmaceutique'],
    },
    inBox: {
      en: ['Microscope with dust cover', 'Pair of WF10× eyepieces', 'C-mount adapter 0.5×', 'Immersion oil', 'Filters: blue, green', 'User manual'],
      fr: ['Microscope avec housse', 'Paire d\'oculaires WF10×', 'Adaptateur monture C 0,5×', 'Huile d\'immersion', 'Filtres bleu et vert', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Trinocular, 30° inclined, 50/50 split', fr: 'Trinoculaire, inclinée à 30°, partage 50/50' } },
      { key: 'magnification', value: same('40–1000×') },
      { key: 'objectives', value: { en: 'Infinity plan: 4× / 0.10 · 10× / 0.25 · 40× / 0.65 · 100× / 1.25 oil', fr: 'Plan infini : 4× / 0,10 · 10× / 0,25 · 40× / 0,65 · 100× / 1,25 huile' } },
      { key: 'eyepieces', value: same('EW10× / 22') },
      { key: 'condenser', value: { en: 'Swing-out Abbe NA 1.25', fr: 'Abbe escamotable ON 1,25' } },
      { key: 'stage', value: { en: '187 × 147, rackless, 76 × 52 travel', fr: '187 × 147, sans crémaillère, course 76 × 52' } },
      { key: 'illumination', value: { en: 'LED 5 W, true Köhler', fr: 'LED 5 W, Köhler véritable' } },
      { key: 'camera', value: { en: 'C-mount port (camera not included)', fr: 'Port monture C (caméra non incluse)' } },
      { key: 'dimensions', value: same('360 × 220 × 420') },
      { key: 'weight', value: same('8.4') },
    ],
    reviews: [
      { name: 'Lea B.', date: '2026-08-19', rating: 5, text: { en: 'Flat field is excellent, edges are sharp even with our 20 MP camera.', fr: 'Champ plan excellent, les bords restent nets même avec notre caméra 20 MP.' } },
    ],
  },
  {
    slug: 'biolab-s15-zoom',
    name: 'Biolab S-15 Zoom',
    sku: 'BL-S15-0412',
    category: 'stereo',
    image: imgStereoZoom,
    price: 1150,
    rrp: 1290,
    optics: 'trinocular',
    maxMag: 90,
    applications: ['ecology', 'biology', 'chemistry', 'education'],
    stock: 'in',
    featured: true,
    short: { en: 'Trinocular stereo zoom microscope, 7–45×', fr: 'Stéréomicroscope zoom trinoculaire, 7–45×' },
    description: {
      en: [
        'The S-15 Zoom gives you a true three-dimensional view of solid objects with a smooth 1:6.4 zoom. It is the tool of choice for dissection, entomology, mineralogy and electronics inspection.',
        'The trinocular head lets you attach a camera, while the articulated LED ring light and transmitted base light handle both opaque and translucent samples.',
      ],
      fr: [
        'Le S-15 Zoom offre une vraie vision en relief des objets pleins grâce à un zoom fluide 1:6,4. C\'est l\'outil de référence pour la dissection, l\'entomologie, la minéralogie et le contrôle électronique.',
        'La tête trinoculaire accueille une caméra, tandis que l\'anneau LED et l\'éclairage par transmission s\'adaptent aux échantillons opaques comme translucides.',
      ],
    },
    uses: {
      en: ['Dissection and entomology', 'Electronics and solder inspection', 'Geology and gemmology'],
      fr: ['Dissection et entomologie', 'Contrôle des cartes électroniques', 'Géologie et gemmologie'],
    },
    inBox: {
      en: ['Stereo head on track stand', 'Pair of WF10× eyepieces', 'LED ring light', 'Black/white stage plate', 'Dust cover', 'User manual'],
      fr: ['Tête stéréo sur colonne', 'Paire d\'oculaires WF10×', 'Anneau lumineux LED', 'Plaque de platine noir/blanc', 'Housse', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Trinocular, 45° inclined', fr: 'Trinoculaire, inclinée à 45°' } },
      { key: 'zoom', value: same('0.7–4.5× (1:6.4)') },
      { key: 'magnification', value: { en: '7–45× (up to 90× with 2× auxiliary lens)', fr: '7–45× (jusqu\'à 90× avec lentille 2×)' } },
      { key: 'eyepieces', value: same('WF10× / 20') },
      { key: 'workingDistance', value: same('100') },
      { key: 'illumination', value: { en: 'LED ring light + transmitted LED', fr: 'Anneau LED + LED transmise' } },
      { key: 'camera', value: { en: 'C-mount port', fr: 'Port monture C' } },
      { key: 'dimensions', value: same('280 × 220 × 410') },
      { key: 'weight', value: same('5.6') },
    ],
    reviews: [
      { name: 'Ines V.', date: '2026-10-02', rating: 5, text: { en: 'Our go-to for inspecting solder joints. Zoom is smooth and parfocal.', fr: 'Notre outil de référence pour les soudures. Zoom fluide et parfocal.' } },
      { name: 'Hugo T.', date: '2026-05-11', rating: 4, text: { en: 'Great image. The ring light is very bright — I keep it at 40%.', fr: 'Très belle image. L\'anneau LED est très puissant — je le garde à 40 %.' } },
    ],
  },
  {
    slug: 'biolab-s20-student',
    name: 'Biolab S-20 Student',
    sku: 'BL-S20-0405',
    category: 'stereo',
    image: imgStereo,
    price: 320,
    rrp: 369,
    optics: 'binocular',
    maxMag: 40,
    applications: ['education', 'kids', 'ecology'],
    stock: 'in',
    short: { en: 'Binocular stereo microscope, 20× / 40×', fr: 'Stéréomicroscope binoculaire, 20× / 40×' },
    description: {
      en: [
        'The S-20 Student is a simple, rugged stereo microscope with two fixed magnifications — perfect for looking at insects, leaves, coins and minerals in 3D.',
        'Cordless LED top and bottom lights make it ideal for classrooms without many power sockets.',
      ],
      fr: [
        'Le S-20 Student est un stéréomicroscope simple et robuste à deux grossissements fixes — parfait pour observer en 3D insectes, feuilles, pièces de monnaie et minéraux.',
        'Ses éclairages LED supérieur et inférieur sans fil conviennent aux salles de classe peu équipées en prises.',
      ],
    },
    uses: {
      en: ['Nature study in class', 'Hobby collecting', 'Quick visual inspection'],
      fr: ['Étude de la nature en classe', 'Collections et loisirs', 'Inspection visuelle rapide'],
    },
    inBox: {
      en: ['Microscope', 'Pair of WF10× eyepieces', 'Rechargeable battery', 'Stage plates', 'User manual'],
      fr: ['Microscope', 'Paire d\'oculaires WF10×', 'Batterie rechargeable', 'Plaques de platine', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Binocular, 45° inclined', fr: 'Binoculaire, inclinée à 45°' } },
      { key: 'magnification', value: same('20× / 40×') },
      { key: 'objectives', value: { en: '2× / 4× on rotating turret', fr: '2× / 4× sur tourelle' } },
      { key: 'eyepieces', value: same('WF10× / 20') },
      { key: 'workingDistance', value: same('75') },
      { key: 'illumination', value: { en: 'Cordless LED, top and bottom', fr: 'LED sans fil, dessus et dessous' } },
      { key: 'dimensions', value: same('210 × 160 × 300') },
      { key: 'weight', value: same('2.3') },
    ],
    reviews: [
      { name: 'Camille R.', date: '2026-04-22', rating: 5, text: { en: 'The kids love it. Battery lasts a whole week of lessons.', fr: 'Les enfants adorent. La batterie tient une semaine de cours.' } },
    ],
  },
  {
    slug: 'biolab-i300-inverted',
    name: 'Biolab I-300 Inverted',
    sku: 'BL-I300-0511',
    category: 'inverted',
    image: imgInverted,
    price: 3950,
    rrp: 4390,
    optics: 'trinocular',
    maxMag: 400,
    applications: ['medicine', 'pharma', 'biology'],
    stock: 'low',
    short: { en: 'Inverted microscope with phase contrast', fr: 'Microscope inversé à contraste de phase' },
    description: {
      en: [
        'The I-300 lets you observe living cells directly in flasks, Petri dishes and multi-well plates. Long-working-distance plan phase objectives and a 75 mm condenser give clean phase contrast through thick plasticware.',
        'A compact footprint fits inside laminar-flow cabinets, and the trinocular port makes it easy to document confluence and morphology.',
      ],
      fr: [
        'L\'I-300 permet d\'observer des cellules vivantes directement en flacon, en boîte de Petri ou en plaque multipuits. Ses objectifs plan à contraste de phase et longue distance de travail, associés à un condenseur de 75 mm, offrent un contraste net à travers les plastiques épais.',
        'Compact, il trouve sa place sous une hotte à flux laminaire, et le port trinoculaire facilite la documentation de la confluence et de la morphologie.',
      ],
    },
    uses: {
      en: ['Cell culture monitoring', 'IVF and embryology', 'Biologics development'],
      fr: ['Suivi de cultures cellulaires', 'FIV et embryologie', 'Développement de biomédicaments'],
    },
    inBox: {
      en: ['Microscope', 'Pair of WF10× eyepieces', 'Phase slider and centring telescope', 'Plate and flask holders', 'User manual'],
      fr: ['Microscope', 'Paire d\'oculaires WF10×', 'Curseur de phase et télescope de centrage', 'Supports de plaques et flacons', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Trinocular, 45° inclined', fr: 'Trinoculaire, inclinée à 45°' } },
      { key: 'magnification', value: same('40–400×') },
      { key: 'objectives', value: { en: 'LWD plan: 4× / 0.10 · 10× / 0.25 PH · 20× / 0.40 PH · 40× / 0.60 PH', fr: 'Plan LDT : 4× / 0,10 · 10× / 0,25 PH · 20× / 0,40 PH · 40× / 0,60 PH' } },
      { key: 'condenser', value: { en: 'LWD 75 mm, NA 0.30', fr: 'Longue distance 75 mm, ON 0,30' } },
      { key: 'contrast', value: { en: 'Brightfield, phase contrast', fr: 'Fond clair, contraste de phase' } },
      { key: 'stage', value: same('230 × 160') },
      { key: 'illumination', value: { en: 'LED 5 W', fr: 'LED 5 W' } },
      { key: 'dimensions', value: same('410 × 250 × 520') },
      { key: 'weight', value: same('11.5') },
    ],
    reviews: [
      { name: 'Dr. Nils H.', date: '2026-09-28', rating: 5, text: { en: 'Fits under our hood and phase contrast is very clean on T75 flasks.', fr: 'Tient sous notre hotte, et le contraste de phase est très net sur flacons T75.' } },
    ],
  },
  {
    slug: 'biolab-f500-fluorescence',
    name: 'Biolab F-500 Fluorescence',
    sku: 'BL-F500-0620',
    category: 'fluorescence',
    image: imgFluo,
    price: 5900,
    rrp: 6490,
    optics: 'binocular',
    maxMag: 1000,
    applications: ['medicine', 'microbiology', 'biology'],
    stock: 'in',
    short: { en: 'LED epi-fluorescence microscope, B/G/U filters', fr: 'Microscope à épifluorescence LED, filtres B/G/U' },
    description: {
      en: [
        'The F-500 combines a high-quality brightfield microscope with LED epi-fluorescence. Three filter cubes (blue, green, UV) cover the most common fluorophores including FITC, TRITC and DAPI.',
        'LED excitation means no mercury lamp, no warm-up time and more than 20 000 hours of service life.',
      ],
      fr: [
        'Le F-500 associe un microscope à fond clair de qualité à l\'épifluorescence LED. Trois cubes de filtres (bleu, vert, UV) couvrent les fluorophores les plus courants : FITC, TRITC et DAPI.',
        'L\'excitation LED supprime la lampe au mercure et le temps de chauffe, pour plus de 20 000 heures de durée de vie.',
      ],
    },
    uses: {
      en: ['Immunofluorescence', 'Tuberculosis (auramine) screening', 'Live/dead bacterial staining'],
      fr: ['Immunofluorescence', 'Dépistage de la tuberculose (auramine)', 'Coloration bactérienne vivant/mort'],
    },
    inBox: {
      en: ['Microscope', 'Pair of WF10× eyepieces', 'B, G and U filter cubes', 'UV shield', 'Non-fluorescent immersion oil', 'User manual'],
      fr: ['Microscope', 'Paire d\'oculaires WF10×', 'Cubes de filtres B, G et U', 'Écran anti-UV', 'Huile d\'immersion non fluorescente', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Binocular, 30° inclined', fr: 'Binoculaire, inclinée à 30°' } },
      { key: 'magnification', value: same('40–1000×') },
      { key: 'objectives', value: { en: 'Plan fluor: 4× · 10× · 40× · 100× oil', fr: 'Plan fluor : 4× · 10× · 40× · 100× huile' } },
      { key: 'filters', value: same('B (FITC) · G (TRITC) · U (DAPI)') },
      { key: 'illumination', value: { en: 'Transmitted LED 3 W + fluorescence LED', fr: 'LED transmise 3 W + LED de fluorescence' } },
      { key: 'dimensions', value: same('380 × 230 × 470') },
      { key: 'weight', value: same('10.2') },
    ],
    reviews: [
      { name: 'Clara M.', date: '2026-06-03', rating: 5, text: { en: 'DAPI and FITC are bright and the filters switch quickly. No more waiting for the lamp.', fr: 'DAPI et FITC très lumineux, changement de filtre rapide. Fini l\'attente de la lampe.' } },
    ],
  },
  {
    slug: 'biolab-f700-trinocular',
    name: 'Biolab F-700 Trinocular',
    sku: 'BL-F700-0644',
    category: 'fluorescence',
    image: imgFluo,
    price: 7800,
    rrp: 8590,
    optics: 'trinocular',
    maxMag: 1000,
    applications: ['medicine', 'pharma', 'biology'],
    stock: 'low',
    short: { en: 'Trinocular fluorescence system for imaging', fr: 'Système de fluorescence trinoculaire pour l\'imagerie' },
    description: {
      en: [
        'The F-700 is built for fluorescence imaging. A 100/0 trinocular port sends all the light to the camera, and a five-position filter turret lets you add custom filter sets.',
        'Infinity-corrected plan fluorite objectives deliver high contrast and accurate colour across the field.',
      ],
      fr: [
        'Le F-700 est conçu pour l\'imagerie de fluorescence. Son port trinoculaire 100/0 envoie toute la lumière vers la caméra, et sa tourelle à cinq positions accueille des jeux de filtres personnalisés.',
        'Ses objectifs plan fluorite corrigés à l\'infini assurent un contraste élevé et des couleurs fidèles sur tout le champ.',
      ],
    },
    uses: {
      en: ['FISH and cytogenetics', 'Fluorescence imaging', 'Cell biology research'],
      fr: ['FISH et cytogénétique', 'Imagerie de fluorescence', 'Recherche en biologie cellulaire'],
    },
    inBox: {
      en: ['Microscope', 'Pair of EW10× eyepieces', 'B, G and U filter cubes', 'C-mount adapter 0.65×', 'User manual'],
      fr: ['Microscope', 'Paire d\'oculaires EW10×', 'Cubes de filtres B, G et U', 'Adaptateur monture C 0,65×', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Trinocular, 100/0 and 0/100 split', fr: 'Trinoculaire, partage 100/0 et 0/100' } },
      { key: 'magnification', value: same('40–1000×') },
      { key: 'objectives', value: { en: 'Plan fluorite: 4× · 10× · 20× · 40× · 100× oil', fr: 'Plan fluorite : 4× · 10× · 20× · 40× · 100× huile' } },
      { key: 'filters', value: { en: '5-position turret, B · G · U included', fr: 'Tourelle 5 positions, B · G · U inclus' } },
      { key: 'camera', value: { en: 'C-mount port (camera not included)', fr: 'Port monture C (caméra non incluse)' } },
      { key: 'dimensions', value: same('400 × 250 × 500') },
      { key: 'weight', value: same('12.8') },
    ],
    reviews: [],
  },
  {
    slug: 'biolab-d1-lcd',
    name: 'Biolab D-1 LCD',
    sku: 'BL-D1-0710',
    category: 'digital',
    image: imgDigital,
    price: 540,
    rrp: 599,
    optics: 'digital',
    maxMag: 1000,
    applications: ['education', 'kids', 'biology'],
    stock: 'in',
    featured: true,
    short: { en: 'Digital microscope with 7" touchscreen', fr: 'Microscope numérique avec écran tactile 7"' },
    description: {
      en: [
        'The D-1 LCD replaces eyepieces with a 7-inch touchscreen, so a whole group can look at the same specimen at once. Capture photos and Full HD video straight to an SD card.',
        'Ideal for classrooms, science clubs and anyone who wears glasses and finds eyepieces uncomfortable.',
      ],
      fr: [
        'Le D-1 LCD remplace les oculaires par un écran tactile de 7 pouces : tout un groupe observe le même échantillon en même temps. Photos et vidéos Full HD s\'enregistrent directement sur carte SD.',
        'Idéal en classe, en club de sciences et pour les porteurs de lunettes que les oculaires gênent.',
      ],
    },
    uses: {
      en: ['Group demonstrations', 'Science clubs', 'Documenting samples'],
      fr: ['Démonstrations en groupe', 'Clubs de sciences', 'Documentation d\'échantillons'],
    },
    inBox: {
      en: ['Microscope with screen', '16 GB SD card', '10 prepared slides', 'USB-C cable and charger', 'User manual'],
      fr: ['Microscope avec écran', 'Carte SD 16 Go', '10 lames préparées', 'Câble USB-C et chargeur', 'Manuel d\'utilisation'],
    },
    specs: [
      { key: 'head', value: { en: 'Digital, no eyepieces', fr: 'Numérique, sans oculaire' } },
      { key: 'screen', value: { en: '7" IPS touchscreen, 1024 × 600', fr: 'Écran tactile IPS 7", 1024 × 600' } },
      { key: 'camera', value: { en: '5 MP, photo and 1080p video', fr: '5 MP, photo et vidéo 1080p' } },
      { key: 'magnification', value: { en: '40–1000× (on screen)', fr: '40–1000× (à l\'écran)' } },
      { key: 'objectives', value: same('4× · 10× · 40×') },
      { key: 'illumination', value: { en: 'LED top and bottom', fr: 'LED dessus et dessous' } },
      { key: 'power', value: { en: 'Built-in battery, 5 h', fr: 'Batterie intégrée, 5 h' } },
      { key: 'weight', value: same('2.1') },
    ],
    reviews: [
      { name: 'Paul G.', date: '2026-10-11', rating: 5, text: { en: 'Perfect for our science club — everyone sees the image at once.', fr: 'Parfait pour notre club de sciences — tout le monde voit l\'image en même temps.' } },
      { name: 'Nadia F.', date: '2026-02-17', rating: 4, text: { en: 'Screen is bright. I wish the SD card were larger, but it works great.', fr: 'Écran lumineux. Carte SD un peu juste, mais ça fonctionne très bien.' } },
    ],
  },
  {
    slug: 'biolab-d2-junior',
    name: 'Biolab D-2 Junior',
    sku: 'BL-D2-0722',
    category: 'digital',
    image: imgDigital,
    price: 179,
    rrp: 199,
    optics: 'digital',
    maxMag: 400,
    applications: ['kids', 'education'],
    stock: 'in',
    short: { en: 'Kids’ digital microscope with USB camera', fr: 'Microscope numérique enfant avec caméra USB' },
    description: {
      en: [
        'The D-2 Junior is a friendly first digital microscope for ages 8 and up. Connect it to a laptop or tablet via USB-C and explore the micro-world together on a big screen.',
        'Rounded edges, a cool LED and a sturdy base make it safe and fun for young scientists.',
      ],
      fr: [
        'Le D-2 Junior est un premier microscope numérique accessible dès 8 ans. Branchez-le en USB-C à un ordinateur ou une tablette et explorez le micro-monde ensemble sur grand écran.',
        'Bords arrondis, LED qui ne chauffe pas et socle stable : sûr et amusant pour les jeunes scientifiques.',
      ],
    },
    uses: {
      en: ['Kids’ science at home', 'Primary school lessons', 'Gift for curious minds'],
      fr: ['Sciences à la maison', 'Cours à l\'école primaire', 'Cadeau pour les curieux'],
    },
    inBox: {
      en: ['Microscope', 'USB-C cable', 'Activity booklet', '6 prepared and 4 blank slides'],
      fr: ['Microscope', 'Câble USB-C', 'Livret d\'activités', '6 lames préparées et 4 vierges'],
    },
    specs: [
      { key: 'head', value: { en: 'Digital, USB camera', fr: 'Numérique, caméra USB' } },
      { key: 'camera', value: { en: '2 MP, works with Windows, macOS, Android', fr: '2 MP, compatible Windows, macOS, Android' } },
      { key: 'magnification', value: same('40–400×') },
      { key: 'illumination', value: { en: 'LED, battery or USB powered', fr: 'LED, sur piles ou USB' } },
      { key: 'weight', value: same('0.9') },
    ],
    reviews: [],
  },
  {
    slug: 'biolab-eyepieces-wf10x',
    name: 'Biolab WF10×/20 eyepieces',
    sku: 'BL-AC-1020',
    category: 'accessories',
    image: imgEyepiece,
    price: 49,
    rrp: 59,
    optics: 'none',
    maxMag: 10,
    applications: ['education', 'biology', 'medicine'],
    stock: 'in',
    short: { en: 'Pair of wide-field eyepieces, 23.2 mm', fr: 'Paire d\'oculaires grand champ, 23,2 mm' },
    description: {
      en: [
        'A pair of high-eyepoint WF10× eyepieces with a 20 mm field number. Fold-down rubber cups make them comfortable with or without glasses.',
        'Fits all Biolab biological and stereo microscopes, as well as most microscopes with standard 23.2 mm tubes.',
      ],
      fr: [
        'Une paire d\'oculaires WF10× à pupille haute et indice de champ de 20 mm. Leurs bonnettes rabattables conviennent avec ou sans lunettes.',
        'Compatibles avec tous les microscopes biologiques et stéréo Biolab, ainsi qu\'avec la plupart des microscopes à tube standard de 23,2 mm.',
      ],
    },
    uses: {
      en: ['Replacing worn eyepieces', 'Upgrading student microscopes'],
      fr: ['Remplacement d\'oculaires usés', 'Amélioration des microscopes élèves'],
    },
    inBox: {
      en: ['2 × WF10×/20 eyepieces', 'Rubber eyecups', 'Storage case'],
      fr: ['2 oculaires WF10×/20', 'Bonnettes en caoutchouc', 'Étui de rangement'],
    },
    specs: [
      { key: 'magnification', value: same('10×') },
      { key: 'fieldNumber', value: same('20') },
      { key: 'compat', value: { en: '23.2 mm eyepiece tubes', fr: 'Tubes porte-oculaire 23,2 mm' } },
      { key: 'weight', value: same('0.12') },
    ],
    reviews: [
      { name: 'Thomas W.', date: '2026-01-09', rating: 5, text: { en: 'Noticeably wider field than the stock eyepieces on my old microscope.', fr: 'Champ nettement plus large que les oculaires d\'origine de mon ancien microscope.' } },
    ],
  },
  {
    slug: 'biolab-eyepieces-wf16x',
    name: 'Biolab WF16×/11 eyepieces',
    sku: 'BL-AC-1611',
    category: 'accessories',
    image: imgEyepiece,
    price: 59,
    rrp: 69,
    optics: 'none',
    maxMag: 16,
    applications: ['biology', 'microbiology', 'education'],
    stock: 'in',
    short: { en: 'Pair of high-power eyepieces, 23.2 mm', fr: 'Paire d\'oculaires fort grossissement, 23,2 mm' },
    description: {
      en: [
        'Boost total magnification up to 1600× with a pair of WF16× eyepieces. Useful for examining fine detail in bacteria, diatoms and blood cells.',
        'Fits all Biolab biological microscopes and most microscopes with standard 23.2 mm tubes.',
      ],
      fr: [
        'Augmentez le grossissement total jusqu\'à 1600× avec une paire d\'oculaires WF16×. Pratique pour détailler bactéries, diatomées et cellules sanguines.',
        'Compatibles avec tous les microscopes biologiques Biolab et la plupart des microscopes à tube standard de 23,2 mm.',
      ],
    },
    uses: {
      en: ['Fine detail at high magnification', 'Diatoms and microbiology'],
      fr: ['Détails fins à fort grossissement', 'Diatomées et microbiologie'],
    },
    inBox: {
      en: ['2 × WF16×/11 eyepieces', 'Storage case'],
      fr: ['2 oculaires WF16×/11', 'Étui de rangement'],
    },
    specs: [
      { key: 'magnification', value: same('16×') },
      { key: 'fieldNumber', value: same('11') },
      { key: 'compat', value: { en: '23.2 mm eyepiece tubes', fr: 'Tubes porte-oculaire 23,2 mm' } },
      { key: 'weight', value: same('0.14') },
    ],
    reviews: [],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (c: CategoryId) => products.filter((p) => p.category === c);
export const featuredProducts = () => products.filter((p) => p.featured);
export const relatedProducts = (p: Product, n = 4) => {
  const others = products.filter((x) => x.slug !== p.slug);
  const acc = others.filter((x) => x.category === 'accessories');
  const same = others.filter((x) => x.category === p.category && x.category !== 'accessories');
  const rest = others.filter((x) => !acc.includes(x) && !same.includes(x));
  return [...same, ...acc, ...rest].slice(0, n);
};

/** Minimal client-safe index used by search, cart and filters. */
export function clientIndex(lang: Lang) {
  return products.map((p) => ({
    slug: p.slug,
    name: p.name,
    short: p.short[lang],
    category: p.category,
    price: p.price,
    optics: p.optics,
    maxMag: p.maxMag,
    applications: p.applications,
  }));
}
