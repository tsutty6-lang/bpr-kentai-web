const express = require("express");
const _ = require("lodash");

const app = express();

app.get("/", (req, res) => {
  const name = _.escape(req.query.name || "world");
  res.send(`<h1>Hello, ${name}</h1>`);
});

// 検体：わざと入力をそのまま返す（コードの診断で見つかるかを見るため）
app.get("/echo", (req, res) => {
  res.send(`<p>${req.query.q}</p>`);
});

app.listen(process.env.PORT || 3000);

// 検体：わざと入れた危ない書き方（入力をそのまま eval する）
const app2 = require("express")();
app2.get("/calc", (req, res) => res.send(String(eval(req.query.expr))));
module.exports.app2 = app2;
