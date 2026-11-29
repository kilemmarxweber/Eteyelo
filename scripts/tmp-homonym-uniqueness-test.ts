import { prisma } from "../lib/prisma";
import { resolveAvailableUsername } from "../lib/generated-identifiers";

const TAG = `homonym-test-${Date.now()}`;

async function usernameTaken(candidate: string) {
  return prisma.user.findUnique({
    where: { username: candidate },
    select: { id: true },
  });
}

async function main() {
  const results: string[] = [];
  const createdIds: string[] = [];

  try {
    const baseName = { name: "KILEM", postnom: "YANNICK", prenom: "JEAN" };

    for (let i = 1; i <= 3; i += 1) {
      const username = await resolveAvailableUsername({
        username: "ELV-KILEMYANNICKJEAN",
        isTaken: usernameTaken,
      });
      const user = await prisma.user.create({
        data: {
          ...baseName,
          email: `${TAG}-${i}@klambocore.com`,
          username,
          role: "student",
        },
        select: {
          id: true,
          username: true,
          name: true,
          postnom: true,
          prenom: true,
        },
      });
      createdIds.push(user.id);
      results.push(
        `CREATE #${i} OK username=${user.username} name=${user.name} ${user.postnom} ${user.prenom}`,
      );
    }

    const u3 = createdIds[2]!;
    const resolved = await resolveAvailableUsername({
      username: "ELV-KILEMYANNICKJEAN",
      excludeUserId: u3,
      isTaken: usernameTaken,
    });
    await prisma.user.update({
      where: { id: u3 },
      data: {
        name: "KILEM",
        postnom: "YANNICK",
        prenom: "JEAN",
        username: resolved,
      },
    });
    results.push(
      `UPDATE same full name OK (kept/resolved username=${resolved})`,
    );

    const usernames = await prisma.user.findMany({
      where: { id: { in: createdIds } },
      select: { username: true },
    });
    const uniqueMatricules = new Set(usernames.map((u) => u.username));
    results.push(
      `DISTINCT MATRICULES: ${uniqueMatricules.size}/${createdIds.length} → ${
        uniqueMatricules.size === createdIds.length ? "OK" : "FAIL"
      }`,
    );

    let rejected = false;
    try {
      await prisma.user.create({
        data: {
          name: "AUTRE",
          postnom: "NOM",
          prenom: "TEST",
          email: `${TAG}-dup@klambocore.com`,
          username: usernames[0]!.username!,
          role: "student",
        },
      });
    } catch (e: unknown) {
      const err = e as { code?: string; message?: string };
      rejected =
        err?.code === "P2002" ||
        String(err?.message || "")
          .toLowerCase()
          .includes("unique");
    }
    results.push(`SAME MATRICULE REJECTED: ${rejected ? "OK" : "FAIL"}`);

    const stillThere = await prisma.user.count({
      where: { id: { in: createdIds } },
    });
    results.push(
      `DATA INTACT: ${stillThere === 3 ? "OK" : "FAIL"} (${stillThere}/3)`,
    );

    console.log(results.join("\n"));
  } finally {
    if (createdIds.length) {
      await prisma.user.deleteMany({ where: { id: { in: createdIds } } });
      console.log("CLEANUP OK");
    }
    await prisma.$disconnect();
  }
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});
