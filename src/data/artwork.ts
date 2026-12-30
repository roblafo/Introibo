/**
 * Public-domain artwork, hot-linked from Wikimedia Commons.
 *
 * Each file's Commons page lists it as public domain or CC0 (checked December
 * 2026). Wikimedia serves resized copies only at certain widths, so srcset
 * sticks to 500, 960, 1280 and 1920.
 */
interface ArtSource {
  title: string;
  artist: string;
  date: string;
  /** The file's path on Commons: hash folders, then its URL-encoded name. */
  path: string;
  width: number;
  height: number;
  /** CSS object-position that keeps the faces in frame when cropped wide. */
  focus: string;
  alt: string;
  licence?: "CC0";
}

const works = {
  annunciation: {
    title: "The Annunciation",
    artist: "Fra Angelico",
    date: "c. 1440–45",
    path: "b/bc/Fra_Angelico_-_Annunciation.jpg",
    width: 8646,
    height: 6273,
    focus: "50% 48%",
    alt: "The angel Gabriel bows to the Virgin Mary beneath a white loggia.",
  },
  coronationAngelico: {
    title: "The Coronation of the Virgin",
    artist: "Fra Angelico",
    date: "c. 1432",
    path: "c/c7/Fra_Angelico_%E2%80%94_Coronation_of_the_Virgin.jpg",
    width: 3863,
    height: 3871,
    focus: "50% 30%",
    alt: "Christ crowns the Virgin among ranks of angels and saints on a gold ground.",
  },
  crucified: {
    title: "Christ Crucified",
    artist: "Diego Velázquez",
    date: "c. 1632",
    path: "d/d7/Cristo_crucificado.jpg",
    width: 2046,
    height: 3051,
    focus: "50% 15%",
    alt: "Christ on the cross against a dark ground, his head bowed.",
  },
  coronationVelazquez: {
    title: "The Coronation of the Virgin",
    artist: "Diego Velázquez",
    date: "c. 1645",
    path: "b/b5/Diego_Vel%C3%A1zquez_-_Coronation_of_the_Virgin_-_Prado.jpg",
    width: 2292,
    height: 3051,
    focus: "50% 32%",
    alt: "The Father and the Son hold a crown above the Virgin, with the Holy Ghost as a dove.",
  },
  entombment: {
    title: "The Entombment of Christ",
    artist: "Caravaggio",
    date: "c. 1602–04",
    path: "3/34/The_Entombment_of_Christ-Caravaggio_%28c.1602-3%29.jpg",
    width: 8810,
    height: 13086,
    focus: "50% 45%",
    alt: "Disciples lower the body of Christ onto the stone while the holy women mourn.",
  },
  emmaus: {
    title: "The Supper at Emmaus",
    artist: "Caravaggio",
    date: "1601",
    path: "4/4d/1602-3_Caravaggio%2CSupper_at_Emmaus_National_Gallery%2C_London.jpg",
    width: 5946,
    height: 4226,
    focus: "50% 35%",
    alt: "The risen Christ blesses bread at table as two disciples start in recognition.",
  },
  jerome: {
    title: "Saint Jerome Writing",
    artist: "Caravaggio",
    date: "c. 1605–06",
    path: "4/4d/Saint_Jerome_Writing-Caravaggio_%281605-6%29.jpg",
    width: 8708,
    height: 6212,
    focus: "60% 35%",
    alt: "Saint Jerome, in a red cloak, reaches across his desk to write.",
  },
  matthew: {
    title: "The Calling of Saint Matthew",
    artist: "Caravaggio",
    date: "1599–1600",
    path: "5/59/Caravaggio_%E2%80%94_The_Calling_of_Saint_Matthew.jpg",
    width: 8792,
    height: 8304,
    focus: "50% 58%",
    alt: "Christ points to Matthew across a dim counting-room as light falls on his face.",
    licence: "CC0",
  },
  disputa: {
    title: "Disputation of the Holy Sacrament",
    artist: "Raphael",
    date: "1509–10",
    path: "6/61/Disputa_del_Sacramento_%28Rafael%29.jpg",
    width: 3258,
    height: 2349,
    focus: "50% 88%",
    alt: "The Church on earth gathers around an altar with the Blessed Sacrament, with heaven open above.",
  },
  sistine: {
    title: "The Sistine Madonna",
    artist: "Raphael",
    date: "c. 1513–14",
    path: "7/7a/RAFAEL_-_Madonna_Sixtina_%28Gem%C3%A4ldegalerie_Alter_Meister%2C_Dresden%2C_1513-14._%C3%93leo_sobre_lienzo%2C_265_x_196_cm%29.jpg",
    width: 3028,
    height: 4151,
    focus: "50% 25%",
    alt: "The Virgin walks on clouds carrying the Child, between Saints Sixtus and Barbara.",
  },
  michaelReni: {
    title: "The Archangel Michael Defeating Satan",
    artist: "Guido Reni",
    date: "c. 1635",
    path: "6/68/Guido_Reni_031.jpg",
    width: 1576,
    height: 2358,
    focus: "50% 22%",
    alt: "Saint Michael, sword raised, stands with one foot on the head of Satan.",
  },
  transfiguration: {
    title: "The Transfiguration",
    artist: "Raphael",
    date: "1516–20",
    path: "5/51/Transfiguration_Raphael.jpg",
    width: 1067,
    height: 1608,
    focus: "50% 14%",
    alt: "Christ rises in glory between Moses and Elias above the astonished Apostles.",
  },
  prodigal: {
    title: "The Return of the Prodigal Son",
    artist: "Rembrandt",
    date: "c. 1668",
    path: "9/93/Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg",
    width: 22991,
    height: 30000,
    focus: "30% 30%",
    alt: "An old father rests his hands on the shoulders of his kneeling, ragged son.",
  },
  sevenSacraments: {
    title: "The Seven Sacraments",
    artist: "Rogier van der Weyden",
    date: "c. 1445–50",
    path: "2/21/Seven_Sacraments_Rogier.jpg",
    width: 6059,
    height: 5296,
    focus: "50% 50%",
    alt: "Inside a Gothic church the Crucifixion stands before an altar where a priest raises the Host.",
  },
  ghent: {
    title: "The Ghent Altarpiece",
    artist: "Hubert and Jan van Eyck",
    date: "completed 1432",
    path: "5/50/Ghent_Altarpiece_Google_Art_Project.jpg",
    width: 9412,
    height: 6938,
    focus: "50% 82%",
    alt: "Angels, prophets and saints adore the Lamb upon an altar in a green meadow.",
  },
  mercy: {
    title: "Madonna of Mercy",
    artist: "Sano di Pietro",
    date: "1440s",
    path: "0/0c/Sano_di_Pietro._Madonna_of_Mercy.1440s_Private_coll..jpg",
    width: 1313,
    height: 1800,
    focus: "50% 25%",
    alt: "The Virgin spreads her mantle to shelter a crowd of kneeling faithful.",
  },
  kells: {
    title: "Chi Rho page, Book of Kells",
    artist: "Insular illuminators",
    date: "c. 800",
    path: "e/ee/KellsFol034rChiRhoMonogram.jpg",
    width: 1123,
    height: 1558,
    focus: "50% 45%",
    alt: "The Greek letters Chi and Rho, the monogram of Christ, filled with intricate knotwork.",
  },
  christmasMass: {
    title: "The Christmas Mass, Très Riches Heures",
    artist: "Jean Colombe",
    date: "c. 1485–86",
    path: "c/c5/Folio_158r_-_The_Christmas_Mass.jpg",
    width: 1608,
    height: 2232,
    focus: "50% 30%",
    alt: "A manuscript page showing Mass being offered in a crowded Gothic church.",
  },
} satisfies Record<string, ArtSource>;

export type ArtId = keyof typeof works;

export interface Artwork extends ArtSource {
  id: ArtId;
  src: string;
  srcSet: string;
  page: string;
}

const WIDTHS = [500, 960, 1280, 1920];

function build(id: ArtId, art: ArtSource): Artwork {
  const file = art.path.slice(art.path.lastIndexOf("/") + 1);
  const original = `https://upload.wikimedia.org/wikipedia/commons/${art.path}`;
  const thumb = (w: number) =>
    `https://thumb.wikimedia.org/wikipedia/commons/thumb/${art.path}/${w}px-${file}`;
  const usable = WIDTHS.filter((w) => w < art.width);
  const candidates = usable.map((w) => `${thumb(w)} ${w}w`);
  // Small scans are light enough to serve at full size.
  if (art.width < 1700) candidates.push(`${original} ${art.width}w`);
  return {
    ...art,
    id,
    src: thumb(960),
    srcSet: candidates.join(", "),
    page: `https://commons.wikimedia.org/wiki/File:${file}`,
  };
}

export const ARTWORK = Object.fromEntries(
  Object.entries(works).map(([id, art]) => [id, build(id as ArtId, art)]),
) as Record<ArtId, Artwork>;
