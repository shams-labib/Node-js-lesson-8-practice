/*
title : ekhane amra not found page er kaj korbo
*/

// module scaffolding

const handler = {};

handler.notFoundHandler = (requestProperties, callback) => {
  callback(404, {
    message: "Your Requested URL Was Not Found",
  });
};

module.exports = handler;
