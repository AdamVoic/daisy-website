/**
 * Centrinis verslo informacijos ir turinio failas.
 * Norėdami atnaujinti adresą, darbo laiką, paslaugas ar galerijos nuotraukas,
 * redaguokite tik šį failą.
 */

import heroBichonStudio from '../assets/images/hero_bichon_studio_1798270095290.jpg';
import aboutGroomerGentle from '../assets/images/about_groomer_gentle_1798270096568.jpg';
import servicePoodleTrim from '../assets/images/service_poodle_trim_1798270097346.jpg';
import serviceMalteseBath from '../assets/images/service_maltese_bath_1798270098184.jpg';
import serviceSpanielBrushing from '../assets/images/service_spaniel_brushing_1798270098064.jpg';
import serviceSchnauzerCare from '../assets/images/service_schnauzer_care_1798270098097.jpg';

export interface OpeningHour {
  days: string;
  shortDays: string;
  hours: string;
  isClosed?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  fullDescription: string;
  suitableCoats: string[];
  includes: string[];
  note: string;
}

export interface GalleryItem {
  id: string;
  kind: 'photo' | 'editorial';
  title: string;
  breedOrLabel: string;
  caption: string;
  image?: string;
  imageAlt?: string;
  aspectClass: string;
  isIllustrative?: boolean;
  editorialVariant?: 'cream' | 'forest';
  editorialQuote?: string;
  editorialSub?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  name: 'Daisy šunų kirpykla',
  shortName: 'Daisy',
  tagline: 'Šunų grožio studija Kaune',
  city: 'Kaunas',
  country: 'Lietuva',
  address: 'Gričiupio g. 3, Kaunas',
  fullAddress: 'Gričiupio g. 3, Kaunas, 51431',
  postalCode: '51431',
  streetAddress: 'Gričiupio g. 3',
  phoneDisplay: '+370 617 47722',
  phoneHref: 'tel:+37061747722',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Gri%C4%8Diupio+g.+3%2C+Kaunas+51431%2C+Lithuania',
  mapsReviewsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Daisy+%C5%A1un%C5%B3+kirpykla+Kaunas+Gri%C4%8Diupio+g.+3',
  openingHours: [
    { days: 'Pirmadienis–Penktadienis', shortDays: 'I–V', hours: '09:00–18:00' },
    { days: 'Šeštadienis', shortDays: 'VI', hours: '10:00–16:00' },
    { days: 'Sekmadienis', shortDays: 'VII', hours: 'Nedirbame', isClosed: true },
  ] as OpeningHour[],
  // Visi teikiamų paslaugų pavadinimai (be paslaugų kainų)
  allOfferedServices: [
    'Šunų kirpimas',
    'Šunų maudymas',
    'Higieninis kirpimas',
    'Nagų kirpimas',
    'Kailio priežiūra',
    'Šunų nukailinimas',
    'Kailio išpešimas',
  ],
} as const;

export const HERO_MEDIA = {
  image: heroBichonStudio,
  alt: 'Švariai apkirptas garbanotasis bišonas ramioje, šviesioje šunų kirpyklos studijoje – iliustracinė nuotrauka',
  caption: 'Iliustracinė nuotrauka',
};

export const ABOUT_MEDIA = {
  image: aboutGroomerGentle,
  alt: 'Kirpėja švelniai šukuoja ramų baltą Maltos bišoną šviesioje studijoje – iliustracinė nuotrauka',
  caption: 'Individualus dėmesys ir rami aplinka kiekvienam vizitui',
};

