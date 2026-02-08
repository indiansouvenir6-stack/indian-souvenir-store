import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const products = [
    // Textiles & Fabrics
    {
      sku: "PASHMINA-KASHMIR-001",
      name: "Kashmiri Pashmina Shawl",
      description: "Ultra-soft warmth with a timeless weave. Perfect for evenings and gifting.",
      category: "Textiles & Fabrics",
      pricePaise: 599900,
      imageUrl: "/images/pashmina.svg"
    },
    {
      sku: "SAREE-BANARASI-001",
      name: "Banarasi Silk Saree",
      description: "Classic Banarasi-style silk saree with rich motifs and festive shine.",
      category: "Textiles & Fabrics",
      pricePaise: 899900,
      imageUrl: "/images/banarasi.svg"
    },
    {
      sku: "SCARF-CHIKAN-001",
      name: "Chikankari Cotton Stole",
      description: "Lightweight cotton stole with delicate Lucknow-style embroidery.",
      category: "Textiles & Fabrics",
      pricePaise: 149900,
      imageUrl: "/images/chikankari.svg"
    },
    {
      sku: "QUILT-JAIPUR-001",
      name: "Jaipur Cotton Quilt",
      description: "Breathable, soft, and cozy—handcrafted Jaipur-style quilt for all seasons.",
      category: "Textiles & Fabrics",
      pricePaise: 249900,
      imageUrl: "/images/jaipur-quilt.svg"
    },

    // Handicrafts & Decor
    {
      sku: "POTTERY-BLUE-001",
      name: "Jaipur Blue Pottery Bowl",
      description: "Hand-painted blue & white ceramic bowl inspired by Jaipur’s iconic pottery.",
      category: "Handicrafts & Decor",
      pricePaise: 89900,
      imageUrl: "/images/blue-pottery.svg"
    },
    {
      sku: "WOOD-BLOCK-001",
      name: "Traditional Wood Print Block",
      description: "Carved wooden block used for classic Indian textile printing patterns.",
      category: "Handicrafts & Decor",
      pricePaise: 69900,
      imageUrl: "/images/wood-block.svg"
    },
    {
      sku: "PUPPET-KATHPUTLI-001",
      name: "Rajasthani Kathputli Puppet",
      description: "Colorful traditional puppet from Rajasthan—vibrant decor and storytelling.",
      category: "Handicrafts & Decor",
      pricePaise: 99900,
      imageUrl: "/images/puppet.svg"
    },

    // Spices & Food Items
    {
      sku: "TEA-DARJEELING-001",
      name: "Darjeeling Tea (Premium)",
      description: "Floral, bright, and aromatic—classic Darjeeling loose-leaf tea.",
      category: "Spices & Food Items",
      pricePaise: 59900,
      imageUrl: "/images/tea.svg"
    },
    {
      sku: "SPICE-KERALA-001",
      name: "Kerala Spice Box",
      description: "A curated selection: cardamom, pepper, cumin—packed fresh for home chefs.",
      category: "Spices & Food Items",
      pricePaise: 129900,
      imageUrl: "/images/spices.svg"
    },

    // Wearable & Personal Items
    {
      sku: "MOJARI-LEATHER-001",
      name: "Handmade Mojari (Leather)",
      description: "Traditional Indian footwear with comfortable fit and artisan stitching.",
      category: "Wearable & Personal Items",
      pricePaise: 199900,
      imageUrl: "/images/mojari.svg"
    },
    {
      sku: "JEWEL-LAC-001",
      name: "Rajasthani Lac Bangles (Set)",
      description: "Bright, festive bangles with a handcrafted lacquer finish.",
      category: "Wearable & Personal Items",
      pricePaise: 79900,
      imageUrl: "/images/bangles.svg"
    },
    {
      sku: "ATTAR-001",
      name: "Traditional Attar Perfume (10ml)",
      description: "Alcohol-free, long-lasting fragrance oil inspired by Indian perfumery.",
      category: "Wearable & Personal Items",
      pricePaise: 89900,
      imageUrl: "/images/attar.svg"
    }
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { sku: p.sku },
      update: { ...p },
      create: { ...p }
    });
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
