import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Agency from './models/Agency.js';
import Location from './models/Location.js';
import Seller from './models/Seller.js';
import seller from './models/seller.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedAgencies = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const email = 'sunairahmed9908@gmail.com';
        const passwordPlain = 'sunair123';
        const name = 'Sunair Ahmed';
        const phone = '03001234567';

        // 1. Find or Create seller
        let seller = await seller.findOne({ email });
        if (!seller) {
            console.log('seller not found, creating...');
            seller = new seller({
                name,
                email,
                phone,
                role: 'seller', // or 'admin' if needed, but 'seller' is safer for general seller
                isVerified: true,
                password: passwordPlain // Pre-save hook will hash this
            });
            await seller.save();
            console.log('✅ seller created:', seller._id);
        } else {
            console.log('ℹ️ seller already exists:', seller._id);
            // Optional: Update password if needed? Assuming it matches.
        }

        // 2. Find or Create Seller (SYNCED ID)
        let seller = await Seller.findById(seller._id);
        if (!seller) {
            // Check if seller exists with email but different ID (shouldn't happen if logic is strict, but good to check)
            const sellerByEmail = await Seller.findOne({ email });
            if (sellerByEmail) {
                console.log('⚠️ Seller exists with same email but different ID. Using that seller ID for consistency with email.');
                seller = sellerByEmail;
            } else {
                console.log('Seller profile not found, creating with same ID as seller...');
                seller = await Seller.create({
                    _id: seller._id, // FORCE SAME ID
                    name,
                    email,
                    phone,
                    isActive: true
                });
                console.log('✅ Seller profile created:', seller._id);
            }
        } else {
            console.log('ℹ️ Seller profile already exists:', seller._id);
        }

        const ownerId = seller._id; // Use seller ID (which acts as Seller ID usually)

        // 3. Get Cities
        const cities = await Location.find({ type: 'city' });
        if (cities.length === 0) {
            console.log('⚠️ No cities found.');
            process.exit(1);
        }
        console.log(`Found ${cities.length} cities.`);

        // 4. Create Agencies
        const agenciesToInsert = [];
        const placeholderLogo = "https://via.placeholder.com/150?text=Agency+Logo";
        const placeholderCover = "https://via.placeholder.com/800x400?text=Agency+Office";

        for (const city of cities) {
            for (let i = 1; i <= 10; i++) {
                agenciesToInsert.push({
                    ownerId: ownerId,
                    name: `${city.name} Premium Agency ${i}`,
                    city: city.name,
                    phone: `03${Math.floor(Math.random() * 90) + 10}-123456${i}`,
                    email: `contact.${city.name.replace(/\s+/g, '').toLowerCase()}${i}@example.com`,
                    description: `This is a prime agency in ${city.name}, managed by ${name}. We verify all listings.`,
                    status: 'active',
                    logo: placeholderLogo,
                    image: placeholderCover,
                    isFeatured: i % 5 === 0, // Make every 5th one featured
                    isTitanium: i % 10 === 0 // Make every 10th one titanium
                });
            }
        }

        if (agenciesToInsert.length > 0) {
            const result = await Agency.insertMany(agenciesToInsert);
            console.log(`✅ Successfully created ${result.length} agencies for seller ${email}.`);
        }

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding agencies:', error);
        process.exit(1);
    }
};

seedAgencies();

