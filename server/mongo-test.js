
require("dotenv").config();

const mongoose = require("mongoose");

async function testMongoDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MONGODB CONNECTED");
  } catch (error) {
    console.log("ERROR:", error.name, error.message);

    if (error.reason?.servers) {
      for (const [host, server] of error.reason.servers) {
        console.log(
          host,
          "TYPE:", server.type,
          "ERROR:", server.error?.name,
          server.error?.message
        );
      }
    }
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

testMongoDB();
