import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Hapus semua data lama
  await prisma.performance.deleteMany();
  await prisma.campaign.deleteMany();

  // Campaign 1
  const campaign1 = await prisma.campaign.create({
    data: {
      name: "Google Ads - Traffic",
      objective: "Traffic",
      status: "Active",
      budget: 1000,
      currency: "USD",
      performance: {
        create: [
          { date: new Date("2025-09-01"), impressions: 1000, clicks: 120, spend: 50, conversions: 10, revenue: 200 },
          { date: new Date("2025-09-02"), impressions: 1500, clicks: 180, spend: 70, conversions: 15, revenue: 300 },
          { date: new Date("2025-09-03"), impressions: 2000, clicks: 210, spend: 90, conversions: 20, revenue: 400 },
        ]
      }
    }
  });

  // Campaign 2
  const campaign2 = await prisma.campaign.create({
    data: {
      name: "Facebook Ads - Leads",
      objective: "Lead Generation",
      status: "Paused",
      budget: 2000,
      currency: "USD",
      performance: {
        create: [
          { date: new Date("2025-09-01"), impressions: 5000, clicks: 300, spend: 200, conversions: 25, revenue: 600 },
          { date: new Date("2025-09-02"), impressions: 5500, clicks: 330, spend: 220, conversions: 30, revenue: 700 },
          { date: new Date("2025-09-03"), impressions: 6000, clicks: 360, spend: 250, conversions: 35, revenue: 800 },
        ]
      }
    }
  });

  console.log("✅ Seeding done:", { campaign1, campaign2 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
