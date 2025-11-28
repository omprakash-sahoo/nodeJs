const { MongoClient } = require("mongodb");
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
// omsahoo
// zJQPkO6AyDy1YKLO;
const url =
  "mongodb+srv://omsahoo:zJQPkO6AyDy1YKLO@mynode.yghkohf.mongodb.net/";
const client = new MongoClient(url);

// Database Name
const dbName = "NamasteNodeJs";

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log("Connected successfully to server");
  const db = client.db(dbName);
  const collection = db.collection("User");

  const data = {
    first_name: "Smriti",
    last_name: "Mandhana",
    city: "Mumbai",
    mobile: "9776080807",
  };
  //   const insertResult = await collection.insertOne(data);
  //   console.log(insertResult);
  //   const updateResult = await collection.updateMany(
  //     { first_name: "Smriti" },
  //     { $set: { first_name: "Virat" } }
  //   );
  //   console.log("Updated documents =>", updateResult);

  //   const deleteResult = await collection.deleteMany({ first_name: "Virat" });
  //   console.log("Deleted documents =>", deleteResult);
  //   const indexName = await collection.createIndex({ first_name: 1 });
  //   console.log("index name =", indexName);

  const findResult = await collection.find({}).toArray();
  console.log("Found documents =>", findResult);

  //   const insertResult = await collection.insertMany([
  //     { a: 1 },
  //     { a: 2 },
  //     { a: 3 },
  //   ]);
  //   console.log("Inserted documents =>", insertResult);

  // the following code examples can be pasted here...

  return "done.";
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
