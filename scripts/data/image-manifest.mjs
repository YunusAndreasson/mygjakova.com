/**
 * Sourced imagery for the guide — every entry is a freely-licensed work from
 * Wikimedia Commons (public-domain or Creative Commons), with verified
 * attribution captured here so credit is never guessed. The words under each image,
 * in all five languages, live in the pages (front matter), not here.
 *
 * To add an image: find it with `python3 scripts/data/commons.py search "<q>"`,
 * read its licence with `… info "File:<name>"`, add a record below, run
 * `node scripts/data/fetch-images.mjs`, then follow docs/IMAGES.md.
 */

const L = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Public domain': '',
};

/** id → { commons file, local dest (under src/assets/photos), attribution } */
function img(id, file, author, license) {
  return {
    id,
    file,
    dest: `src/assets/photos/${id}.jpg`,
    author,
    license,
    licenseUrl: L[license] ?? '',
    source: 'Wikimedia Commons',
    page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(file.replace(/ /g, '_'))}`,
  };
}

/**
 * id → a record for the site's OWN photography: a local file already placed under
 * src/assets/photos (not fetched from Commons), credited to the photographer.
 * `local: true` tells fetch-images to skip it and gen-credits to leave it out of
 * the Wikimedia ledger; the in-site byline still renders from these fields.
 */
function own(id) {
  return {
    id,
    file: null,
    local: true,
    dest: `src/assets/photos/${id}.jpg`,
    author: 'Yunus Andreasson',
    license: '',
    licenseUrl: '',
    source: '@andreasson.photo',
    page: 'https://www.instagram.com/andreasson.photo/',
  };
}

export const images = {
  hadumExt: img('hadumExt', 'File:Gjakova Hadum Aga Mosque (WPWTR17).jpg', 'Albinfo', 'CC BY 4.0'),
  hadumInt: img(
    'hadumInt',
    'File:Inside Hadum mosque, Gjakova.JPG',
    'Aljabakphoto',
    'CC BY-SA 4.0',
  ),
  hadumWar: img(
    'hadumWar',
    'File:Gjakovë - Xhamia e Hadumit pas lyftës 1999.jpg',
    'Shkëlzen Rexha',
    'CC BY-SA 3.0',
  ),
  // Documentary photograph of the Old Bazaar in ruins, 1999 (watermarked "Shkëlzen Rexha '99").
  bazaarWar99: img('bazaarWar99', 'File:Gjakova 1999.jpg', 'Shkëlzen Rexha', 'CC BY-SA 3.0'),
  hadumSchool: img(
    'hadumSchool',
    'File:Xhamia e Hadumit – minaret and school (OSCAL19 trip).jpg',
    'albinfo',
    'CC0',
  ),
  bazaarPano: img(
    'bazaarPano',
    'File:Gjakova - Çarshia e Madhe - Big Baazar Panorama.JPG',
    'Shkëlzen Rexha (Valed Promotion)',
    'CC BY-SA 3.0',
  ),
  bazaarStreet: img(
    'bazaarStreet',
    'File:Street in the Old Bazaar of Gjakova, 2025.jpg',
    'Bdx',
    'CC0',
  ),
  bazaarCobbles: img(
    'bazaarCobbles',
    'File:Kalldrëmi i Qarshisë.jpg',
    'OrgenKelmendi',
    'CC BY-SA 4.0',
  ),
  bazaarCarpenter: img('bazaarCarpenter', 'File:Gjakovar carpenter.JPG', 'Edakaja', 'CC BY-SA 3.0'),
  clock1: img('clock1', 'File:Clock Tower of Gjakova.jpg', 'Irvi Hyka', 'CC BY-SA 3.0'),
  clock2: img('clock2', 'File:Clock tower, Gjakova.JPG', 'Aljabakphoto', 'CC BY-SA 4.0'),
  bridge1: img(
    'bridge1',
    'File:Ura e Terzive, shek. XVIII, Gjakovë 01.jpg',
    'GentiBehramaj',
    'CC BY-SA 4.0',
  ),
  bridgeMtn: img(
    'bridgeMtn',
    "File:Tailors' Bridge Gjakova and Mountains (OSCAL19 trip).jpg",
    'albinfo',
    'CC0',
  ),
  kullaKoshi: img(
    'kullaKoshi',
    'File:18 Gjakovë Kulla Koshit - Koshi Tower.jpg',
    'Shkëlzen Rexha',
    'CC BY-SA 3.0',
  ),
  kullaJunik: img(
    'kullaJunik',
    'File:Kulla e Brahim Hoxhës, Junik.jpg',
    'Sali Shoshi',
    'CC BY-SA 4.0',
  ),
  kullaJunik2: img('kullaJunik2', 'File:Kulla ne Junik.jpg', 'Seferaliqkaj', 'CC BY-SA 4.0'),
  radoniqPano: img(
    'radoniqPano',
    'File:Liqeni i Radoniqit - panoramic.jpg',
    'Shkumbin Saneja',
    'CC BY 2.0',
  ),
  radoniqAir: img('radoniqAir', 'File:Radoniqi Lake from air 01.jpg', 'Arianit', 'CC BY-SA 4.0'),
  mtnGjeravica: img(
    'mtnGjeravica',
    'File:Gjeravica and Maja e Strellcit (WPWTR17).jpg',
    'Albinfo',
    'CC BY 4.0',
  ),
  mtnProkletije: img(
    'mtnProkletije',
    'File:Prokletije seen from Gjakova outskirts (WPWTR17).jpg',
    'Albinfo',
    'CC BY 4.0',
  ),
  evliyaMs: img(
    'evliyaMs',
    'File:Seyahatname C6 Evliya Çelebi.jpg',
    'Evliya Çelebi (Atatürk Kitaplığı)',
    'Public domain',
  ),
  // Historical scans & rare photography (all public domain) — the older material.
  mapYakova: img(
    'mapYakova',
    'File:Iskodra, Yakova, Akova, Ipek - btv1b10100886z.jpg',
    'Bibliothèque nationale de France',
    'Public domain',
  ),
  mehmedAli: img(
    'mehmedAli',
    'File:Mehmed Ali Pasha.png',
    'Eduard Dammüller (engraving, 1877)',
    'Public domain',
  ),
  refugees1913: img(
    'refugees1913',
    'File:Nopcsa 265.jpg',
    'Baron Franz Nopcsa (1913)',
    'Public domain',
  ),
  nopcsaPass: img(
    'nopcsaPass',
    'File:Nopcsa 284.jpg',
    'Baron Franz Nopcsa (1903)',
    'Public domain',
  ),
  kanun: img(
    'kanun',
    'File:Kanuni i Lekë Dukagjinit.jpg',
    'Shtjefën Gjeçovi, ed. (1933)',
    'Public domain',
  ),
  devojka: img(
    'devojka',
    'File:Devojka iz Đakovice.jpg',
    'Unknown photographer (1913)',
    'Public domain',
  ),
  rebuilt2015: img(
    'rebuilt2015',
    'File:Gjakova renovated old town 2015.JPG',
    'Bdx',
    'CC BY-SA 4.0',
  ),
  tekkeShejhEmin: img(
    'tekkeShejhEmin',
    'File:Shejh Emin Tekke of the XVIII ct. - Gjakovë.JPG',
    'Nentor Oseku',
    'CC BY-SA 3.0',
  ),

  // The site's own black-and-white photography (local files; credited @andreasson.photo).
  ownHadum: own('ownHadum'),
  ownHadumInt: own('ownHadumInt'),
  ownHadumPortico: own('ownHadumPortico'),
  ownBazaar: own('ownBazaar'),
  ownBazaar2: own('ownBazaar2'),
  ownAccursed: own('ownAccursed'),
  ownAccursed2: own('ownAccursed2'),
  ownClock: own('ownClock'),
  ownLibrary: own('ownLibrary'),
  ownQylit: own('ownQylit'),
  ownCityCenter: own('ownCityCenter'),
  ownDestroyedBazaar: own('ownDestroyedBazaar'),
  ownMosque: own('ownMosque'),
};
