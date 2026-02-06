const request = require("supertest");
const express = require("express");

const app = express();
app.get("/status", (req, res) => res.send("Backend running"));

test("GET /status returns expected text", async () => {
  const res = await request(app).get("/status");
  expect(res.text).toBe("Backend running");
});