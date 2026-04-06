import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Agency from './models/Agency.js';
import Location from './models/Location.js';
import Seller from './models/Seller.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedAgencies = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // 1. Get all cities
        // Try finding types 'city' first. If empty, maybe try finding distinct 'city' string from properties or similar if available?
        // But Location model is the standard.
        const cities = await Location.find({ type: 'city' });

        if (cities.length === 0) {
            console.log('⚠️ No cities found in Location collection.');
            // Fallback: Check if there are any locations at all, maybe type is capitalized?
            const allLocs = await Location.find({});
            if (allLocs.length > 0) {
                console.log(`Found ${allLocs.length} locations total. Checking types:`, [...new Set(allLocs.map(l => l.type))]);
            }
            await mongoose.connection.close();
            process.exit(0);
        }

        console.log(`Found ${cities.length} cities.`);

        // 2. Get or Create a Seller to own these agencies
        let owner = await Seller.findOne({ email: 'system_seeder@example.com' });
        if (!owner) {
            owner = await Seller.create({
                name: 'System Seeder',
                email: 'system_seeder@example.com',
                phone: '0000000000',
                isActive: true
            });
            console.log('Created System Seeder seller.');
        } else {
            console.log('Using existing System Seeder seller.');
        }

        // 3. Create 10 agencies for each city
        const agenciesToInsert = [];

        for (const city of cities) {
            for (let i = 1; i <= 10; i++) {
                agenciesToInsert.push({
                    ownerId: owner._id,
                    name: `${city.name} Agency ${i}`,
                    city: city.name,
                    phone: `0300-000000${i}`,
                    email: `agency_${city.name.replace(/\s+/g, '').toLowerCase()}_${i}@example.com`,
                    description: `This is a seeded agency number ${i} for ${city.name}. We deal in all kinds of properties in ${city.name}.`,
                    status: 'active', // Making them active by default as per "sab information dalaingi" implication
                    logo: 'https://via.placeholder.com/150', // Placeholder logo
                    image: 'https://via.placeholder.com/800x400' // Placeholder cover
                });
            }
        }

        if (agenciesToInsert.length > 0) {
            // Optional: delete existing seeded agencies? seller said "agency create karo", not delete old. 
            // But to avoid duplicates if run multiple times, maybe check?
            // For now, I'll just insert.
            const result = await Agency.insertMany(agenciesToInsert);
            console.log(`✅ Successfully created ${result.length} agencies across ${cities.length} cities.`);
        } else {
            console.log('No agencies to insert.');
        }

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding agencies:', error);
        process.exit(1);
    }
};

seedAgencies();