export const NAV_LINKS = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'Apie mus', href: '#apie-mus' },
  { label: 'Galerija', href: '#galerija' },
  { label: 'DUK', href: '#duk' },
  { label: 'Kontaktai', href: '#kontaktai' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'sunu-kirpimas',
    index: '01',
    title: 'Šunų kirpimas',
    shortDescription:
      'Profesionalus kirpimas, pritaikytas prie augintinio kailio tipo, veislės savybių ir jūsų pageidaujamo stiliaus.',
    categoryLabel: 'Pilna priežiūra',
    image: servicePoodleTrim,
    imageAlt: 'Tvarkingai apkirptas nykštukinis abrikosinis pudelis šviesioje studijoje – iliustracinė nuotrauka',
    fullDescription:
      'Kiekvieną šunų kirpimą pradedame nuo kailio būklės įvertinimo ir pokalbio su šeimininku. Kirpimo forma bei ilgis parenkami taip, kad augintinis ne tik gražiai atrodytų, bet ir jaustųsi patogiai kasdien.',
    suitableCoats: [
      'Garbanotas kailis (pudelis, bišonas, maltipoo)',
      'Ilgesnis šilkinis ar krintantis kailis (Jorkšyro terjeras, Maltos bišonas, ši cu)',
      'Mišrūnai, kurių kailis reikalauja reguliaraus formavimo',
    ],
    includes: [
      'Kailio ir odos būklės įvertinimas prieš procedūrą',
      'Kirpimo ilgio ir formos aptarimas su šeimininku',
      'Kruopštus kirpimas žirklėmis ir (arba) kirpimo mašinėle',
      'Kailio sutvarkymas aplink akis, letenas ir higienines zonas',
    ],
    note: 'Galutinė paslaugos trukmė ir kaina priklauso nuo šuns dydžio, kailio būklės bei pasirinktų papildomų procedūrų.',
  },
  {
    id: 'maudymas-ir-dziovinimas',
    index: '02',
    title: 'Maudymas ir džiovinimas',
    shortDescription:
      'Švelnus maudymas, kruopštus išskalavimas, atsargus džiovinimas ir kailio priežiūra naudojant tinkamas priemones.',
    categoryLabel: 'Švara ir gaiva',
    image: serviceMalteseBath,
    imageAlt: 'Išmaudytas mažas baltas šuo, ramiai susuptas į šiltą medvilninį rankšluostį – iliustracinė nuotrauka',
    fullDescription:
      'Švarus ir gerai paruoštas kailis – sveikos odos ir gražaus kirpimo pagrindas. Maudymo metu švelniai išplauname kailį, atsižvelgdami į jo tipą bei odos jautrumą, o vėliau rūpestingai išdžioviname ramioje aplinkoje.',
    suitableCoats: [
      'Visų tipų kailiui – trumpam, vidutiniam ir ilgam',
      'Tankaus pokailio šunims prieš iššukavimą ar nukailinimą',
      'Jautrią odą turintiems ar švelnios priežiūros reikalaujantiems augintiniams',
    ],
    includes: [
      'Švelnus maudymas pagal kailio poreikius',
      'Kruopštus priemonių išskalavimas',
      'Atsargus nusausinimas minkštu rankšluosčiu',
      'Tolygus džiovinimas ir kailio sušukavimas',
    ],
    note: 'Rekomenduojame iš anksto paminėti, jei augintinis turi alergijų ar odos jautrumą.',
  },
  {
    id: 'higieninis-kirpimas',
    index: '03',
    title: 'Higieninis kirpimas',
    shortDescription:
      'Švaros palaikymas jautriose zonose – tarp vizitų iki pilno kirpimo, kad augintinis jaustųsi gaiviai ir tvarkingai.',
    categoryLabel: 'Kasdienė higiena',
    image: heroBichonStudio,
    imageAlt: 'Tvarkingai prižiūrėtas garbanotasis bišonas su švaria snukučio ir letenų zona – iliustracinė nuotrauka',
    imagePosition: 'object-top',
    fullDescription:
      'Higieninis kirpimas padeda palaikyti švarą ir komfortą jautriausiose kūno vietose. Tai ypač patogi tarpinė procedūra ilgaplaukiams šunims arba jauniems šuniukams, kurie tik pratinasi prie kirpyklos aplinkos.',
    suitableCoats: [
      'Ilgesnio ir tankaus kailio šunims',
      'Šunims, kuriems greitai auga kailis aplink akis ir letenėles',
      'Šuniukams pirmajam susipažinimui su kirpykla',
    ],
    includes: [
      'Kailio sutvarkymas aplink akis ir snukutį',
      'Letenų pagalvėlių zonos apkirpimas',
      'Higieninių kūno zonų priežiūra',
      'Rami ir trumpesnė adaptacinė procedūra',
    ],
    note: 'Higieninį kirpimą galima rinktis kaip atskirą paslaugą arba derinti su maudymu ir nagų kirpimu.',
  },
  {
    id: 'nagu-kirpimas',
    index: '04',
    title: 'Nagų kirpimas',
    shortDescription:
      'Atsargus ir ramus nagų patrumpinimas, padedantis išsaugoti taisyklingą eiseną ir letenų komfortą.',
    categoryLabel: 'Letenų priežiūra',
    image: serviceSchnauzerCare,
    imageAlt: 'Tvarkingai prižiūrėtas nykštukinis šnauceris su tvarkingomis letenomis – iliustracinė nuotrauka',
    imagePosition: 'object-bottom',
    fullDescription:
      'Per ilgi nagai gali trukdyti šuniui patogiai vaikščioti ir keisti letenų apkrovą. Procedūrą atliekame lėtai, kantriai ir saugiai, stengdamiesi, kad augintinis jaustųsi kiek įmanoma ramiau.',
    suitableCoats: [
      'Visų veislių ir dydžių šunims',
      'Mažai ant kietų paviršių vaikštantiems šunims',
      'Šuniukams, kuriems svarbu anksti priprasti prie letenų lietimo',
    ],
    includes: [
      'Nagų ilgio patikra ant visų keturių letenų',
      'Atsargus nagų galiukų patrumpinimas',
      'Švelnus letenų apžiūrėjimas ir pagalvėlių įvertinimas',
    ],
    note: 'Reguliarus nagų kirpimas padeda augintiniui lengviau priprasti prie procedūros ir sumažina stresą.',
  },
  {
    id: 'kailio-issukavimas',
    index: '05',
    title: 'Kailio iššukavimas',
    shortDescription:
      'Išslinkusio kailio pašalinimas, sąvėlų atpainiojimas ir sveikos, tvarkingos kailio išvaizdos palaikymas.',
    categoryLabel: 'Kailio priežiūra',
    image: serviceSpanielBrushing,
    imageAlt: 'Auksinis kokerspanielis su šilkiniu iššukuotu kailiu šalia medinio šepečio – iliustracinė nuotrauka',
    fullDescription:
      'Kruopštus iššukavimas leidžia odai lengviau kvėpuoti, sumažina sąvėlų susidarymą ir padeda išlaikyti kailį minkštą bei blizgantį. Dirbame kantriai, parenkant kailio struktūrai tinkamus šepečius ir šukas.',
    suitableCoats: [
      'Šilkinio ir ilgo kailio veislėms (kokerspanielis, Maltos bišonas, Jorkšyro terjeras)',
      'Garbanotam ir pusiau ilgam kailiui, linkusiam veltis',
      'Šunims, kuriems reikia papildomos pagalbos palaikant tvarkingą kailį tarp kirpimų',
    ],
    includes: [
      'Kailio ir sąvėlų būklės įvertinimas',
      'Švelnus negyvų plaukų ir sąvėlų iššukavimas',
      'Kailio priežiūros patarimai namams',
    ],
    note: 'Esant gausioms ir stipriai sukritusioms sąvėloms, visada pirmiausia įvertiname augintinio komfortą ir aptariame geriausią sprendimą su šeimininku.',
  },
  {
    id: 'nukailinimas-ir-pesimas',
    index: '06',
    title: 'Nukailinimas ir pešimas',
    shortDescription:
      'Specializuota kailio priežiūra dvigubą pokailį ar šiurkštaus plauko struktūrą turintiems šunims.',
    categoryLabel: 'Speciali priežiūra',
    image: aboutGroomerGentle,
    imageAlt: 'Kirpėja kruopščiai prižiūri ir šukuoja šuns kailį šviesioje studijoje – iliustracinė nuotrauka',
    imagePosition: 'object-center',
    fullDescription:
      'Šunų nukailinimas padeda švelniai pašalinti susikaupusį negyvą pokailį šėrimosi metu, o kailio išpešimas taikomas šiurkščiaplaukėms veislėms, kurių kailio struktūrą svarbu išlaikyti natūraliai tvirtą ir tvarkingą.',
    suitableCoats: [
      'Šunims su gausiu dvigubu pokailiu (nukailinimui)',
      'Šiurkščiaplaukiams šunims (kailio išpešimui – trimingavimui)',
      'Augintiniams, kuriems šėrimosi laikotarpiu reikalinga intensyvesnė priežiūra',
    ],
    includes: [
      'Kailio tipo įvertinimas (nukailinimas arba išpešimas)',
      'Nuoseklus negyvo pokailio arba subrendusio šiurkštaus plauko šalinimas',
      'Rekomendacijos, kaip dažnai kartoti procedūrą',
    ],
    note: 'Prieš kailio išpešimą rekomenduojame kelias dienas šuns nemaudyti – apie tai plačiau aptarsime registracijos metu.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'individualus',
    title: 'Individualus dėmesys',
    description:
      'Kiekvienas šuo turi savitą charakterį ir kailio ypatybes, todėl tempą bei priežiūrą pritaikome konkrečiam augintiniui.',
    icon: 'heart',
  },
  {
    id: 'svelni',
    title: 'Švelni priežiūra',
    description:
      'Dirbame ramiai ir be skubėjimo, kad vizitas keltų kuo mažiau įtampos net jautresniems ar jauniems šuniukams.',
    icon: 'feather',
  },
  {
    id: 'kruopstus',
    title: 'Kruopštus darbas',
    description:
      'Skiriame laiko detalėms – nuo kruopštaus kailio iššukavimo iki tvarkingai sutvarkytų letenėlių ir higienos zonų.',
    icon: 'scissors',
  },
  {
    id: 'jauki',
    title: 'Jauki aplinka',
    description:
      'Švari, šviesi ir rami erdvė Kaune, kurioje augintiniui lengviau atsipalaiduoti, o šeimininkams – jaustis užtikrintai.',
    icon: 'home',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Registracija',
    description:
      'Paskambinkite arba užpildykite užklausą – kartu suderinsime jums patogiausią vizito laiką ir reikiamas paslaugas.',
  },
  {
    number: '02',
    title: 'Kailio įvertinimas',
    description:
      'Atvykus apžiūrime kailio ir odos būklę, aptariame pageidaujamą ilgį bei atsižvelgiame į augintinio savijautą.',
  },
  {
    number: '03',
    title: 'Priežiūros procedūra',
    description:
      'Ramybės ir kantrybės kupinoje aplinkoje atliekame suderintas procedūras – maudymą, šukavimą, higieną ar kirpimą.',
  },
  {
    number: '04',
    title: 'Gražus rezultatas',
    description:
      'Grąžiname švarų, tvarkingą ir patenkintą augintinį bei pasidalijame paprastais patarimais kasdienei kailio priežiūrai.',
  },
] as const;

