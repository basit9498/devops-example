const mongoose = require("mongoose");
const dbConnection = () => {
  return new Promise((resolve, reject) => {
    // MongoDB Connection
    //process.env.DBURL for local
    //"mongodb://host.docker.internal:27017/taskmanager" for outside container
    // communication with container mongodb://admin:admin@172.17.0.4:27017/taskmanager?authSource=admin
    //using network mongoDB (docker container name)

    mongoose
      .connect(process.env.DBURL)
      .then(() => resolve(console.log("MongoDB connected")))
      .catch((err) =>
        reject(console.error("Could not connect to MongoDB:", err))
      );
  });
};

module.exports = { dbConnection };
