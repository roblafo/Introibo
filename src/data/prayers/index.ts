import type { LatinText } from "../types";
import { benedictus, magnificat, nuncDimittis, teDeum, veniCreator } from "./canticles";
import {
  actusContritionis,
  animaChristi,
  aveMaria,
  gloriaPatri,
  paterNoster,
  sanctusMichael,
} from "./daily";
import {
  almaRedemptoris,
  anteMensam,
  aveRegina,
  fatimaPrayer,
  memorare,
  postMensam,
} from "./devotions";
import { angelus, reginaCaeli, salveRegina, subTuum } from "./marian";

export const PRAYER_GROUPS: { title: string; texts: LatinText[] }[] = [
  { title: "Daily prayers", texts: [paterNoster, aveMaria, gloriaPatri, fatimaPrayer, actusContritionis] },
  {
    title: "To Our Lady",
    texts: [salveRegina, reginaCaeli, almaRedemptoris, aveRegina, angelus, subTuum, memorare],
  },
  { title: "Canticles and hymns", texts: [magnificat, benedictus, nuncDimittis, teDeum, veniCreator] },
  { title: "Thanksgiving and protection", texts: [animaChristi, sanctusMichael] },
  { title: "At table", texts: [anteMensam, postMensam] },
];

export const PRAYERS: LatinText[] = PRAYER_GROUPS.flatMap((g) => g.texts);
