import { faker } from "@faker-js/faker/locale/tr";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

/**
 * Örnek seed script'i. data-seeder / seed-data skill'i SPEC.md'deki gerçek
 * şemaya göre bunu genişletir. Sabit seed (42) ile her çalıştırmada aynı
 * sonucu üretir.
 */
faker.seed(42);

const outDir = path.join(process.cwd(), "data");
mkdirSync(outDir, { recursive: true });

const examples = Array.from({ length: 10 }).map(() => ({
  id: faker.string.uuid(),
  createdAt: faker.date.recent().toISOString(),
}));

writeFileSync(
  path.join(outDir, "examples.json"),
  JSON.stringify(examples, null, 2),
  "utf-8"
);

console.log(`Seed tamamlandı: ${examples.length} kayıt -> data/examples.json`);
