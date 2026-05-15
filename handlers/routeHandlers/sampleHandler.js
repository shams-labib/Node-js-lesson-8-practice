/*
title: ekhane amra sample handlers er kaj korbo, ekhan theke amra control korbo kon function call korle kon kaj hobe
*/

// Module Scaffolding

const handler = {};

handler.sampleHandler = (requestProperties, callback) => {
  console.log(requestProperties);
  callback(200, {
    message: "We Are success",
  });
};

module.exports = handler;
