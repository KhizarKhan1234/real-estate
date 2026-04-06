import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import ProjectPlan from './models/ProjectPlan.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedProjectPlans = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // seller requested:
        // 1. 1 Project Standard - 5000 rs
        // 2. 1 Project Titanium - 7500 rs
        // 3. 2 Project Standard - 8000 rs
        // 4. 2 Project Titanium - 12000 rs
        // 5. 5 Project Standard - 12000 rs
        // 6. 5 Project Titanium - 16000 rs

        const standardDesc = "our team will collect your project images and marketing through our platform project shows on project page";
        const titaniumDesc = "our team will collect your project images and marketing through our platform project shows on Home And project page";

        // Assuming 30 days duration as default since not specified, or maybe 90? 
        // Projects usually last longer. I'll stick to 30 for consistency or maybe 30 is too short?
        // Let's use 30 as a placeholder or maybe 180 (6 months)?
        // seller didn't specify. I'll use 30 to be safe/standard monthly.
        const duration = 30;

        const plans = [
            // 1 Project
            { name: '1 Project Standard', price: 5000, projectLimit: 1, durationInDays: duration, planType: 'standard', description: standardDesc },
            { name: '1 Project Titanium', price: 7500, projectLimit: 1, durationInDays: duration, planType: 'titanium', description: titaniumDesc },

            // 2 Projects
            { name: '2 Project Standard', price: 8000, projectLimit: 2, durationInDays: duration, planType: 'standard', description: standardDesc },
            { name: '2 Project Titanium', price: 12000, projectLimit: 2, durationInDays: duration, planType: 'titanium', description: titaniumDesc },

            // 5 Projects
            { name: '5 Project Standard', price: 12000, projectLimit: 5, durationInDays: duration, planType: 'standard', description: standardDesc },
            { name: '5 Project Titanium', price: 16000, projectLimit: 5, durationInDays: duration, planType: 'titanium', description: titaniumDesc }
        ];

        await ProjectPlan.deleteMany({});
        console.log('Cleared existing project plans.');

        const result = await ProjectPlan.insertMany(plans);
        console.log(`✅ Successfully added ${result.length} project plans.`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding project plans:', error);
        process.exit(1);
    }
};

seedProjectPlans();

