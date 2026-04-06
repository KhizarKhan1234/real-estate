import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

import Property from './models/Property.js';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const deleteProperties = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const BATCH_SIZE = 5000;
        let totalDeleted = 0;

        while (true) {
            // Find IDs first to make deletion faster/safer or just use deleteMany with limit if supported (mongo doesn't support limit on deleteMany directly)
            // Actually, deleteMany is atomic. If it times out, it might be due to transaction log size.
            // Better to find N ids and delete them.

            const properties = await Property.find({}, '_id').limit(BATCH_SIZE);

            if (properties.length === 0) {
                console.log('No more properties to delete.');
                break;
            }

            const ids = properties.map(p => p._id);
            const result = await Property.deleteMany({ _id: { $in: ids } });

            totalDeleted += result.deletedCount;
            console.log(`Deleted batch of ${result.deletedCount}. Total deleted: ${totalDeleted}`);

            // Small pause to let DB breathe if needed, though usually not needed for 5k
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        console.log('✅ All properties deleted.');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

deleteProperties();
