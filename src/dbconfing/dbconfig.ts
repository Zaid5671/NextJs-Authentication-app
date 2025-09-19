import mongoose from "mongoose";
//connect needs to come in all the place in the API/api call
export async function connect() {
  try {
    mongoose.connect(process.env.MONGO_URL!); // ! tells ts that i will take care of it
    const connection = mongoose.connection;
    connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });
    connection.on("error", (err) => {
      console.log(
        "MongoDB connection error. Please Make sure MongoDB is running" + err
      );
      process.exit();
    });
  } catch (error) {
    console.log("Something went wrong");
    console.log(error);
  }
}
