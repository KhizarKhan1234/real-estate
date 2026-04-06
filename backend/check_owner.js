
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Agency from './models/Agency.js';
import seller from './models/seller.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const checkOwner = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const email = 'sunairahmed9908@gmail.com';
        const seller = await seller.findOne({ email });

        if (!seller) {
            console.log('seller not found:', email);
        } else {
            console.log('seller found:', seller._id, seller.name);
            const count = await Agency.countDocuments({ ownerId: seller._id });
            console.log(`Agencies found for owner ${seller._id}: ${count}`);

            if (count > 0) {
                const sample = await Agency.findOne({ ownerId: seller._id });
                console.log('Sample agency:', sample.name, sample.ownerId);
            }
        }

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkOwner();

