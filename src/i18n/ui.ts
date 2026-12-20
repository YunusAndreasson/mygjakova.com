/**
 * UI string dictionaries.
 *
 * `en` is the source of truth: every key here must exist in `en`, and other
 * locales may omit keys (they fall back to `en` via useTranslations). Arabic
 * ('ar') is deferred but the system is RTL-ready — when added, register it in
 * `languages`, add an `ar` dictionary, and it will automatically render RTL
 * (see rtlLocales + getDirection in ./utils).
 */

export const defaultLang = 'en' as const;

/** Locale → endonym (its own name), shown in the language switcher. */
export const languages = {
  en: 'English',
  sq: 'Shqip',
  de: 'Deutsch',
  tr: 'Türkçe',
  sv: 'Svenska',
  // ar: 'العربية',  // deferred — RTL-ready
} as const;

/** Locales that read right-to-left. */
export const rtlLocales = new Set<string>(['ar', 'he', 'fa', 'ur']);

/**
 * Open Graph locale (`language_TERRITORY`) per UI locale, for `og:locale`.
 * `en_GB` matches the site's British spelling ("centre"); Albanian uses `sq_AL`
 * — the nearest territory recognised by social scrapers (Kosovo's `sq_XK` is
 * not in their supported lists, so it would be ignored).
 */
export const ogLocales = {
  en: 'en_GB',
  sq: 'sq_AL',
  de: 'de_DE',
  tr: 'tr_TR',
  sv: 'sv_SE',
  // ar: 'ar_AR',  // deferred — RTL-ready
} as const satisfies Record<keyof typeof languages, string>;

