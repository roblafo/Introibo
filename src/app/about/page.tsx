import type { Metadata } from "next";
import { ARTWORK } from "@/data/artwork";
import { respell } from "@/lib/latin/phonetics";

export const metadata: Metadata = { title: "Pronunciation key, sources and artwork" };

const KEY: [letters: string, sound: string, example: string][] = [
  ["a", "ah, as in father", "pater"],
  ["e, æ, œ", "eh, as in met", "cælum"],
  ["i, y", "ee, as in feet", "Kýrie"],
  ["o", "oh, short and steady", "nobis"],
  ["u", "oo, as in moon", "Dóminus"],
  ["au", "ah-oo run together, written ahw", "Laudámus"],
  ["c before e, i, y, æ, œ", "ch, as in church", "pacem"],
  ["g before e, i, y, æ, œ", "j, as in gentle", "virgo"],
  ["sc before e, i, y, æ, œ", "sh, as in shell", "descéndit"],
  ["xc before e, i, y, æ, œ", "k-sh", "excélsis"],
  ["cc before e, i, y, æ, œ", "t-ch", "ecce"],
  ["ch", "k", "Christus"],
  ["gn", "ny, as in canyon", "Agnus"],
  ["ti before a vowel", "tsee, unless s, t or x comes first", "grátia"],
  ["h", "silent, but k in mihi and nihil", "mihi"],
  ["i before a vowel, at the start or between vowels", "y, as in yes", "Iesus"],
  ["qu, ngu", "kw, ngw", "sanguis"],
  ["ph, th", "f, t", "prophéta"],
  ["z", "dz", "zelus"],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-10">
      <h1>Pronunciation key, sources and artwork</h1>

      <section className="mt-10">
        <h2>How to read the respellings</h2>
        <p className="mt-3">
          The syllable in capitals is stressed. Words of one syllable are left in small letters. Every
          respelling follows this table.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="paradigm">
            <thead>
              <tr>
                <th scope="col">Letters</th>
                <th scope="col">Sound</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              {KEY.map(([letters, sound, example]) => (
                <tr key={letters}>
                  <td className="font-medium">{letters}</td>
                  <td>{sound}</td>
                  <td>
                    <span lang="la" className="latin">
                      {example}
                    </span>{" "}
                    <span className="whitespace-nowrap text-sm text-faded">{respell(example)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          No written spelling can carry a sound exactly. The best teacher is a good schola or a priest
          who says the Latin well.
        </p>
      </section>

      <section className="mt-14">
        <h2>The texts</h2>
        <div className="mt-3 space-y-3">
          <p>
            The Ordinary follows the 1962 <em>Missale Romanum</em>, with the stress marks the Missal
            prints. The English is the traditional wording found in hand missals, meant to help you
            read the Latin. It is not an approved liturgical translation.
          </p>
          <p>
            Consonantal <em>i</em> is spelled <em>i</em> here (Iesus, eius). Many hand missals print{" "}
            <em>j</em> (Jesus, ejus). The sound is the same, and every reader has a switch for it.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2>Your voice and your data</h2>
        <p className="mt-3">
          Listen and Speak and check use the speech tools built into your browser, set to Italian, the
          nearest living language to the Roman pronunciation. Some browsers send the recording to their
          maker&apos;s speech service to turn it into text. Introíbo never receives the audio. It keeps
          the phrase and the score, in this browser or in your account if you have one.
        </p>
      </section>

      <section className="mt-14">
        <h2>Artwork</h2>
        <p className="mt-3">
          All the pictures are in the public domain or released as CC0, and are served by Wikimedia
          Commons.
        </p>
        <ul className="mt-4 border-t border-hairline">
          {Object.values(ARTWORK).map((art) => (
            <li key={art.id} className="border-b border-hairline py-3">
              <a href={art.page} className="link" target="_blank" rel="noreferrer">
                {art.title}
              </a>
              , {art.artist}, {art.date} <span className="text-sm text-faded">({art.licence ?? "Public domain"})</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
