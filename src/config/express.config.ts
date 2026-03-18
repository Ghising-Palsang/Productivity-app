import express from "express";

const app = express();

app.use("/hello", (req, res, next) => {
  res.json({
    data: "Hello World",
    message: "First Message",
    status: 200,
    options: null,
  });
});

export default app;
