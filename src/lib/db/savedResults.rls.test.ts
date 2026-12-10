/**
 * @vitest-environment node
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const migrationsDir = path.join(root, 'supabase/migrations');
const migrations = readdirSync(migrationsDir)
  .filter(name => name.endsWith('.sql'))
  .map(name => readFileSync(path.join(migrationsDir, name), 'utf8').toLowerCase())
  .join('\n');

// Every table the server reads or writes with a user_id filter.
const serverTables = [
  ...readFileSync(path.join(root, 'src/lib/db/savedResults.ts'), 'utf8').matchAll(
    /CREATE TABLE IF NOT EXISTS (\w+)/g
  ),
].map(match => match[1]);

describe('saved-results tables have row-level security in Supabase', () => {
  it('finds the server-side tables', () => {
    expect(serverTables).toEqual(['user_saved_results']);
  });

  it.each(serverTables)('%s has RLS enabled by a migration', table => {
    expect(migrations).toMatch(
      new RegExp(`alter table (public\\.)?${table} enable row level security`)
    );
  });

  it.each(serverTables)('%s is not granted to the Data API roles', table => {
    expect(migrations).toMatch(
      new RegExp(`revoke all on table (public\\.)?${table} from anon, authenticated`)
    );
  });

  it('keeps the client-side saved_results table owner-only', () => {
    expect(migrations).toContain('alter table saved_results enable row level security');
    for (const command of ['select', 'insert', 'update', 'delete']) {
      expect(migrations).toMatch(
        new RegExp(
          `on saved_results\\s+for ${command} (using|with check) \\(auth\\.uid\\(\\) = user_id\\)`
        )
      );
    }
  });
});
