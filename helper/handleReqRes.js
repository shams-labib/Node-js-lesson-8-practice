// dependencies
const url = require("url");
const { StringDecoder } = require("string_decoder");
const routes = require("../route");

const {
  notFoundHandler,
} = require("../handlers/routeHandlers/notFoundHandlers");

const handler = {};

handler.handleReqRes = (req, res) => {
  // parse url
  const parseUrl = url.parse(req.url, true);

  // path
  const path = parseUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");

  // method
  const method = req.method.toLowerCase();

  // query string
  const queryStringObject = parseUrl.query;

  // headers
  const headersObject = req.headers;

  // request body decoder
  const decoder = new StringDecoder("utf-8");
  let realData = "";

  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on("end", () => {
    realData += decoder.end();

    const requestProperties = {
      parseUrl,
      path,
      trimmedPath,
      method,
      queryStringObject,
      headersObject,
      body: realData,
    };

    console.log(realData);

    const chosenHandler = routes[trimmedPath]
      ? routes[trimmedPath]
      : notFoundHandler;

    chosenHandler(requestProperties, (statusCode, payload) => {
      statusCode = typeof statusCode === "number" ? statusCode : 500;

      payload = typeof payload === "object" ? payload : {};

      const payloadString = JSON.stringify(payload);

      res.writeHead(statusCode, {
        "Content-Type": "application/json",
      });

      res.end(payloadString);
    });
  });
};

module.exports = handler;
