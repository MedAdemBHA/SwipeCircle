import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { User } from "./models/user.model";
import { Product } from "./models/product.model";
import { Authenticity } from "./models/authenticity.model";
import { Provenance } from "./models/provenance.model";
import { UserRole, ContentType, Rarity, Condition, ProductStatus, AuthenticityStatus } from "./types/enums";

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seed...");

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || "");
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Authenticity.deleteMany({});
    await Provenance.deleteMany({});
    
    // Clear exchange requests (both old and new)
    try {
      await mongoose.connection.collection('exchangerequests').drop();
    } catch (error) {
      // Collection might not exist, that's okay
    }
    
    console.log("🗑️  Cleared existing data");

    // Create Admin User
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Admin User",
      email: "admin@swipecircle.com",
      password: adminPassword,
      role: UserRole.ADMIN,
      bio: "Platform Administrator",
    });
    console.log("✅ Created admin user (email: admin@swipecircle.com, password: admin123)");

    // Create Regular Users
    const user1Password = await bcrypt.hash("user123", 10);
    const user1 = await User.create({
      name: "John Collector",
      email: "john@example.com",
      password: user1Password,
      role: UserRole.USER,
      bio: "Passionate video game collector",
    });

    const user2Password = await bcrypt.hash("user123", 10);
    const user2 = await User.create({
      name: "Sarah Gamer",
      email: "sarah@example.com",
      password: user2Password,
      role: UserRole.USER,
      bio: "Retro gaming enthusiast",
    });

    console.log("✅ Created 2 regular users");

    // Sample Products
    const products = [
      {
        title: "Cyberpunk 2077 Collector's Edition",
        description: "Ultra rare collector's edition with statue, artbook, steelbook case, and exclusive digital content. Factory sealed, never opened.",
        images: ["https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800"],
        category: "RPG",
        contentType: ContentType.VIDEO_GAME,
        rarity: Rarity.ULTRA_RARE,
        condition: Condition.MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.VIDEO_GAME,
          platform: "PC",
          developer: "CD Projekt Red",
          publisher: "CD Projekt",
          releaseYear: 2020,
          genre: "RPG",
          hasOriginalPackaging: true,
          isSealed: true,
          region: "EU",
        },
        owner: user1._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "The Legend of Zelda: Ocarina of Time - Gold Cartridge",
        description: "Rare gold cartridge version of the classic N64 game. Complete with original box and manual in excellent condition.",
        images: ["https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800"],
        category: "Adventure",
        contentType: ContentType.RETRO_GAME,
        rarity: Rarity.VERY_RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.RETRO_GAME,
          console: "Nintendo 64",
          releaseYear: 1998,
          cartridgeCondition: Condition.EXCELLENT,
          hasBox: true,
          hasManual: true,
          boxArtQuality: Condition.GOOD,
          region: "NTSC",
        },
        owner: user2._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "First Edition Harry Potter and the Philosopher's Stone",
        description: "Extremely rare first edition, first printing of Harry Potter and the Philosopher's Stone. Authenticated and in near-mint condition.",
        images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800"],
        category: "Fantasy",
        contentType: ContentType.BOOK,
        rarity: Rarity.ONE_OF_A_KIND,
        condition: Condition.NEAR_MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.BOOK,
          isbn: "0747532699",
          pages: 223,
          publisher: "Bloomsbury",
          publicationYear: 1997,
          edition: "First Edition, First Printing",
          language: "English",
        },
        owner: admin._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Original PlayStation 1 Console - Net Yaroze Edition",
        description: "Incredibly rare Net Yaroze developer console. Black edition with development tools and documentation. One of only 10,000 units produced.",
        images: ["https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800"],
        category: "Gaming Console",
        contentType: ContentType.COLLECTIBLE,
        rarity: Rarity.ULTRA_RARE,
        condition: Condition.GOOD,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.COLLECTIBLE,
          category: "Gaming Console",
          origin: "Japan",
          manufacturer: "Sony",
          productionYear: 1997,
          serialNumber: "NY-0042",
          edition: "Net Yaroze Developer Edition",
        },
        owner: user1._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Vinyl Record - Pink Floyd The Wall Original Press",
        description: "Original 1979 pressing of Pink Floyd's The Wall. Double LP in excellent condition with original inner sleeves and poster intact.",
        images: ["https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=800"],
        category: "Vinyl Records",
        contentType: ContentType.RARE_MEDIA,
        rarity: Rarity.RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.RARE_MEDIA,
          format: "Vinyl LP",
          artist: "Pink Floyd",
          title: "The Wall",
          releaseYear: 1979,
          label: "Harvest Records",
          catalogNumber: "SHDW 411",
        },
        owner: user2._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Super Mario Bros. 3 - Limited Edition Box Set",
        description: "Limited edition NES box set with game, strategy guide, and exclusive Mario figurine. Released only in select regions.",
        images: ["https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800"],
        category: "Gaming",
        contentType: ContentType.LIMITED_EDITION,
        rarity: Rarity.VERY_RARE,
        condition: Condition.NEAR_MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.LIMITED_EDITION,
          baseProduct: "Super Mario Bros. 3",
          editionName: "Deluxe Box Set",
          editionNumber: "1247/5000",
          totalProduced: 5000,
          releaseYear: 1990,
          specialFeatures: ["Exclusive Figurine", "Strategy Guide", "Certificate of Authenticity"],
        },
        owner: admin._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Pokémon Trading Card - Charizard 1st Edition Shadowless",
        description: "Holy grail of Pokémon cards. 1st Edition Shadowless Charizard from Base Set. PSA Graded 9 Mint. Extremely rare and highly sought after.",
        images: ["https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=800"],
        category: "Trading Cards",
        contentType: ContentType.COLLECTIBLE,
        rarity: Rarity.ONE_OF_A_KIND,
        condition: Condition.MINT,
        availableForExchange: false,
        metadata: {
          contentType: ContentType.COLLECTIBLE,
          category: "Trading Card",
          origin: "USA",
          manufacturer: "Wizards of the Coast",
          productionYear: 1999,
          certificateNumber: "PSA-9-12345678",
          edition: "1st Edition Shadowless",
        },
        owner: user1._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Halo 3 Legendary Edition - Master Chief Helmet",
        description: "Complete Halo 3 Legendary Edition with wearable Master Chief Helmet. All contents included, helmet in pristine condition.",
        images: ["https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800"],
        category: "Gaming",
        contentType: ContentType.SPECIAL_EDITION,
        rarity: Rarity.RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.SPECIAL_EDITION,
          baseProduct: "Halo 3",
          editionName: "Legendary Edition",
          releaseYear: 2007,
          specialFeatures: ["Wearable Master Chief Helmet", "Bonus Disc", "Exclusive Content"],
        },
        owner: user2._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "The Lord of the Rings - First Edition Complete Set",
        description: "Complete first edition set of The Lord of the Rings trilogy. All three volumes in original dust jackets. Exceptional condition.",
        images: ["https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=800"],
        category: "Fantasy",
        contentType: ContentType.BOOK,
        rarity: Rarity.ULTRA_RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.BOOK,
          isbn: "N/A",
          pages: 1200,
          publisher: "Allen & Unwin",
          publicationYear: 1954,
          edition: "First Edition",
          language: "English",
        },
        owner: admin._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Nintendo Game Boy Color - Pokémon Center Limited Edition",
        description: "Rare Pokémon Center exclusive Game Boy Color. Pikachu themed with special artwork. Complete in box with all accessories.",
        images: ["https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800"],
        category: "Handheld Console",
        contentType: ContentType.RETRO_GAME,
        rarity: Rarity.VERY_RARE,
        condition: Condition.NEAR_MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.RETRO_GAME,
          console: "Game Boy Color",
          releaseYear: 1999,
          cartridgeCondition: Condition.MINT,
          hasBox: true,
          hasManual: true,
          boxArtQuality: Condition.EXCELLENT,
          region: "Japan",
        },
        owner: user1._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Star Wars Original Trilogy VHS Box Set - THX Remastered",
        description: "1995 THX Remastered VHS box set of the original Star Wars trilogy. Factory sealed, never opened. Collector's item.",
        images: ["https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800"],
        category: "Movies",
        contentType: ContentType.RARE_MEDIA,
        rarity: Rarity.RARE,
        condition: Condition.MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.RARE_MEDIA,
          format: "VHS",
          artist: "George Lucas",
          title: "Star Wars Original Trilogy",
          releaseYear: 1995,
          label: "20th Century Fox",
          catalogNumber: "THX-1995",
        },
        owner: user2._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Final Fantasy VII - Black Label Original Release",
        description: "Original black label release of Final Fantasy VII for PlayStation. Complete with all 3 discs, manual, and case in excellent condition.",
        images: ["https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800"],
        category: "RPG",
        contentType: ContentType.VIDEO_GAME,
        rarity: Rarity.RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.VIDEO_GAME,
          platform: "PlayStation",
          developer: "Square",
          publisher: "Sony",
          releaseYear: 1997,
          genre: "RPG",
          hasOriginalPackaging: true,
          isSealed: false,
          region: "NTSC",
        },
        owner: admin._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Marvel Comics Amazing Spider-Man #1 CGC Graded",
        description: "Amazing Spider-Man #1 (1963) CGC Graded 7.5. First appearance of J. Jonah Jameson. Classic Silver Age comic.",
        images: ["https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800"],
        category: "Comics",
        contentType: ContentType.COLLECTIBLE,
        rarity: Rarity.ULTRA_RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: false,
        metadata: {
          contentType: ContentType.COLLECTIBLE,
          category: "Comic Book",
          origin: "USA",
          manufacturer: "Marvel Comics",
          productionYear: 1963,
          certificateNumber: "CGC-7.5-98765432",
          edition: "First Printing",
        },
        owner: user1._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "The Beatles - White Album Original Pressing with Poster",
        description: "Original 1968 pressing of The Beatles White Album. Complete with numbered cover, poster, and all four photo inserts.",
        images: ["https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=800"],
        category: "Vinyl Records",
        contentType: ContentType.RARE_MEDIA,
        rarity: Rarity.VERY_RARE,
        condition: Condition.EXCELLENT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.RARE_MEDIA,
          format: "Vinyl LP",
          artist: "The Beatles",
          title: "The Beatles (White Album)",
          releaseYear: 1968,
          label: "Apple Records",
          catalogNumber: "PCS 7067/8",
        },
        owner: user2._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Sega Dreamcast - Limited Edition Seaman Bundle",
        description: "Rare Seaman bundle with limited edition Dreamcast console, microphone, and game. Japanese exclusive release.",
        images: ["https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800"],
        category: "Gaming Console",
        contentType: ContentType.LIMITED_EDITION,
        rarity: Rarity.ULTRA_RARE,
        condition: Condition.GOOD,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.LIMITED_EDITION,
          baseProduct: "Sega Dreamcast",
          editionName: "Seaman Bundle",
          editionNumber: "0523/2000",
          totalProduced: 2000,
          releaseYear: 1999,
          specialFeatures: ["Microphone Peripheral", "Seaman Game", "Special Console Color"],
        },
        owner: admin._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Assassin's Creed Valhalla - Collector's Edition",
        description: "Complete Collector's Edition with Eivor figurine, steelbook, artbook, and soundtrack. Brand new, factory sealed.",
        images: ["https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800"],
        category: "Action-Adventure",
        contentType: ContentType.SPECIAL_EDITION,
        rarity: Rarity.COMMON,
        condition: Condition.MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.SPECIAL_EDITION,
          baseProduct: "Assassin's Creed Valhalla",
          editionName: "Collector's Edition",
          releaseYear: 2020,
          specialFeatures: ["Eivor Figurine", "Steelbook", "Artbook", "Soundtrack"],
        },
        owner: user1._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "1984 by George Orwell - Signed First Edition",
        description: "Extremely rare signed first edition of 1984. Author signature authenticated. One of the most important books of the 20th century.",
        images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800"],
        category: "Dystopian Fiction",
        contentType: ContentType.BOOK,
        rarity: Rarity.ONE_OF_A_KIND,
        condition: Condition.GOOD,
        availableForExchange: false,
        metadata: {
          contentType: ContentType.BOOK,
          isbn: "N/A",
          pages: 328,
          publisher: "Secker & Warburg",
          publicationYear: 1949,
          edition: "First Edition - Signed",
          language: "English",
        },
        owner: user2._id,
        status: ProductStatus.AVAILABLE,
      },
      {
        title: "Xbox Series X - Halo Infinite Limited Edition Console",
        description: "Limited edition Xbox Series X with Halo Infinite themed design. Includes custom controller and exclusive in-game content.",
        images: ["https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800"],
        category: "Gaming Console",
        contentType: ContentType.LIMITED_EDITION,
        rarity: Rarity.RARE,
        condition: Condition.MINT,
        availableForExchange: true,
        metadata: {
          contentType: ContentType.LIMITED_EDITION,
          baseProduct: "Xbox Series X",
          editionName: "Halo Infinite Limited Edition",
          editionNumber: "4891/10000",
          totalProduced: 10000,
          releaseYear: 2021,
          specialFeatures: ["Custom Console Design", "Elite Controller", "Digital Game Code"],
        },
        owner: admin._id,
        status: ProductStatus.AVAILABLE,
      },
    ];

    // Create products
    const createdProducts = [];
    for (const productData of products) {
      const product = await Product.create(productData);
      createdProducts.push(product);

      // Add to user's products array
      await User.findByIdAndUpdate(productData.owner, {
        $push: { products: product._id },
      });

      // Create authenticity record
      await Authenticity.create({
        product: product._id,
        status: productData.rarity === Rarity.ONE_OF_A_KIND || productData.rarity === Rarity.ULTRA_RARE
          ? AuthenticityStatus.VERIFIED
          : AuthenticityStatus.UNVERIFIED,
      });

      // Create provenance record
      const owner = await User.findById(productData.owner);
      await Provenance.create({
        product: product._id,
        history: [
          {
            owner: productData.owner,
            ownerName: owner?.name || "Unknown",
            acquiredDate: new Date(),
          },
        ],
      });
    }

    console.log(`✅ Created ${createdProducts.length} products`);

    // Add some products to wishlists
    await User.findByIdAndUpdate(user1._id, {
      $push: { wishlist: createdProducts[2]._id }, // Harry Potter book
    });
    await User.findByIdAndUpdate(user2._id, {
      $push: { wishlist: createdProducts[0]._id }, // Cyberpunk
    });

    console.log("✅ Added items to wishlists");

    console.log("\n🎉 Database seeded successfully!");
    console.log("\n📝 Login Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("👑 ADMIN:");
    console.log("   Email: admin@swipecircle.com");
    console.log("   Password: admin123");
    console.log("\n👤 USER 1:");
    console.log("   Email: john@example.com");
    console.log("   Password: user123");
    console.log("\n👤 USER 2:");
    console.log("   Email: sarah@example.com");
    console.log("   Password: user123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
