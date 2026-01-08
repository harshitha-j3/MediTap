import mongoose from "mongoose";

const connectDB = async () => {

    mongoose.connection.on('connected', () => console.log("Database Connected"))
    await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`)

}

export default connectDB;


// 23/oct edited

// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     // Connect to MongoDB
//     await mongoose.connect(process.env.MONGODB_URI, {
//       dbName: "prescripto",            // set database name separately
//       useNewUrlParser: true,
//       useUnifiedTopology: true
//     });

//     mongoose.connection.on("connected", () => console.log("✅ Database Connected"));
//   } catch (error) {
//     console.error("❌ MongoDB connection error:", error);
//   }
// };

// export default connectDB;
