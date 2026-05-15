/*
title: Node js practice
*/

// Dependencies
const http = require("http");
const { handleReqRes } = require("./helper/handleReqRes");
const app = {};

app.config = {
  port: 5000,
};

app.handleReqRes = handleReqRes;

app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(app.config.port, () => {
    console.log(`Mal listening on ${app.config.port}`);
  });
};

app.createServer();
