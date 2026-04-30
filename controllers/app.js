const { MongoClient } = require('mongodb');
const uri = "your_mongodb_connection_string";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const database = client.db('your_database');
    const collection = database.collection('your_collection');

    // Data to add
    const doc = { name: "Example", type: "Data" };

    const result = await collection.insertOne(doc);
    console.log(`New document created with _id: ${result.insertedId}`);
  } finally {
    await client.close();
  }
}
run().catch(console.dir);
