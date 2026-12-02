import express from "express";
import dotenv from "dotenv";


dotenv.config();

const app = express();
const port = process.env.PORT || 5500;
const connectDB = async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');}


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

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});