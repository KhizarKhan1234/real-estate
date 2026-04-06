
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import seller from './models/seller.js';
import Agency from './models/Agency.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const checkseller = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const email = 'sunairahmed9908@gmail.com';
        const seller = await seller.findOne({ email });

        if (!seller) {
            console.log('seller not found:', email);
        } else {
            console.log('seller found:');
            console.log('ID:', seller._id);
            console.log('Name:', seller.name);
            console.log('Role:', seller.role);

            const count = await Agency.countDocuments({ ownerId: seller._id });
            console.log(`Agencies count for this seller: ${count}`);
        }

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkseller();

