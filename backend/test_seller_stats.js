import axios from 'axios';

const testSellerStats = async () => {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'sunairahmed9908@gmail.com',
            password: 'sunair123'
        });

        const token = loginRes.data.token;
        console.log('Login successful!\n');

        // 2. Fetch seller stats
        console.log('Fetching seller stats...');
        const statsRes = await axios.get('http://localhost:5000/api/properties/seller/stats', {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log('\n--- Seller Stats Response ---');
        console.log('Properties:', statsRes.data.properties);
        console.log('Agencies:', statsRes.data.agencies);
        console.log('Active Listings:', statsRes.data.activeListings);
        console.log('Inactive Listings:', statsRes.data.inactiveListings);
        console.log('\nFull Response:', JSON.stringify(statsRes.data, null, 2));

    } catch (error) {
        console.error('Error:', error.response?.data || error.message);
    }
};

testSellerStats();
