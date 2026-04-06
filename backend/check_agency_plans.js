import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import FeaturedPlan from './models/FeaturedPlan.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const checkAgencyPlans = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const plans = await FeaturedPlan.find({});

        console.log(`Found ${plans.length} agency plans:`);
        plans.forEach(p => {
            console.log(`- ${p.name}: Rs ${p.price} (${p.description})`);
        });

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error checking agency plans:', error);
        process.exit(1);
    }
};

checkAgencyPlans();
