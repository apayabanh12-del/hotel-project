import "dotenv/config";
import { spawnSync } from "node:child_process";
import { prisma } from "../lib/prisma";

async function main() {
  const rooms = await prisma.roomType.count();
  await prisma.$disconnect();
  if (rooms > 0) {
    console.log(`Database already has ${rooms} room type(s); skipping seed.`);
    return;
  }
  console.log("No room types found; running seed.");
  const result = spawnSync("npx", ["tsx", "prisma/seed.ts"], { stdio: "inherit" });
  if (result.status !== 0) {
    console.error("Seed failed; continuing startup.");
  }
}

main().catch((error) => {
  console.error("Seed check failed; continuing startup.", error);
});
