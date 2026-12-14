const express = require("express");
const _ = require("lodash");

const app = express();

app.get("/", (req, res) => {
  const name = _.escape(req.query.name || "world");
  res.send(`<h1>Hello, ${name}</h1>`);
});

app.listen(process.env.PORT || 3000);
