export async function main(): Promise<void> {
  console.log('Seed script not configured yet. Add sample data here when Prisma models are wired up.');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
