import type { LatinText } from "../types";
import { adAltare, confiteor, gloria, kyrie, signumCrucis } from "./entrance";
import { credo, evangelium } from "./word";
import {
  agnusDei,
  iteMissaEst,
  nonSumDignus,
  orateFratres,
  paterNosterMass,
  prefatio,
  sanctus,
} from "./canon";

/** The Ordinary in the order it is heard. */
export const MASS_PARTS: { title: string; texts: LatinText[] }[] = [
  { title: "Mass of the Catechumens", texts: [signumCrucis, adAltare, confiteor, kyrie, gloria, evangelium, credo] },
  {
    title: "Mass of the Faithful",
    texts: [orateFratres, prefatio, sanctus, paterNosterMass, agnusDei, nonSumDignus, iteMissaEst],
  },
];

export const MASS_TEXTS: LatinText[] = MASS_PARTS.flatMap((p) => p.texts);