export const ui = {
  en: {
    'site.name': 'Gjakova',
    'site.tagline': 'A cultural guide to the old city',
    'site.description':
      'A guide to Gjakova’s old town in western Kosovo — the Grand Bazaar, the Hadum Mosque, stone kullas, the Clock Tower and five centuries of history.',
    'home.metaTitle': 'Gjakova, Kosovo — Old Town Guide: Bazaar, Mosques & Kullas',

    'nav.home': 'Home',
    'nav.places': 'Places',
    'nav.timeline': 'Timeline',
    'nav.about': 'About',
    'nav.visit': 'Visit',

    'a11y.skip': 'Skip to content',
    'a11y.menu': 'Menu',
    'a11y.close': 'Close',
    'a11y.primaryNav': 'Primary',
    'a11y.footerNav': 'Footer',
    'a11y.followNav': 'Follow the maker',
    'lang.label': 'Language',

    'footer.rights': 'All rights reserved.',
    'footer.tagline': 'Keeping the old city’s stories close.',
    'footer.credit': 'An unofficial guide by Yunus Andreasson',

    'home.hero.eyebrow': 'Kosovo · the Dukagjin plain',
    'category.bazaar': 'Bazaar',
    'category.mosque': 'Mosque',
    'category.house': 'House',
    'category.bridge': 'Bridge',
    'category.museum': 'Museum',
    'category.monument': 'Monument',
    'category.tekke': 'Tekke',
    'category.square': 'Square',
    'category.nature': 'Nature',
    'art.credit': 'AI illustration based on a photograph by',
    'art.river':
      'A footbridge spans the river below the Clock Tower and the tiled roofs of Gjakova.',
    'home.visit.cta': 'Plan your visit',
    'search.label': 'Search places',
    'search.empty': 'No places found',
    'home.hero.lede':
      'Follow the cobbled lanes of the Grand Bazaar to timber workshops, stone towers and the courtyards of old Gjakova.',
    'home.hero.cta.places': 'Explore places',
    'home.hero.cta.timeline': 'Explore history',

    'home.places.eyebrow': 'Where to begin',
    'home.places.title': 'Featured places',

    'places.title': 'Places',
    'places.lede': 'Curated guides to the streets, mosques, houses and monuments of old Gjakova.',
    'places.viewGuide': 'Read the guide',
    'places.backToPlaces': 'All places',
    'places.related': 'Related places',
    'sources.title': 'Sources',

    'map.ariaLabel': 'Interactive map',
    'map.viewOsm': 'View on OpenStreetMap',
    'toc.title': 'On this page',
    'gallery.title': 'Gallery',
    'gallery.view': 'View image',
    'gallery.prev': 'Previous image',
    'gallery.next': 'Next image',
    'gallery.close': 'Close',
    'gallery.credits': 'Image credits',
    'actions.share': 'Share',
    'actions.directions': 'Directions',
    'actions.directionsGoogle': 'Google Maps',
    'actions.directionsApple': 'Apple Maps',

    'timeline.title': 'A timeline of Gjakova',
    'timeline.lede': 'Centuries of trade, faith, fire and revival, told as a single thread.',

    'about.title': 'About this guide',
    'about.description':
      'Who made this guide to Gjakova and why — the sources behind it, and the bazaar, mosques and stone kullas that hold the old city’s memory.',

    'visit.title': 'Visiting Gjakova',
    'visit.description':
      'Gjakova is in western Kosovo, ~1.5 h by bus from Prishtina and 2 h 40 from Tirana airport. How to get there, where to stay in the old town, when to go.',
    'visit.metaTitle': 'Visiting Gjakova, Kosovo — Getting There, Stays & Weather',

    'locator.title': 'Where Gjakova sits in Kosovo',
    'locator.alt':
      'Map of Kosovo with Gjakova marked in the west and the capital Prishtina to the north-east.',
    'locator.capital': 'Prishtina',

    'notFound.title': 'This path leads nowhere',
    'notFound.lede': 'The page you were looking for has wandered off the map.',
    'notFound.cta': 'Return home',
  },

  sq: {
    'site.name': 'Gjakova',
    'site.tagline': 'Një udhërrëfyes kulturor për qytetin e vjetër',
    'site.description':
      'Udhërrëfyes për Gjakovën e vjetër në Kosovë — Çarshia e Madhe, Xhamia e Hadumit, kullat e gurta, Kulla e Sahatit dhe pesë shekuj histori.',
    'home.metaTitle': 'Gjakova (Gjakovë): Çarshia e Vjetër, xhamitë dhe historia',

    'nav.home': 'Ballina',
    'nav.places': 'Vendet',
    'nav.timeline': 'Kronologjia',
    'nav.about': 'Rreth nesh',
    'nav.visit': 'Vizito',

    'a11y.skip': 'Kalo te përmbajtja',
    'a11y.menu': 'Menyja',
    'a11y.close': 'Mbyll',
    'a11y.primaryNav': 'Kryesore',
    'a11y.footerNav': 'Fundi i faqes',
    'a11y.followNav': 'Ndiq krijuesin',
    'lang.label': 'Gjuha',

    'footer.rights': 'Të gjitha të drejtat e rezervuara.',
    'footer.tagline': 'I mbajmë afër tregimet e qytetit të vjetër.',
    'footer.credit': 'Një udhërrëfyes joizyrtar nga Yunus Andreasson',

    'home.hero.eyebrow': 'Kosovë · rrafshi i Dukagjinit',
    'category.bazaar': 'Çarshi',
    'category.mosque': 'Xhami',
    'category.house': 'Shtëpi',
    'category.bridge': 'Urë',
    'category.museum': 'Muze',
    'category.monument': 'Monument',
    'category.tekke': 'Teqe',
    'category.square': 'Shesh',
    'category.nature': 'Natyrë',
    'art.credit': 'Ilustrim me IA, bazuar në një fotografi nga',
    'art.river':
      'Një urë këmbësorësh mbi lumë, me Kullën e Sahatit dhe çatitë me tjegulla të Gjakovës në sfond.',
    'home.visit.cta': 'Planifiko vizitën',
    'search.label': 'Kërko vende',
    'search.empty': 'Nuk u gjet asnjë vend',
    'home.hero.lede':
      'Ec rrugëve me kalldrëm të Çarshisë së Madhe dhe zbulo traditën shekullore të mjeshtërve në qytetin e vjetër të Kosovës perëndimore.',
    'home.hero.cta.places': 'Eksploro vendet',
    'home.hero.cta.timeline': 'Ndiq kronologjinë',

    'home.places.eyebrow': 'Ku të fillosh',
    'home.places.title': 'Vendet që duhen njohur',

    'places.title': 'Vendet',
    'places.lede':
      'Udhërrëfyes të përzgjedhur për rrugët, xhamitë, shtëpitë dhe monumentet e Gjakovës së vjetër.',
    'places.viewGuide': 'Lexo udhërrëfyesin',
    'places.backToPlaces': 'Të gjitha vendet',
    'places.related': 'Vende të lidhura',
    'sources.title': 'Burime',

    'map.ariaLabel': 'Hartë interaktive',
    'map.viewOsm': 'Shiko në OpenStreetMap',
    'toc.title': 'Në këtë faqe',
    'gallery.title': 'Galeria',
    'gallery.view': 'Shiko fotografinë',
    'gallery.prev': 'Fotografia e mëparshme',
    'gallery.next': 'Fotografia tjetër',
    'gallery.close': 'Mbyll',
    'gallery.credits': 'Kreditë e imazheve',
    'actions.share': 'Ndaj',
    'actions.directions': 'Drejtimet',
    'actions.directionsGoogle': 'Google Maps',
    'actions.directionsApple': 'Apple Maps',

    'timeline.title': 'Një kronologji e Gjakovës',
    'timeline.lede': 'Shekuj tregtie, besimi, zjarri e rilindjeje, të rrëfyer si një fije e vetme.',

    'about.title': 'Rreth këtij udhërrëfyesi',
    'about.description':
      'Kush e bëri këtë udhërrëfyes për Gjakovën dhe pse — burimet që e mbështesin, dhe çarshia, xhamitë e kullat e gurta që ruajnë kujtesën e qytetit të vjetër.',

    'visit.title': 'Vizita në Gjakovë',
    'visit.description':
      'Gjakova shtrihet në perëndim të Kosovës, rreth një orë e gjysmë me autobus nga Prishtina. Si të vini, ku të rrini në qytetin e vjetër dhe kur.',
    'visit.metaTitle': 'Vizita në Gjakovë: si të vini, ku të rrini dhe moti',

    'locator.title': 'Ku ndodhet Gjakova në Kosovë',
    'locator.alt':
      'Hartë e Kosovës me Gjakovën të shënuar në perëndim dhe kryeqytetin Prishtina në verilindje.',
    'locator.capital': 'Prishtina',

    'notFound.title': 'Kjo shteg s’të çon askund',
    'notFound.lede': 'Faqja që kërkonit ka humbur nga harta.',
    'notFound.cta': 'Kthehu në ballinë',
  },

  de: {
    'site.name': 'Gjakova',
    'site.tagline': 'Ein Kulturführer durch die Altstadt',
    'site.description':
      'Gjakova im Westen des Kosovo — der Große Basar, die Hadum-Moschee, steinerne Kullas, der Uhrturm und fünf Jahrhunderte Geschichte der Altstadt.',
    'home.metaTitle': 'Gjakova (Kosovo): Altstadt, Basar & Sehenswürdigkeiten',

    'nav.home': 'Start',
    'nav.places': 'Orte',
    'nav.timeline': 'Zeitleiste',
    'nav.about': 'Über',
    'nav.visit': 'Besuch',

    'a11y.skip': 'Zum Inhalt springen',
    'a11y.menu': 'Menü',
    'a11y.close': 'Schließen',
    'a11y.primaryNav': 'Hauptnavigation',
    'a11y.footerNav': 'Fußzeile',
    'a11y.followNav': 'Dem Macher folgen',
    'lang.label': 'Sprache',

    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.tagline': 'Die Geschichten der Altstadt bewahren.',
    'footer.credit': 'Ein inoffizieller Führer von Yunus Andreasson',

    'home.hero.eyebrow': 'Kosovo · die Dukagjin-Ebene',
    'category.bazaar': 'Basar',
    'category.mosque': 'Moschee',
    'category.house': 'Haus',
    'category.bridge': 'Brücke',
    'category.museum': 'Museum',
    'category.monument': 'Denkmal',
    'category.tekke': 'Tekke',
    'category.square': 'Platz',
    'category.nature': 'Natur',
    'art.credit': 'KI-Illustration nach einem Foto von',
    'art.river':
      'Ein Fußgängersteg überspannt den Fluss unterhalb des Uhrturms und der Ziegeldächer von Gjakova.',
    'home.visit.cta': 'Besuch planen',
    'search.label': 'Orte suchen',
    'search.empty': 'Keine Orte gefunden',
    'home.hero.lede':
      'Schlendern Sie über das Kopfsteinpflaster des Großen Basars und entdecken Sie jahrhundertealte Handwerkskunst in der Altstadt im Westen des Kosovo.',
    'home.hero.cta.places': 'Orte entdecken',
    'home.hero.cta.timeline': 'Der Zeitleiste folgen',

    'home.places.eyebrow': 'Wo beginnen',
    'home.places.title': 'Orte, die man kennen sollte',

    'places.title': 'Orte',
    'places.lede':
      'Sorgfältig zusammengestellte Führer zu den Straßen, Moscheen, Häusern und Denkmälern des alten Gjakova.',
    'places.viewGuide': 'Den Führer lesen',
    'places.backToPlaces': 'Alle Orte',
    'places.related': 'Verwandte Orte',
    'sources.title': 'Quellen',

    'map.ariaLabel': 'Interaktive Karte',
    'map.viewOsm': 'Auf OpenStreetMap ansehen',
    'toc.title': 'Auf dieser Seite',
    'gallery.title': 'Galerie',
    'gallery.view': 'Bild ansehen',
    'gallery.prev': 'Vorheriges Bild',
    'gallery.next': 'Nächstes Bild',
    'gallery.close': 'Schließen',
    'gallery.credits': 'Bildnachweise',
    'actions.share': 'Teilen',
    'actions.directions': 'Wegbeschreibung',
    'actions.directionsGoogle': 'Google Maps',
    'actions.directionsApple': 'Apple Maps',

    'timeline.title': 'Eine Zeitleiste von Gjakova',
    'timeline.lede':
      'Jahrhunderte des Handels, des Glaubens, des Feuers und der Wiederkehr, erzählt als ein einziger Faden.',

    'about.title': 'Über diesen Führer',
    'about.description':
      'Wer diesen Führer durch Gjakova gemacht hat und warum — die Quellen dahinter sowie der Basar, die Moscheen und die steinernen Kullas, die das Gedächtnis der Altstadt bewahren.',

    'visit.title': 'Gjakova besuchen',
    'visit.description':
      'Gjakova liegt im Westen des Kosovo, ~1,5 Std. mit dem Bus ab Prishtina, 2 Std. 40 ab Flughafen Tirana. Anreise, Unterkunft in der Altstadt, Reisezeit.',
    'visit.metaTitle': 'Wo liegt Gjakova? Anreise, Unterkunft & Wetter im Kosovo',

    'locator.title': 'Wo Gjakova im Kosovo liegt',
    'locator.alt':
      'Karte des Kosovo mit Gjakova im Westen und der Hauptstadt Prishtina im Nordosten markiert.',
    'locator.capital': 'Prishtina',

    'notFound.title': 'Dieser Weg führt nirgendwohin',
    'notFound.lede': 'Die gesuchte Seite hat sich von der Karte verirrt.',
    'notFound.cta': 'Zurück zur Startseite',
  },

  tr: {
    'site.name': 'Gjakova',
    'site.tagline': 'Eski şehre kültürel bir rehber',
    'site.description':
      'Batı Kosova’daki Gjakova’nın (Yakova) eski şehri — Büyük Çarşı, Hadım Camii, taş kullalar, Saat Kulesi ve beş yüzyıllık tarih.',
    'home.metaTitle': 'Gjakova (Yakova), Kosova — Eski Çarşı, camiler ve tarih',

    'nav.home': 'Ana Sayfa',
    'nav.places': 'Yerler',
    'nav.timeline': 'Zaman Çizelgesi',
    'nav.about': 'Hakkında',
    'nav.visit': 'Ziyaret',

    'a11y.skip': 'İçeriğe geç',
    'a11y.menu': 'Menü',
    'a11y.close': 'Kapat',
    'a11y.primaryNav': 'Ana gezinme',
    'a11y.footerNav': 'Alt bilgi',
    'a11y.followNav': 'Yapımcıyı takip et',
    'lang.label': 'Dil',

    'footer.rights': 'Tüm hakları saklıdır.',
    'footer.tagline': 'Eski şehrin hikâyelerini yaşatmak.',
    'footer.credit': 'Yunus Andreasson tarafından gayriresmî bir rehber',

    'home.hero.eyebrow': 'Kosova · Dukagjin Ovası',
    'category.bazaar': 'Çarşı',
    'category.mosque': 'Cami',
    'category.house': 'Ev',
    'category.bridge': 'Köprü',
    'category.museum': 'Müze',
    'category.monument': 'Anıt',
    'category.tekke': 'Tekke',
    'category.square': 'Meydan',
    'category.nature': 'Doğa',
    'art.credit': 'Yapay zekâ ile üretilen illüstrasyonun kaynak fotoğrafı',
    'art.river':
      'Saat Kulesi ve Gjakova’nın kiremit çatılarının altında nehri geçen bir yaya köprüsü.',
    'home.visit.cta': 'Ziyaretinizi planlayın',
    'search.label': 'Yer ara',
    'search.empty': 'Yer bulunamadı',
    'home.hero.lede':
      'Büyük Çarşı’nın arnavut kaldırımlı sokaklarında yürüyün ve Kosova’nın batısındaki eski şehirde yüzyıllık zanaat geleneklerini keşfedin.',
    'home.hero.cta.places': 'Yerleri keşfedin',
    'home.hero.cta.timeline': 'Zaman çizelgesini izleyin',

    'home.places.eyebrow': 'Nereden başlamalı',
    'home.places.title': 'Bilinmesi gereken yerler',

    'places.title': 'Yerler',
    'places.lede':
      'Eski Gjakova’nın sokaklarına, camilerine, evlerine ve anıtlarına özenle hazırlanmış rehberler.',
    'places.viewGuide': 'Rehberi okuyun',
    'places.backToPlaces': 'Tüm yerler',
    'places.related': 'İlgili yerler',
    'sources.title': 'Kaynaklar',

    'map.ariaLabel': 'Etkileşimli harita',
    'map.viewOsm': 'OpenStreetMap’te görüntüle',
    'toc.title': 'Bu sayfada',
    'gallery.title': 'Galeri',
    'gallery.view': 'Resmi görüntüle',
    'gallery.prev': 'Önceki resim',
    'gallery.next': 'Sonraki resim',
    'gallery.close': 'Kapat',
    'gallery.credits': 'Görsel künyeleri',
    'actions.share': 'Paylaş',
    'actions.directions': 'Yol tarifi',
    'actions.directionsGoogle': 'Google Maps',
    'actions.directionsApple': 'Apple Maps',

    'timeline.title': 'Gjakova’nın zaman çizelgesi',
    'timeline.lede':
      'Yüzyıllar süren ticaret, inanç, yangın ve yeniden doğuş; tek bir iplik gibi anlatıldı.',

    'about.title': 'Bu rehber hakkında',
    'about.description':
      'Bu rehberi kimin neden hazırladığı, ardındaki kaynaklar ve eski şehrin hafızasını taşıyan çarşı, camiler ve taş kullalar.',

    'visit.title': 'Gjakova’yı ziyaret',
    'visit.description':
      'Gjakova batı Kosova’da: Priştine’den otobüsle ~1,5 sa, Tiran Havalimanı’ndan 2 sa 40. Ulaşım, eski şehirde konaklama ve en iyi ziyaret zamanı.',
    'visit.metaTitle': 'Gjakova nerede? Kosova’da ulaşım, konaklama ve hava',

    'locator.title': 'Gjakova Kosova’nın neresinde',
    'locator.alt': 'Kosova haritası: Gjakova batıda, başkent Priştine kuzeydoğuda işaretli.',
    'locator.capital': 'Priştine',

    'notFound.title': 'Bu yol hiçbir yere çıkmıyor',
    'notFound.lede': 'Aradığınız sayfa haritadan kaybolmuş.',
    'notFound.cta': 'Ana sayfaya dön',
  },

  sv: {
    'site.name': 'Gjakova',
    'site.tagline': 'En kulturguide till den gamla staden',
    'site.description':
      'En guide till gamla Gjakova i västra Kosovo — Stora basaren, Hadum-moskén, stenkullorna, Klocktornet och fem sekler av historia.',
    'home.metaTitle': 'Gjakova, Kosovo — gamla basaren, moskéerna och historien',

    'nav.home': 'Hem',
    'nav.places': 'Platser',
    'nav.timeline': 'Tidslinje',
    'nav.about': 'Om guiden',
    'nav.visit': 'Besök',

    'a11y.skip': 'Hoppa till innehållet',
    'a11y.menu': 'Meny',
    'a11y.close': 'Stäng',
    'a11y.primaryNav': 'Huvudmeny',
    'a11y.footerNav': 'Sidfot',
    'a11y.followNav': 'Följ skaparen',
    'lang.label': 'Språk',

    'footer.rights': 'Alla rättigheter förbehållna.',
    'footer.tagline': 'Vi håller den gamla stadens berättelser nära.',
    'footer.credit': 'En inofficiell guide av Jonas Andreasson',

    'home.hero.eyebrow': 'Kosovo · Dukagjin-slätten',
    'category.bazaar': 'Basar',
    'category.mosque': 'Moské',
    'category.house': 'Hus',
    'category.bridge': 'Bro',
    'category.museum': 'Museum',
    'category.monument': 'Monument',
    'category.tekke': 'Tekke',
    'category.square': 'Torg',
    'category.nature': 'Natur',
    'art.credit': 'AI-illustration efter ett fotografi av',
    'art.river': 'En gångbro över floden nedanför klocktornet och Gjakovas tegeltak.',
    'home.visit.cta': 'Planera ditt besök',
    'search.label': 'Sök platser',
    'search.empty': 'Inga platser hittades',
    'home.hero.lede':
      'Vandra längs Stora basarens kullerstensgator och upptäck århundraden av hantverk i gamla stan i västra Kosovo.',
    'home.hero.cta.places': 'Utforska platserna',
    'home.hero.cta.timeline': 'Följ tidslinjen',

    'home.places.eyebrow': 'Var du börjar',
    'home.places.title': 'Platser att känna till',

    'places.title': 'Platser',
    'places.lede':
      'Omsorgsfulla guider till gatorna, moskéerna, husen och monumenten i gamla Gjakova.',
    'places.viewGuide': 'Läs guiden',
    'places.backToPlaces': 'Alla platser',
    'places.related': 'Närliggande platser',
    'sources.title': 'Källor',

    'map.ariaLabel': 'Interaktiv karta',
    'map.viewOsm': 'Visa på OpenStreetMap',
    'toc.title': 'På den här sidan',
    'gallery.title': 'Bildgalleri',
    'gallery.view': 'Visa bilden',
    'gallery.prev': 'Föregående bild',
    'gallery.next': 'Nästa bild',
    'gallery.close': 'Stäng',
    'gallery.credits': 'Bildkällor',
    'actions.share': 'Dela',
    'actions.directions': 'Vägbeskrivning',
    'actions.directionsGoogle': 'Google Maps',
    'actions.directionsApple': 'Apple Maps',

    'timeline.title': 'En tidslinje över Gjakova',
    'timeline.lede': 'Sekler av handel, tro, eld och återuppbyggnad, berättade som en enda tråd.',

    'about.title': 'Om den här guiden',
    'about.description':
      'Vem som gjort den här guiden till Gjakova och varför — källorna bakom den, och basaren, moskéerna och stenkullorna som bär den gamla stadens minne.',

    'visit.title': 'Att besöka Gjakova',
    'visit.description':
      'Gjakova ligger i västra Kosovo, ~1,5 tim med buss från Pristina och 2 tim 40 från Tiranas flygplats. Resväg, boende i gamla staden och bästa restid.',
    'visit.metaTitle': 'Resa till Gjakova i Kosovo — resväg, boende och väder',

    'locator.title': 'Var Gjakova ligger i Kosovo',
    'locator.alt':
      'Karta över Kosovo med Gjakova utmärkt i väster och huvudstaden Pristina i nordost.',
    'locator.capital': 'Pristina',

    'notFound.title': 'Den här vägen leder ingenstans',
    'notFound.lede': 'Sidan du letade efter har vandrat bort från kartan.',
    'notFound.cta': 'Tillbaka till start',
  },
} as const;

/** All translatable keys, derived from the source (`en`) dictionary. */
export type UIKey = keyof (typeof ui)[typeof defaultLang];
