import "dotenv/config";
import { spawnSync } from "node:child_process";
import { prisma } from "../lib/prisma";

async function main() {
  const users = await prisma.user.count();
  await prisma.$disconnect();
  if (users > 0) {
    console.log(`Database already has ${users} user(s); skipping seed.`);
    return;
  }
  console.log("No users found; running seed.");
  const result = spawnSync("npx", ["tsx", "prisma/seed.ts"], { stdio: "inherit" });
  if (result.status !== 0) {
    console.error("Seed failed; continuing startup.");
  }
}

main().catch((error) => {
  console.error("Seed check failed; continuing startup.", error);
});
