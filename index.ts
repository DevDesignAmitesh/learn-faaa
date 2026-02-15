import express from "express";

const app = express();

// learn about this tooo
// express.json() acts as a middleware which
// converts the data sent by the client into json and add in the req.body
// and the client have to sent content-type: "application/json" in the headers
let m = express.json(); // only for requset body... not for request params/query
console.log(typeof(m)); // function
// app.use(m);

// it handles the content-type: "application/x-www-form-urlencoded", 
// it acts same as express.json() means it also parses the data in json and add in req.body
// but we use this when we have to send a complex data or large data from the client
// like while submitting step forms, which have a lot of data
// and also for adding a limit in data sent by the client
app.use(express.urlencoded({ limit: "1mb" }));

app.post("/todos", async (req, res) => {});
app.get("/todos", async (req, res) => {});
app.get("/:hello", async (req, res) => {
  console.log(req.params);
  console.log(req.query);
  res.send({...req.query, ...req.params })
});
app.post("/signup", async (req, res) => {});
app.post("/login", async (req, res) => {});

// is it sync req or async?? => async ( learn about it )
// app.listen ask/take permission from our OS that is this port is free or not
app.listen(3000, () => console.log("running"));

// this code will run first then the listen will run
console.log("hello");
console.log("hello2");

/**
// where do you specify that what we are sending?? to the backend server so that it parses it as 
// json only
// the answers is headers send by client eg: 
    headers {
      Content-Type: "application/json",
    }
 * 
 */