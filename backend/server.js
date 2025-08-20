const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const bodyparser = require("body-parser");
const cors = require("cors");

const { MongoClient } = require("mongodb");
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "PassM";
const port = 3000;
app.use(bodyparser.json());
app.use(cors());

client.connect();

//Getting credentials
app.get("/", async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

//Saving credentials
app.post("/", async (req, res) => {
  const password = req.body;
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.insertOne(password);
  res.send({ success: true, result: findResult });
});

//Deleting credentials
// app.delete("/", async (req, res) => {
//   const password = req.body;
//   const db = client.db(dbName);
//   const collection = db.collection("passwords");
//   const findResult = await collection.deleteOne(password);
//   res.send({ success: true, result: findResult });
// });

app.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.deleteOne({ id: id });
  res.send({ success: true, result: findResult });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

//node --watch server.js

//using postman and mongo-db
