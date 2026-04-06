import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import ProjectPlan from './models/ProjectPlan.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const checkProjectPlans = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const plans = await ProjectPlan.find({}).sort({ projectLimit: 1, price: 1 });

        console.log(`Found ${plans.length} project plans:`);
        plans.forEach(p => {
            console.log(`- ${p.name}: Rs ${p.price} (${p.projectLimit} projects, ${p.planType})`);
        });

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error checking project plans:', error);
        process.exit(1);
    }
};

checkProjectPlans();
