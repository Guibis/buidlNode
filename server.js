const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

let tempBooks = ["The Hobbit", "1984"];

app.use(express.json());

app.use((req, res, next) => {
    next();
});

app.get("/status", (req, res) => {
    res.send({ status: "online", message: "Server is alive!" });
});

app.post("/echo", (req, res) => {
    res.json({ test: "hello" });
});

app.get("/test-books", (req, res) => {
    res.json(tempBooks);
});

app.post("/test-books", (req, res) => {
    tempBooks.push("The Battle of the Five Armies");
    res.json({ message: "Change added successfully" });
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
}); 