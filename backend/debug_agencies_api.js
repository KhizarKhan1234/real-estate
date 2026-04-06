
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const debugApi = async () => {
    try {
        // 1. Login
        console.log('Attempting login...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'sunairahmed9908@gmail.com',
            password: 'sunair123'
        });

        const token = loginRes.data.token;
        console.log('Login successful. Token obtained.');
        console.log('seller ID from login:', loginRes.data._id);

        // 2. Fetch Agencies
        console.log('Fetching agencies...');
        const config = {
            headers: { Authorization: `Bearer ${token}` },
            params: { page: 1, limit: 20 }
        };

        const agencyRes = await axios.get(`${API_URL}/agencies/my-agencies`, config);

        console.log('--- API Response ---');

        if (Array.isArray(agencyRes.data)) {
            console.log('Response is an ARRAY (Old Format).');
            console.log('Agencies count:', agencyRes.data.length);
            if (agencyRes.data.length > 0) {
                console.log('Sample Agency:', agencyRes.data[0].name);
            }
        } else {
            console.log('Response is an OBJECT (New Format).');
            console.log('Total Agencies:', agencyRes.data.total);
            console.log('Page:', agencyRes.data.page);
            if (agencyRes.data.agencies) {
                console.log('Agencies in this page:', agencyRes.data.agencies.length);
            }
        }

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
};

debugApi();

