import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";


dotenv.config();

const app = express();
const port = process.env.PORT || 5500;

 const connectDB = async () => {
  try {
   await mongoose.connect(process.env.MONGO_URL);
   console.log("----------dartabase is connected----------")
  } catch (error) {
    console.log(error);
    
  }
 };

app.use(express.json());

app.get("/", (req, res) => {
  console.log("request body -->", req.body);
  res.status(200).json({
    status: true,
    message: "----------success fully response hit the server  ----------",
  });
});

app.get("/health", (req, res) => {
  console.log("request body -->", req.body);
  res.status(200).json({
    status: true,
    message: "----------health is good----------",
  });
});

app.post("/user", async (req, res) => {
  console.log("request body -->", req.body);

  try {
    const userData = {
      name: "soban",
      email: "soban@gmail.com",
      password: "123",
      age: 20,
    };

     //const user = new userschema(userData);
      //if (user) {
      //await user.save();
      //}

    res.status(200).json({
      status: true,
      message: "----------user created successfully----------",
      data: req.body,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: "----------error in creating user----------",
      error: error.message,
    });
  }
});

// connectDB().then(() => {
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB()
});
// });