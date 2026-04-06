import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Agency from './models/Agency.js';
import Property from './models/Property.js';
import Deal from './models/Deal.js';
import Banner from './models/Banner.js';
import AdDeal from './models/AdDeal.js';
import BannerAd from './models/BannerAd.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const checkData = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const properties = await Property.countDocuments();
        console.log(`Properties: ${properties}`);

        const agencies = await Agency.countDocuments();
        console.log(`Agencies: ${agencies}`);

        const deals = await Deal.countDocuments();
        console.log(`Deals: ${deals}`);

        const banners = await Banner.countDocuments();
        console.log(`Banners: ${banners}`);

        const adDeals = await AdDeal.countDocuments();
        console.log(`AdDeals: ${adDeals}`);

        const bannerAds = await BannerAd.countDocuments();
        console.log(`BannerAds: ${bannerAds}`);

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error checking data:', error);
        process.exit(1);
    }
};

checkData();
