import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import FeaturedPlan from './models/FeaturedPlan.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedAgencyPlans = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // seller requested:
        // 1. Featured Agency - 1500rs
        // 2. Titanium Agency - 2500rs - description: "shows on home page"
        // And delete old ones ("poorani delete kardo")

        const plans = [
            {
                name: 'Featured Agency',
                price: 1500,
                durationInDays: 30, // Assuming 30 days as not specified, defaulting to standard month
                description: 'Featured agency listing.',
                isActive: true
            },
            {
                name: 'Titanium Agency',
                price: 2500,
                durationInDays: 30, // Assuming 30 days
                description: 'Titanium agencies shows on home page.',
                isActive: true
            }
        ];

        await FeaturedPlan.deleteMany({});
        console.log('Cleared existing agency plans.');

        const result = await FeaturedPlan.insertMany(plans);
        console.log(`✅ Successfully added ${result.length} agency plans.`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding agency plans:', error);
        process.exit(1);
    }
};

seedAgencyPlans();

