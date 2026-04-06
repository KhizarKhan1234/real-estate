import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Deal from './models/Deal.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const checkDeals = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const deals = await Deal.find({}).sort({ propertyLimit: 1, price: 1 });

        console.log(`Found ${deals.length} property deals:`);
        deals.forEach(d => {
            console.log(`- ${d.name}: Rs ${d.price} (${d.propertyLimit} props, ${d.planType})`);
        });

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error checking deals:', error);
        process.exit(1);
    }
};

checkDeals();
