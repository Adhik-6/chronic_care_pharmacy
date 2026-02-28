import { MongoClient, MongoClientOptions } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const MONGODB_DB = process.env.MONGODB_DB || 'chronicare';

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable');
}

// In development, use a global variable to preserve the client across hot reloads
declare global {
    // eslint-disable-next-line no-var
    var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

const options: MongoClientOptions = {};

if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
        client = new MongoClient(MONGODB_URI, options);
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
} else {
    client = new MongoClient(MONGODB_URI, options);
    clientPromise = client.connect();
}

export async function getDb() {
    const mongoClient = await clientPromise;
    return mongoClient.db(MONGODB_DB);
}

// Collection name exactly as in DB (note: "prescrptions" - typo preserved)
export const PRESCRIPTIONS_COLLECTION = 'prescrptions';

export default clientPromise;
