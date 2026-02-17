const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb+srv://jothika:jothika@cluster0.uyxgqyk.mongodb.net/DemoDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  message: String,
});
const Student = mongoose.model("Student", StudentSchema);

const UserSchema = new mongoose.Schema({
  email: String,
  password: String
});
const User = mongoose.model("User", UserSchema);


const PersonSchema = new mongoose.Schema({
  name:String,
  email:String,
  phone:String,
  message:String,
});
const Person = mongoose.model ("Person", PersonSchema);


app.post("/submit", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    await Student.create({
      name,
      email,
      phone,
      message,
    });
    res.status(201).json({ 
      statusCode:201,
      message: "Data saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving data" });
  }
});




app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (user) {
    res.json({
      // success:true,
      message: "Login successful" });
  } else {
    res.json({ 
      // success: false,
      message: "Invalid email or password" });
  }
});


app.get("/Person" , async (req,res) => {
  console.log("getdata")
  const persons = await Person.find({});
  res.json(persons);
})



app.get("/getdata", async (req, res) => {
  console.log("✅ GET /getdata HIT");
  const students = await Student.find({});
  res.json(students);
});

app.get("/ViewStudent", async (req, res) => {
  const students = await Student.find({});
  res.json(students);

});



app.get("/test", (req, res) => {
  res.send("TEST OK");
});


app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});



























