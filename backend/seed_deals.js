import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Deal from './models/Deal.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedDeals = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // seller requested:
        // 1. 1 property - 300rs (Standard)
        // 2. 1 property - 700rs (Titanium)
        // 3. 2 properties - 550rs (Standard)
        // 4. 2 properties - 1300rs (Titanium)
        // 5. 3 properties - 750rs (Standard)
        // 6. 3 properties - 1800rs (Titanium)
        // 7. 5 properties - 1000rs (Standard)
        // 8. 5 properties - 2800rs (Titanium)
        // 9. 10 properties - 1800rs (Standard)
        // 10. 10 properties - 5000rs (Titanium)

        const standardDesc = "simple property mai (property shows on standard property pages)";
        const titaniumDesc = "titanium property(property shows on home page )";

        const deals = [
            // 1 Property
            { name: '1 Property Standard', price: 300, propertyLimit: 1, durationDays: 30, planType: 'standard', description: standardDesc },
            { name: '1 Property Titanium', price: 700, propertyLimit: 1, durationDays: 30, planType: 'featured', description: titaniumDesc },

            // 2 Properties
            { name: '2 Properties Standard', price: 550, propertyLimit: 2, durationDays: 30, planType: 'standard', description: standardDesc },
            { name: '2 Properties Titanium', price: 1300, propertyLimit: 2, durationDays: 30, planType: 'featured', description: titaniumDesc },

            // 3 Properties
            { name: '3 Properties Standard', price: 750, propertyLimit: 3, durationDays: 30, planType: 'standard', description: standardDesc },
            { name: '3 Properties Titanium', price: 1800, propertyLimit: 3, durationDays: 30, planType: 'featured', description: titaniumDesc },

            // 5 Properties
            { name: '5 Properties Standard', price: 1000, propertyLimit: 5, durationDays: 30, planType: 'standard', description: standardDesc },
            { name: '5 Properties Titanium', price: 2800, propertyLimit: 5, durationDays: 30, planType: 'featured', description: titaniumDesc },

            // 10 Properties
            { name: '10 Properties Standard', price: 1800, propertyLimit: 10, durationDays: 30, planType: 'standard', description: standardDesc },
            { name: '10 Properties Titanium', price: 5000, propertyLimit: 10, durationDays: 30, planType: 'featured', description: titaniumDesc }
        ];

        await Deal.deleteMany({});
        console.log('Cleared existing deal plans.');

        const result = await Deal.insertMany(deals);
        console.log(`✅ Successfully added ${result.length} property deals.`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding deals:', error);
        process.exit(1);
    }
};

seedDeals();

