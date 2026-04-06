
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import seller from './models/seller.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const setSeller = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const email = 'sunairahmed9908@gmail.com';
        const seller = await seller.findOne({ email });

        if (!seller) {
            console.log('seller not found:', email);
        } else {
            console.log(`seller found. Current role: ${seller.role}`);
            seller.role = 'seller';
            await seller.save();
            console.log(`seller role updated to: ${seller.role}`);
        }

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

setSeller();

