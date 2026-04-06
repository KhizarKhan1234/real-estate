import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Agency from './models/Agency.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const deleteAgencies = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const result = await Agency.deleteMany({});
        console.log(`✅ Successfully deleted ${result.deletedCount} agencies.`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error deleting agencies:', error);
        process.exit(1);
    }
};

deleteAgencies();
