import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Agency from './models/Agency.js';
import Deal from './models/Deal.js';
import AdDeal from './models/AdDeal.js';
import BannerAd from './models/BannerAd.js';
import Banner from './models/Banner.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const deleteSmall = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const banners = await Banner.deleteMany({});
        console.log(`Deleted ${banners.deletedCount} Banners.`);

        const agencies = await Agency.deleteMany({});
        console.log(`Deleted ${agencies.deletedCount} Agencies.`);

        const deals = await Deal.deleteMany({});
        console.log(`Deleted ${deals.deletedCount} Deals.`);

        const adDeals = await AdDeal.deleteMany({});
        console.log(`Deleted ${adDeals.deletedCount} AdDeals.`);

        const bannerAds = await BannerAd.deleteMany({});
        console.log(`Deleted ${bannerAds.deletedCount} BannerAds.`);

        console.log('✅ Small collections deleted.');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

deleteSmall();
