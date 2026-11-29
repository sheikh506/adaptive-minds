/**
 * Exercises-only seed for the extra science banks (ids "sc-li-x-*", "sc-es-x-*", "sc-me-x-*").
 * Safe for production: it creates no users, deletes nothing and hides nothing. Rows that already exist
 * are skipped, so it can be run more than once. The topics must already exist.
 *
 * Usage:  npx tsx scripts/seed-science-extra.ts          (dry run, prints what it would add)
 *         npx tsx scripts/seed-science-extra.ts --apply  (writes to the database in DATABASE_URL)
 */
import { PrismaClient } from "@prisma/client";
import { generateEarthSpaceExtra, generateLifeScienceExtra, generateMatterEnergyExtra } from "../prisma/science";

const prisma = new PrismaClient();

async function main() {
  const apply = process.argv.includes("--apply");
  const bank = [...generateLifeScienceExtra(), ...generateEarthSpaceExtra(), ...generateMatterEnergyExtra()];

  const topicIds = [...new Set(bank.map((e) => e.topicId))];
  const found = await prisma.topic.findMany({ where: { id: { in: topicIds } }, select: { id: true } });
  const missing = topicIds.filter((id) => !found.some((t) => t.id === id));
  if (missing.length) throw new Error(`Missing topics in the database: ${missing.join(", ")}`);

  const existing = await prisma.exercise.findMany({ where: { id: { in: bank.map((e) => e.id) } }, select: { id: true } });
  const have = new Set(existing.map((e) => e.id));
  const fresh = bank.filter((e) => !have.has(e.id));
  console.log(`Bank: ${bank.length} questions, ${have.size} already in the database, ${fresh.length} to add.`);

  if (!apply) {
    console.log("Dry run. Pass --apply to write.");
    return;
  }
  const { count } = await prisma.exercise.createMany({ data: fresh, skipDuplicates: true });
  console.log(`Added ${count} questions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
