import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import BannerPlan from './models/BannerPlan.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedPlans = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing plans if necessary? seller asked to "banwao" (make), implying fresh or add.
        // Since we just cleared everything, it's fresh.

        const plans = [
            {
                name: '1 Month Banner Deal',
                price: 5000,
                durationInDays: 30, // 1 month
                description: 'Banner advertisement for 1 month duration.',
                isActive: true
            },
            {
                name: '2 Month Banner Deal',
                price: 8000,
                durationInDays: 60, // 2 months
                description: 'Banner advertisement for 2 months duration.',
                isActive: true
            },
            {
                name: '3 Month Banner Deal',
                price: 11000,
                durationInDays: 90, // 3 months
                description: 'Banner advertisement for 3 months duration.',
                isActive: true
            },
            {
                name: '4 Month Banner Deal',
                price: 13000,
                durationInDays: 120, // 4 months
                description: 'Banner advertisement for 4 months duration.',
                isActive: true
            },
            {
                name: '5 Month Banner Deal',
                price: 15000,
                durationInDays: 150, // 5 months
                description: 'Banner advertisement for 5 months duration.',
                isActive: true
            }
        ];

        await BannerPlan.deleteMany({}); // Ensure clean start for these specific plans
        console.log('Cleared existing banner plans.');

        const result = await BannerPlan.insertMany(plans);
        console.log(`✅ Successfully added ${result.length} banner plans.`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding plans:', error);
        process.exit(1);
    }
};

seedPlans();

