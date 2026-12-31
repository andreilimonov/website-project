export type Coffee = {
  slug: string;
  name: string;
  image: string;
  prices: { 250: number; 500: number; 1000: number };
  region: string;
  notes: string;
  description: string;
  longDescription: string;
};

export const coffees: Coffee[] = [
  {
    slug: "guatemala-antigua",
    name: "Guatemala Antigua",
    image: "/figma/guatemala.png",
    prices: { 250: 39, 500: 75, 1000: 140 },
    region: "Antigua, Gwatemala",
    notes: "gorzka czekolada, karmel, pomarańcza, orzech laskowy",
    description: "Klasyczna kawa z regionu Antigua w Gwatemali, uprawiana na żyznych glebach wulkanicznych. Charakteryzuje się aksamitnym ciałem, bogatym aromatem oraz wyraźną słodyczą.",
    longDescription: "Guatemala Antigua to klasyczna kawa pochodząca z jednego z najbardziej prestiżowych regionów uprawy kawy w Gwatemali. Uprawiana na wysokości 1500–1700 m n.p.m. na żyznych glebach wulkanicznych, charakteryzuje się wyjątkową głębią smaku i doskonałą równowagą. W filiżance dominują nuty gorzkiej czekolady, karmelu, pomarańczy oraz orzecha laskowego. Kawa ma aksamitne body, wyraźną słodycz i długi, przyjemny finisz, dzięki czemu doskonale sprawdza się zarówno w espresso, jak i w metodach alternatywnych.",
  },

  {
    slug: "ethiopia-djimmah",
    name: "Ethiopia Djimmah",
    image: "/figma/ethiopia.png",
    prices: { 250: 38, 500: 70, 1000: 130 },
    region: "Djimmah, Etiopia",
    notes: "owoce leśne, cytrusy, czekolada",
    description: "Wyrazista kawa o owocowym aromacie, lekkiej kwasowości i słodkim finiszu.",
    longDescription: "Ethiopia Djimmah pochodzi z kolebki kawy. Ziarna dojrzewają na wysoko położonych plantacjach, gdzie chłodniejsze noce i żyzne gleby pozwalają rozwinąć złożony aromat. W filiżance znajdziesz soczyste owoce, cytrusową świeżość i delikatną czekoladową słodycz. Świetnie smakuje w przelewie oraz jako lekkie espresso.",
  },
  {
    slug: "brazil-santos",
    name: "Brazil Santos",
    image: "/figma/brazil.png",
    prices: { 250: 35, 500: 68, 1000: 135 },
    region: "Santos, Brazylia",
    notes: "czekolada, orzech, karmel",
    description: "Pełna i słodka kawa o niskiej kwasowości, idealna na co dzień.",
    longDescription: "Brazil Santos to zbalansowana kawa o przyjemnej, czekoladowo-orzechowej słodyczy. Niska kwasowość i pełne body sprawiają, że doskonale nadaje się do espresso, kawiarki i ekspresu ciśnieniowego. To uniwersalny wybór na każdą porę dnia.",
  },

  {
    slug: "colombia-excelso",
    name: "Colombia Excelso",
    image: "/figma/colombia-excelso.svg",
    prices: { 250: 38, 500: 72, 1000: 138 },
    region: "Kolumbia",
    notes: "czekolada, karmel, czerwone jabłko",
    description: "Zbalansowana kawa o nutach czekolady, karmelu i czerwonego jabłka, z łagodną kwasowością i słodkim finiszem.",
    longDescription: "Colombia Excelso to zbalansowana kawa o przyjemnej słodyczy karmelu i czekolady, uzupełnionej nutą czerwonego jabłka. Ma łagodną kwasowość i pełne body. Sprawdzi się w espresso, kawiarce oraz metodach przelewowych.",
  },
];

export function findCoffee(slug: string) {
  return coffees.find((coffee) => coffee.slug === slug) ?? coffees[0];
}

export function priceForSize(coffee: Coffee, size: string) {
  const grams = Number(size.match(/\d+/)?.[0] || 250);
  return coffee.prices[grams as keyof Coffee["prices"]] ?? coffee.prices[250];
}
