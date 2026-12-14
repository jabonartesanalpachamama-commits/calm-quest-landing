import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const connectionUrl = process.env.SUPABASE_DB_URL;
if (!connectionUrl) throw new Error("Database test connection is required");
const database = postgres(connectionUrl, { max: 1, prepare: false });
let publicPolicy: { roles: string[]; qual: string };

describe.sequential("CMS page database read permissions", () => {
  beforeAll(async () => {
    await database`BEGIN`;
    const policies = await database`SELECT roles, qual FROM pg_policies
      WHERE schemaname = 'public' AND tablename = 'cms_pages'
      AND policyname = 'Allow public read access to cms_pages' AND cmd = 'SELECT'`;
    const policy = policies[0];
    if (!policy) throw new Error("Public page policy is missing");
    publicPolicy = { roles: policy.roles, qual: policy.qual };
  });

  afterAll(async () => {
    await database`ROLLBACK`;
    await database.end();
  });

  async function allowedPublicationStates() {
    // Evaluate the actual database predicate, not a duplicated JavaScript rule.
    return database.unsafe(`SELECT published FROM (VALUES (true), (false), (null::boolean)) AS pages(published) WHERE ${publicPolicy.qual}`);
  }

  it("anonymous visitors can read published pages but not false/null drafts", async () => {
    expect(publicPolicy.roles).toContain("anon");
    const rows = await allowedPublicationStates();
    expect(rows.map((row) => row.published)).toEqual([true]);
  });

  it("non-admin signed-in visitors can read only published pages", async () => {
    expect(publicPolicy.roles).toContain("authenticated");
    const rows = await allowedPublicationStates();
    expect(rows.map((row) => row.published)).toEqual([true]);
  });

  it("administrators retain access to published pages and drafts", async () => {
    const policies = await database`SELECT roles, cmd, qual, with_check FROM pg_policies
      WHERE schemaname = 'public' AND tablename = 'cms_pages'
      AND policyname = 'Admins can manage cms_pages'`;
    const policy = policies[0];
    if (!policy) throw new Error("Administrator policy is missing");
    expect(policy.roles).toEqual(["authenticated"]);
    expect(policy.cmd).toBe("ALL");
    expect(policy.qual).toBe("has_role(auth.uid(), 'admin'::app_role)");
    expect(policy.with_check).toBe(policy.qual);
  });
});