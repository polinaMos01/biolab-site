import type { APIRoute } from 'astro';
import { makePdf } from '../../../../lib/pdf';
import { dictionaries, fmt, formatPrice, locales, type Lang } from '../../../../i18n';
import { products, specLabels } from '../../../../data/products';

const docs = ['user-manual', 'declaration'] as const;

export function getStaticPaths() {
  return locales.flatMap((lang) => products.flatMap((p) => docs.map((doc) => ({ params: { lang, slug: p.slug, doc } }))));
}

const copy = {
  en: {
    manual: 'User manual',
    decl: 'EU declaration of conformity',
    overview: 'Overview',
    specs: 'Specifications',
    box: 'In the box',
    care: 'Care and safety',
    careText: [
      'Unplug the illuminator before cleaning. Wipe optics only with lens tissue and a drop of lens cleaner; never use paper towels.',
      'Always start focusing with the lowest magnification objective and lower the stage before changing slides.',
      'Cover the microscope with the dust cover after use and store it in a dry room between 5 and 40 °C.',
    ],
    declText: (name: string, sku: string) => [
      `We declare under our sole responsibility that the product ${name} (reference ${sku}) to which this declaration relates is in conformity with the following EU directives:`,
      '2014/35/EU Low Voltage Directive · 2014/30/EU Electromagnetic Compatibility Directive · 2011/65/EU RoHS Directive.',
      'Harmonised standards applied: EN 61010-1, EN 61326-1, EN IEC 63000.',
      'Place and date of issue: Lyon, France, 1 March 2026.',
    ],
  },
  fr: {
    manual: 'Manuel d’utilisation',
    decl: 'Déclaration UE de conformité',
    overview: 'Présentation',
    specs: 'Caractéristiques',
    box: 'Contenu du colis',
    care: 'Entretien et sécurité',
    careText: [
      'Débranchez l’éclairage avant tout nettoyage. Nettoyez les optiques uniquement avec du papier optique et une goutte de nettoyant ; jamais avec de l’essuie-tout.',
      'Commencez toujours la mise au point avec l’objectif le plus faible et abaissez la platine avant de changer de lame.',
      'Après usage, couvrez le microscope de sa housse et rangez-le dans une pièce sèche entre 5 et 40 °C.',
    ],
    declText: (name: string, sku: string) => [
      `Nous déclarons sous notre seule responsabilité que le produit ${name} (référence ${sku}) faisant l’objet de la présente déclaration est conforme aux directives européennes suivantes :`,
      '2014/35/UE Basse tension · 2014/30/UE Compatibilité électromagnétique · 2011/65/UE RoHS.',
      'Normes harmonisées appliquées : EN 61010-1, EN 61326-1, EN IEC 63000.',
      'Lieu et date d’émission : Lyon, France, le 1er mars 2026.',
    ],
  },
} satisfies Record<Lang, unknown>;

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const p = products.find((x) => x.slug === params.slug)!;
  const t = dictionaries[lang];
  const c = copy[lang];
  const blue: [number, number, number] = [0.165, 0.506, 0.722];
  const isManual = params.doc === 'user-manual';
  const title = `${isManual ? c.manual : c.decl} — ${p.name}`;
  const blocks = [
    { text: 'BIOLAB', size: 10, bold: true, color: blue },
    { text: isManual ? c.manual : c.decl, size: 22, bold: true, gap: 8 },
    { text: `${p.name} · ${t.product.sku} ${p.sku}`, size: 12, gap: 4 },
  ];
  if (isManual) {
    blocks.push(
      { text: c.overview, size: 14, bold: true, gap: 18, color: blue } as never,
      ...p.description[lang].map((d) => ({ text: d, gap: 6 })),
      { text: c.specs, size: 14, bold: true, gap: 16, color: blue } as never,
      ...p.specs.map((s) => ({ text: `${specLabels[s.key][lang]}: ${typeof s.value === 'string' ? s.value : s.value[lang]}`, gap: 2 })),
      { text: c.box, size: 14, bold: true, gap: 16, color: blue } as never,
      ...p.inBox[lang].map((i) => ({ text: `• ${i}`, gap: 2 })),
      { text: c.care, size: 14, bold: true, gap: 16, color: blue } as never,
      ...c.careText.map((x) => ({ text: x, gap: 6 })),
      { text: `${t.product.priceLabel}: ${formatPrice(lang, p.price)}`, gap: 16 },
    );
  } else {
    blocks.push(...c.declText(p.name, p.sku).map((x) => ({ text: x, gap: 10 })));
  }
  blocks.push({ text: fmt(t.product.docFooter, {}), size: 9, gap: 28, color: [0.45, 0.45, 0.45] } as never);
  const pdf = makePdf(title, blocks);
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } });
};
