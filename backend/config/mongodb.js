import mongoose from 'mongoose';
import dns from 'node:dns';

const connectDB = async () => {
    const dnsServers = process.env.MONGODB_DNS_SERVERS
        ?.split(',')
        .map(server => server.trim())
        .filter(Boolean);

    dns.setServers(dnsServers?.length ? dnsServers : ['1.1.1.1', '8.8.8.8']);

    const mongoUri = process.env.MONGODB_URI?.trim().replace(/^["']|["']$/g, '');
    if (!mongoUri) {
        throw new Error('MONGODB_URI is missing. Add it to backend/.env.');
    }

    mongoose.connection.on('connected', () => {
        console.log('DB Connected');
    });

    await mongoose.connect(mongoUri, { dbName: 'e-commerce' });
};

export default connectDB;
