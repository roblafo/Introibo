import type { LatinText } from "../types";
import {
  actusContritionis,
  animaChristi,
  aveMaria,
  gloriaPatri,
  paterNoster,
  sanctusMichael,
} from "./daily";
import { angelus, reginaCaeli, salveRegina, subTuum } from "./marian";

export const PRAYER_GROUPS: { title: string; texts: LatinText[] }[] = [
  { title: "Daily prayers", texts: [paterNoster, aveMaria, gloriaPatri, actusContritionis] },
  { title: "To Our Lady", texts: [salveRegina, angelus, reginaCaeli, subTuum] },
  { title: "Thanksgiving and protection", texts: [animaChristi, sanctusMichael] },
];

export const PRAYERS: LatinText[] = PRAYER_GROUPS.flatMap((g) => g.texts);
