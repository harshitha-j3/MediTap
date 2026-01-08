// import express from "express"
// import cors from 'cors'
// import 'dotenv/config'
// import connectDB from "./config/mongodb.js"
// import connectCloudinary from "./config/cloudinary.js"
// import userRouter from "./routes/userRoute.js"
// import doctorRouter from "./routes/doctorRoute.js"
// import adminRouter from "./routes/adminRoute.js"

// // app config
// const app = express()
// const port = process.env.PORT || 4000
// connectDB()
// connectCloudinary()

// // middlewares
// app.use(express.json())
// app.use(cors({
//   origin: 'http://localhost:5173', // Change to your frontend URL
//   credentials: true
// }))


// // api endpoints
// app.use("/api/user", userRouter)
// app.use("/api/admin", adminRouter)
// app.use("/api/doctor", doctorRouter)

// app.get("/", (req, res) => {
//   res.send("API Working")
// });

// app.listen(port, () => console.log(`Server started on PORT:${port}`))





// import express from "express";
// import cors from "cors";
// import 'dotenv/config';
// import connectDB from "./config/mongodb.js";
// import connectCloudinary from "./config/cloudinary.js";
// import userRouter from "./routes/userRoute.js";
// import doctorRouter from "./routes/doctorRoute.js";
// import adminRouter from "./routes/adminRoute.js";

// const app = express();
// const port = process.env.PORT || 4000;

// connectDB();
// connectCloudinary();

// app.use(express.json());

// // ✅ Update CORS
// app.use(cors({
//   origin: ['http://localhost:5173', 'http://localhost:5174'], // allow both frontends
//   credentials: true,
//   allowedHeaders: ['Content-Type', 'Authorization', 'atoken'], // allow your custom header
// }));

// // API endpoints
// app.use("/api/user", userRouter);
// app.use("/api/admin", adminRouter);
// app.use("/api/doctor", doctorRouter);

// app.get("/", (req, res) => res.send("API Working"));

// app.listen(port, () => console.log(`Server started on PORT:${port}`));




import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import adminRouter from "./routes/adminRoute.js";

const app = express();
const port = process.env.PORT || 4000;

console.log("JWT Secret currently in use:", process.env.JWT_SECRET);


// Connect
connectDB();
connectCloudinary();

// ✅ FIXED CORS
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization", "token", "aToken", "dToken"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));

app.use(express.json());

// Routes
app.use("/api/user", userRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => console.log(`✅ Server started on PORT: ${port}`));
