import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Convert import.meta.url to __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.resolve(__dirname, '.env') });

import Agency from './models/Agency.js';
import Property from './models/Property.js';
import Deal from './models/Deal.js';
import Banner from './models/Banner.js';
import AdDeal from './models/AdDeal.js';
import BannerAd from './models/BannerAd.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('❌ MONGODB_URI is not defined in .env file');
    process.exit(1);
}

const deleteData = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // 1. Delete Properties
        const properties = await Property.deleteMany({});
        console.log(`Deleted ${properties.deletedCount} properties.`);

        // 2. Delete Agencies
        const agencies = await Agency.deleteMany({});
        console.log(`Deleted ${agencies.deletedCount} agencies.`);

        // 3. Delete Deals
        const deals = await Deal.deleteMany({});
        console.log(`Deleted ${deals.deletedCount} deals.`);

        // 4. Delete Banners
        const banners = await Banner.deleteMany({});
        console.log(`Deleted ${banners.deletedCount} banners.`);

        // 5. Delete Deal Agencies (AdDeal?)
        // "agencies deal" might refer to AdDeal or BannerAd. 
        // Given "Deal Agencies" and "Deal Banner", let's clear both AdDeal and BannerAd to be safe as they seem related to advertising deals.
        const adDeals = await AdDeal.deleteMany({});
        console.log(`Deleted ${adDeals.deletedCount} AdDeals.`);

        // 6. Delete Deal Banner (BannerAd?)
        const bannerAds = await BannerAd.deleteMany({});
        console.log(`Deleted ${bannerAds.deletedCount} BannerAds.`);

        console.log('✅ All requested data deleted successfully.');

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error deleting data:', error);
        process.exit(1);
    }
};

deleteData();
