import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Get all campaigns
app.get("/api/campaigns", async (req, res) => {
  const campaigns = await prisma.campaign.findMany();
  res.json(campaigns);
});

// Get campaign by ID
app.get("/api/campaigns/:id", async (req, res) => {
  const campaign = await prisma.campaign.findUnique({
    where: { id: req.params.id },
  });
  res.json(campaign);
});

// Get campaign performance
app.get("/api/campaigns/:id/performance", async (req, res) => {
  const performance = await prisma.performance.findMany({
    where: { campaignId: req.params.id },
    orderBy: { date: "asc" },
  });
  res.json(performance);
});

// Create campaign
app.post("/api/campaigns", async (req, res) => {
  const { name, objective, status, budget, currency } = req.body;
  const campaign = await prisma.campaign.create({
    data: { name, objective, status, budget, currency },
  });
  res.json(campaign);
});

// Dashboard summary
app.get("/api/summary", async (req, res) => {
  const campaigns = await prisma.campaign.findMany({
    include: { performance: true }
  });

  let totalSpend = 0;
  let totalImpressions = 0;
  let totalClicks = 0;
  let totalConversions = 0;

  for (const c of campaigns) {
    for (const p of c.performance) {
      totalSpend += p.spend;
      totalImpressions += p.impressions;
      totalClicks += p.clicks;
      totalConversions += p.conversions;
    }
  }

  const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

  res.json({
    totalSpend,
    ctr,
    totalConversions
  });
});


const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
