const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb+srv://dongreaditya25_db_user:RpjGNqy66fdZk3bZ@cluster0.shigsev.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(url);

app.post("/save", async (req, res) => {
  try {
    await client.connect();   // ✅ Connect to MongoDB
    
    const db = client.db("ss_29aug25");     // database
    const coll = db.collection("student");  // collection
    
    const doc = {
      name: req.body.name,
      company: req.body.company,
      salary: req.body.salary
    };
    
    const result = await coll.insertOne(doc);  // ✅ insert
    res.send(result);
    
    await client.close();  // optional, but good to close after each request
  } catch (error) {
    console.error("Insert error:", error);
    res.status(500).send("Database insert failed");
  }
});

app.listen(9000, () => {
  console.log("ready @ 9000");
});
