const express = require("express");
const app = express();

app.get("/status", (req, res) => {
    res.send({ status: "online", message: "Ready to log books" });
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});