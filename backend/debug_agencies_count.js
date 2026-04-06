import mongoose from 'mongoose';
import Agency from './models/Agency.js';
import dotenv from 'dotenv';

dotenv.config();

const checkAgencies = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const sellerId = '697b19379ecfe311c23d2bcb'; // sunairahmed9908@gmail.com

        const agencies = await Agency.find({ ownerId: sellerId });
        console.log(`\nAgencies for seller ${sellerId}:`);
        console.log(`Total count: ${agencies.length}`);

        if (agencies.length > 0) {
            console.log('\nFirst 3 agencies:');
            agencies.slice(0, 3).forEach((agency, index) => {
                console.log(`${index + 1}. ${agency.name} (ID: ${agency._id})`);
            });
        }

        // Also check with countDocuments
        const count = await Agency.countDocuments({ ownerId: sellerId });
        console.log(`\nCount using countDocuments: ${count}`);

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkAgencies();
