/** Runs supabase/schema.sql in a real Postgres (PGlite) and tries to break in. */
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

const ANNA = "00000000-0000-4000-8000-00000000000a";
const BEDE = "00000000-0000-4000-8000-00000000000b";
const schema = readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8");
const db = new PGlite();

/** Run one statement as Supabase would for a signed-in user, or for a visitor. */
async function as(user: string | null, sql: string) {
  await db.exec(`
    select set_config('request.jwt.claim.sub', '${user ?? ""}', false);
    set role ${user ? "authenticated" : "anon"};`);
  try {
    return await db.query(sql);
  } finally {
    await db.exec("reset role");
  }
}

const TABLES = {
  lesson_progress: `(user_id, lesson_slug) values ('%', 'vowels')`,
  flashcard_progress: `(user_id, card_id) values ('%', 'deus')`,
  quiz_attempts: `(user_id, mode, correct, total) values ('%', 'grammar', 8, 10)`,
  pronunciation_attempts: `(user_id, phrase, score) values ('%', 'Agnus Dei', 90)`,
  practice_days: `(user_id, day, kind) values ('%', '2026-01-01', 'quiz')`,
};

beforeAll(async () => {
  // The parts of Supabase the schema relies on.
  await db.exec(`
    create role anon nologin; create role authenticated nologin;
    create schema auth;
    grant usage on schema auth to anon, authenticated;
    create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  await db.exec(schema);
  await db.exec(schema); // running it twice must be safe
  await db.exec(`insert into auth.users values
    ('${ANNA}', '{"full_name": "Anna"}'), ('${BEDE}', '{}')`);
});

describe("profiles", () => {
  it("are made for each new user and hidden from others", async () => {
    const mine = await as(ANNA, "select display_name from public.profiles");
    expect(mine.rows).toEqual([{ display_name: "Anna" }]);
    await expect(as(ANNA, `update public.profiles set id = gen_random_uuid()`)).rejects.toThrow();
  });
});

describe.each(Object.entries(TABLES))("%s", (table, insert) => {
  const add = (owner: string) => `insert into public.${table} ${insert.replace("%", owner)}`;

  it("lets learners add and read their own rows", async () => {
    await as(ANNA, add(ANNA));
    expect((await as(ANNA, `select * from public.${table}`)).rows).toHaveLength(1);
  });
  it("hides them from everyone else", async () => {
    expect((await as(BEDE, `select * from public.${table}`)).rows).toHaveLength(0);
    await expect(as(null, `select * from public.${table}`)).rejects.toThrow(/permission denied/);
  });
  it("refuses rows written in another learner's name", async () => {
    await expect(as(BEDE, add(ANNA))).rejects.toThrow(/row-level security/);
    await expect(as(null, add(ANNA))).rejects.toThrow(/permission denied/);
  });
  it("refuses to hand a row to someone else, or to delete another's", async () => {
    await expect(as(ANNA, `update public.${table} set user_id = '${BEDE}'`)).rejects.toThrow(
      /row-level security/,
    );
    await as(BEDE, `delete from public.${table}`);
    expect((await as(ANNA, `select * from public.${table}`)).rows).toHaveLength(1);
  });
});

it("accepts a retried save without counting it twice", async () => {
  const id = "11111111-1111-4111-8111-111111111111";
  const save = `insert into public.quiz_attempts (id, user_id, mode, correct, total)
    values ('${id}', '${ANNA}', 'mixed', 5, 10) on conflict (id) do nothing`;
  await as(ANNA, save);
  await as(ANNA, save);
  const { rows } = await as(ANNA, `select * from public.quiz_attempts where id = '${id}'`);
  expect(rows).toHaveLength(1);
});

it("rejects impossible scores", async () => {
  await expect(
    as(ANNA, `insert into public.pronunciation_attempts (phrase, score) values ('x', 101)`),
  ).rejects.toThrow(/check constraint/);
});
