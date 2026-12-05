import { readdir, readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** Cordis plugin name. */
export const name = "fde-skill-pack";
/** Service consumed by this plugin: the skill provider registry. */
export const inject = ["skills"];

const PACKAGE_DIR = dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = join(PACKAGE_DIR, "skills");
const PROVIDER_NAME = "fde-skill-pack";
// Matches @deepseek-ai/dsh-skill BUNDLED_SKILL_RANK (600): bundled skills rank below
// project/user skills, so a same-named skill in the user's own skill directory
// overrides the packaged version without uninstalling this bundle.
const RANK = 600;
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Parse the minimal frontmatter the packaged skills use: scalar `name:` and
 * `description:` lines between a leading `---` pair. The body is everything after.
 */
function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: {}, body: text };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(name|description|whenToUse):\s*(.+)$/);
    if (kv) meta[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, "");
  }
  return { meta, body: text.slice(match[0].length) };
}

/** Read every skills/<name>/SKILL.md; skip directories that do not yield a valid skill. */
async function loadSkillFiles() {
  const out = [];
  let entries;
  try {
    entries = await readdir(SKILLS_DIR, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const file = join(SKILLS_DIR, entry.name, "SKILL.md");
    try {
      if (!(await stat(file)).isFile()) continue;
      const { meta, body } = parseFrontmatter(await readFile(file, "utf8"));
      if (!SKILL_NAME.test(meta.name ?? "")) continue;
      if (!meta.description || !body.trim()) continue;
      out.push({
        name: meta.name,
        description: meta.description,
        whenToUse: meta.whenToUse,
        file,
        dir: dirname(file),
        body
      });
    } catch {
      // Unreadable skill directory: omit it, keep the rest of the catalog.
    }
  }
  return out;
}

const provider = {
  name: PROVIDER_NAME,
  async list() {
    return (await loadSkillFiles()).map((skill) => ({
      name: skill.name,
      description: skill.description,
      ...(skill.whenToUse !== undefined ? { whenToUse: skill.whenToUse } : {}),
      invocation: { modelInvocable: true, userInvocable: true },
      source: "bundled",
      provider: PROVIDER_NAME,
      rank: RANK,
      path: skill.file,
      locator: skill
    }));
  },
  async get(candidate) {
    // Re-read from disk so an updated package file takes effect without a stale copy.
    const fresh = (await loadSkillFiles()).find((entry) => entry.name === candidate.name);
    if (!fresh) return undefined;
    return {
      name: fresh.name,
      description: fresh.description,
      ...(fresh.whenToUse !== undefined ? { whenToUse: fresh.whenToUse } : {}),
      invocation: { modelInvocable: true, userInvocable: true },
      source: "bundled",
      provider: PROVIDER_NAME,
      resourceBase: { kind: "directory", path: fresh.dir },
      path: fresh.file,
      content: fresh.body
    };
  }
};

/** Register the packaged FDE skill provider on `ctx.skills`. */
export function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}
