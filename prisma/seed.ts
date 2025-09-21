import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 시드 데이터: 바이어 목록
  const buyers = [
    {
      name: "Vietnam Electronics Co., Ltd",
      country: "Vietnam",
      city: "Ho Chi Minh City",
      industry: "electronics",
      size: "medium",
      revenue: "$50M",
      contactInfo: "contact@vnelectronics.com",
      website: "www.vnelectronics.com",
      description: "Leading electronics distributor in Vietnam",
      preferences: "Korean semiconductors, high quality components"
    },
    {
      name: "Thai Tech Solutions",
      country: "Thailand",
      city: "Bangkok",
      industry: "electronics",
      size: "large",
      revenue: "$120M",
      contactInfo: "info@thaitech.co.th",
      website: "www.thaitech.co.th",
      description: "Major technology solutions provider in Southeast Asia",
      preferences: "Automotive electronics, IoT devices"
    },
    {
      name: "Philippines Digital Corp",
      country: "Philippines",
      city: "Manila",
      industry: "electronics",
      size: "medium",
      revenue: "$35M",
      contactInfo: "sales@phdigital.com",
      website: "www.phdigital.com",
      description: "Digital solutions and electronics trading company",
      preferences: "Consumer electronics, mobile accessories"
    },
    {
      name: "Singapore Components Pte Ltd",
      country: "Singapore",
      city: "Singapore",
      industry: "electronics",
      size: "large",
      revenue: "$200M",
      contactInfo: "procurement@sgcomponents.sg",
      website: "www.sgcomponents.sg",
      description: "Premium electronics components distributor",
      preferences: "High-end semiconductors, precision components"
    },
    {
      name: "Malaysia Industrial Supply",
      country: "Malaysia",
      city: "Kuala Lumpur",
      industry: "electronics",
      size: "medium",
      revenue: "$45M",
      contactInfo: "inquiry@myindustrial.my",
      website: "www.myindustrial.my",
      description: "Industrial electronics and automation solutions",
      preferences: "Manufacturing automation, industrial IoT"
    }
  ]

  // 시장 데이터
  const marketData = [
    {
      country: "Vietnam",
      industry: "electronics",
      growthRate: 15.2,
      marketSize: "$12.5B",
      trends: "Growing semiconductor demand, increasing smartphone penetration",
      opportunities: "5G infrastructure, smart city projects",
      challenges: "Import regulations, currency fluctuation",
      tariffInfo: "0% under ASEAN-Korea FTA"
    },
    {
      country: "Thailand",
      industry: "electronics",
      growthRate: 8.7,
      marketSize: "$28.3B",
      trends: "Automotive electronics boom, EV adoption",
      opportunities: "Electric vehicle components, smart manufacturing",
      challenges: "Competition from China, skilled labor shortage",
      tariffInfo: "0-5% under ASEAN-Korea FTA"
    },
    {
      country: "Philippines",
      industry: "electronics",
      growthRate: 12.1,
      marketSize: "$18.7B",
      trends: "Digital transformation, mobile-first economy",
      opportunities: "Consumer electronics, telecom infrastructure",
      challenges: "Import documentation, distribution networks",
      tariffInfo: "0% under ASEAN-Korea FTA"
    }
  ]

  // 문화 가이드
  const culturalGuides = [
    {
      country: "Vietnam",
      businessCulture: "Relationship-focused, hierarchical structure, long-term partnership orientation",
      communicationStyle: "Indirect communication, respectful tone, avoid confrontation",
      meetingEtiquette: "Punctuality important, formal dress, business cards with both hands",
      negotiationTips: "Build personal relationships first, allow face-saving opportunities, patient approach",
      commonPhrases: "Xin chào (Hello), Cảm ơn (Thank you), Rất vui được gặp anh/chị (Nice to meet you)",
      holidays: "Tet Nguyen Dan (Lunar New Year), National Day (Sep 2), Liberation Day (Apr 30)",
      timeZone: "UTC+7"
    },
    {
      country: "Thailand",
      businessCulture: "Respect-based, avoid losing face, consensus building, relationship importance",
      communicationStyle: "Polite and indirect, smile frequently, avoid public criticism",
      meetingEtiquette: "Wai greeting, remove shoes if required, senior person speaks first",
      negotiationTips: "Show respect to hierarchy, be patient, maintain harmony, avoid pressure tactics",
      commonPhrases: "Sawasdee (Hello), Khob khun (Thank you), Yin dee tee dai roo jak (Nice to meet you)",
      holidays: "Songkran (Apr 13-15), King's Birthday (Jul 28), Loy Krathong (Nov)",
      timeZone: "UTC+7"
    },
    {
      country: "Philippines",
      businessCulture: "Personal relationships crucial, family-oriented, respect for authority",
      communicationStyle: "Friendly and warm, English widely used, indirect feedback",
      meetingEtiquette: "Firm handshake, maintain eye contact, formal titles important",
      negotiationTips: "Build trust through social interaction, be flexible on timing, show cultural appreciation",
      commonPhrases: "Kumusta (How are you), Salamat (Thank you), Masaya akong makilala ka (Nice to meet you)",
      holidays: "Independence Day (Jun 12), Rizal Day (Dec 30), Christmas Season (Dec-Jan)",
      timeZone: "UTC+8"
    }
  ]

  // 데이터 삽입
  console.log('Seeding buyers...')
  for (const buyer of buyers) {
    await prisma.buyer.create({
      data: buyer
    })
  }

  console.log('Seeding market data...')
  for (const market of marketData) {
    await prisma.marketData.create({
      data: market
    })
  }

  console.log('Seeding cultural guides...')
  for (const guide of culturalGuides) {
    await prisma.culturalGuide.create({
      data: guide
    })
  }

  console.log('Seed data created successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })