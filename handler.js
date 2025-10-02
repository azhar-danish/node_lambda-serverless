const {MongoClient, ObjectId } = require("mongodb");
let cachedClient = null;
const uri = process.env.MONGO_URI;

async function connectToDatabase (uri) {
  if(!cachedClient){
     const client = new MongoClient(uri);
     await client.connect();
     cachedClient = client;
  }
  return cachedClient.db('ecommerce');
}
exports.testConnection = async () => {
  // const uri = process.env.MONGO_URI;

  try {
    const db = await connectToDatabase(uri);
    const collections = await db.listCollections().toArray();

    return {
      statusCode:200,
      body:JSON.stringify({
        message: "Connected to the database successfully",
        collections: collections.map((val)=>val.name), 
      })
    };
  } catch (error) {
      return {
        statusCode : 400,
        body: JSON.stringify({message:"Database Connection failed",error: error.message})
      };
  }
}