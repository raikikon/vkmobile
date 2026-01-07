/**
 * Seed phone brands & models using Vercel phone-specs API
 * Run: node scripts/seed-brands-models.js
 */

const mongoose = require("mongoose");
const axios = require("axios");

/* =========================
   MONGODB
========================= */
const MONGO_URI =
  "mongodb+srv://raikikon:Vkmobile22@entangle.r12kxvw.mongodb.net/entangle";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error("❌ Mongo error:", err);
    process.exit(1);
  });

/* =========================
   SCHEMAS
========================= */
const BrandSchema = new mongoose.Schema({
  name: { type: String, unique: true }
});

const ModelSchema = new mongoose.Schema({
  name: String,
  brandId: mongoose.Schema.Types.ObjectId
});

const Brand = mongoose.model("Brand", BrandSchema);
const Model = mongoose.model("Model", ModelSchema);

/* =========================
   AXIOS INSTANCE
========================= */
const api = axios.create({
  baseURL:
    "https://phone-specs-g57ftrc7l-azharimms-projects.vercel.app",
  timeout: 20000
});

/* =========================
   MAIN SEED FUNCTION
========================= */
async function seed() {
  try {
    console.log("🌐 Fetching brands...");
    const brandRes = await api.get("/brands");

    const brands = brandRes.data?.data;
    if (!Array.isArray(brands)) {
      throw new Error("Brand data is not an array");
    }

    console.log(`📦 ${brands.length} brands fetched`);

    for (const b of brands) {
      const brandName = b.brand_name;
      const brandSlug = b.brand_slug;

      console.log(`\n➡ Brand: ${brandName}`);

      // Insert brand if not exists
      let brand = await Brand.findOne({ name: brandName });
      if (!brand) {
        brand = await Brand.create({ name: brandName });
        console.log("   ➕ Brand inserted");
      } else {
        console.log("   ✔ Brand exists");
      }

      try {
        console.log(`   🌐 Fetching models...`);
        const modelRes = await api.get(`/brands/${brandSlug}`);

        const phones = modelRes.data?.data?.phones || [];
        console.log(`   📱 ${phones.length} models found`);

        for (const p of phones) {
          if (!p.phone_name) continue;

          const exists = await Model.findOne({
            name: p.phone_name,
            brandId: brand._id
          });

          if (!exists) {
            await Model.create({
              name: p.phone_name,
              brandId: brand._id
            });
          }
        }
      } catch (err) {
        console.log(
          `   ⚠ Failed to fetch models for ${brandName}`
        );
      }
    }

    console.log("\n🎉 SEEDING COMPLETED SUCCESSFULLY");
    process.exit(0);
  } catch (err) {
    console.error("\n❌ SEED ERROR:", err.message);
    process.exit(1);
  }
}

seed();
