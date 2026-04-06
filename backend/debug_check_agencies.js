import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Agency from './models/Agency.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const run = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        const agencies = await Agency.find({});
        console.log(JSON.stringify(agencies, null, 2));
        await mongoose.connection.close();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

run();