/**
 * Galerijos nuotraukos.
 * Norėdami pakeisti iliustracines nuotraukas tikrais salono darbais,
 * tiesiog įkelkite savo failus į src/assets/images/ ir pakeiskite `image` lauką.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    kind: 'photo',
    title: 'Šviesus garbanoto kailio formavimas',
    breedOrLabel: 'Garbanotasis bišonas',
    caption: 'Švelniai suapvalinta forma ir kruopščiai iššukuotas garbanotas kailis.',
    image: heroBichonStudio,
    imageAlt: 'Garbanotasis bišonas šviesioje studijoje – iliustracinė nuotrauka',
    aspectClass: 'aspect-[3/4]',
    isIllustrative: true,
  },
  {
    id: 'gal-2',
    kind: 'photo',
    title: 'Klasikinis pudelio kirpimas',
    breedOrLabel: 'Nykštukinis pudelis',
    caption: 'Tolygus aksominis siluetas ir tvarkingai suformuotos letenos.',
    image: servicePoodleTrim,
    imageAlt: 'Nykštukinis abrikosinis pudelis po kirpimo – iliustracinė nuotrauka',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-3',
    kind: 'photo',
    title: 'Rami maudynių ir džiovinimo akimirka',
    breedOrLabel: 'Maltos bišonas / Bišonas',
    caption: 'Švelnus nusausinimas minkštu rankšluosčiu po ramaus maudymo.',
    image: serviceMalteseBath,
    imageAlt: 'Išmaudytas baltas šuo šiltame rankšluostyje – iliustracinė nuotrauka',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-4',
    kind: 'editorial',
    title: 'Studijos atmosfera',
    breedOrLabel: 'Daisy estetika',
    caption: 'Kiekviena galerijos nuotrauka paruošta lengvam pakeitimui tikrais salono darbų kadrais.',
    aspectClass: 'aspect-[4/3]',
    editorialVariant: 'cream',
    editorialQuote: 'Kiekvienas kailis turi savo ritmą ir priežiūros poreikį.',
    editorialSub: 'Rami studija · Gričiupio g. 3, Kaunas',
  },
  {
    id: 'gal-5',
    kind: 'photo',
    title: 'Šilkinio kailio iššukavimas',
    breedOrLabel: 'Kokerspanielis',
    caption: 'Reguliari priežiūra padeda išsaugoti žvilgantį ir nesusivėlusį kailį.',
    image: serviceSpanielBrushing,
    imageAlt: 'Auksinis kokerspanielis su iššukuotu kailiu – iliustracinė nuotrauka',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-6',
    kind: 'photo',
    title: 'Šiurkštaus kailio ir higienos priežiūra',
    breedOrLabel: 'Nykštukinis šnauceris',
    caption: 'Tvarkingai suformuoti antakiai, barzda ir letenų zonos.',
    image: serviceSchnauzerCare,
    imageAlt: 'Tvarkingas nykštukinis šnauceris ant lininės pagalvės – iliustracinė nuotrauka',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-7',
    kind: 'photo',
    title: 'Kantri individuali priežiūra',
    breedOrLabel: 'Maltos bišonas',
    caption: 'Švelnus šukavimas be skubėjimo, atsižvelgiant į augintinio savijautą.',
    image: aboutGroomerGentle,
    imageAlt: 'Kirpėja švelniai šukuoja Maltos bišoną – iliustracinė nuotrauka',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gal-8',
    kind: 'editorial',
    title: 'Priežiūra įvairių veislių šunims',
    breedOrLabel: 'Nuo mažų iki didelių',
    caption: 'Pudeliai, bišonai, Jorkšyro terjerai, ši cu, šnauceriai, spanieliai ir mišrūnai.',
    aspectClass: 'aspect-[4/3]',
    editorialVariant: 'forest',
    editorialQuote: 'Pudeliai, bišonai, terjerai, šnauceriai, spanieliai ir mišrūnai.',
    editorialSub: 'Kiekvienas augintinis laukiamas su šypsena',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Kaip užregistruoti šunį kirpimui?',
    answer:
      'Patogiausia paskambinti telefonu +370 617 47722 arba užpildyti žemiau esančią registracijos užklausos formą. Užpildžius formą sugeneruosime aiškią žinutę, kurią galėsite nusikopijuoti ir perduoti mums telefonu – tikslų vizito laiką visada patvirtiname gyvai.',
  },
  {
    id: 'faq-2',
    question: 'Kiek laiko trunka šuns kirpimas?',
    answer:
      'Vizito trukmė priklauso nuo šuns dydžio, veislės, kailio tipo, jo būklės bei pasirinktų paslaugų. Trumpesnės procedūros, pavyzdžiui, nagų ar higieninis kirpimas, užtrunka mažiau, o pilnas maudymas, džiovinimas ir kirpimas ar nukailinimas reikalauja daugiau ramaus laiko. Orientacinę trukmę visada aptariame registruojantis.',
  },
  {
    id: 'faq-3',
    question: 'Kaip nustatoma paslaugos kaina?',
    answer:
      'Kaina nėra vienoda visiems augintiniams – ji priklauso nuo šuns dydžio, kailio būklės (ar yra sąvėlų), procedūros sudėtingumo ir pasirinkto paslaugų derinio. Preliminariai orientuotis padėsime paskambinus ir trumpai papasakojus apie savo šunį.',
  },
  {
    id: 'faq-4',
    question: 'Kaip dažnai reikia kirpti šunį?',
    answer:
      'Tai priklauso nuo kailio tipo ir jūsų norimo ilgio. Garbanoto ir ilgo kailio šunims dažnai prireikia reguliarios priežiūros kas kelias savaites ar mėnesius, kad kailis nesiveltų ir išliktų patogus. Tarp pilnų kirpimų naudingas higieninis kirpimas ar kruopštus iššukavimas.',
  },
  {
    id: 'faq-5',
    question: 'Ar galima atvykti su šuniuku pirmam kirpimui?',
    answer:
      'Taip, pirmajam vizitui skiriame ypač daug kantrybės. Siūlome pradėti nuo švelnios pažinties – higieninio kirpimo, letenų ir nagų sutvarkymo bei lengvo šukavimo, kad šuniukas prie garsų, stalo ir prisilietimų priprastų ramiai ir pozityviai.',
  },
  {
    id: 'faq-6',
    question: 'Kaip paruošti šunį vizitui?',
    answer:
      'Prieš atvykdami pasivaikščiokite su augintiniu, kad jis ramiai atliktų savo reikalus. Jei planuojamas kailio išpešimas, geriau šuns kelias dienas prieš vizitą nemaudyti. Taip pat prašome iš anksto informuoti apie odos jautrumą, alergijas, sveikatos ypatumus ar baimes.',
  },
];

export const DOG_SIZES = ['Mažas', 'Vidutinis', 'Didelis'] as const;
export type DogSize = (typeof DOG_SIZES)[number];
