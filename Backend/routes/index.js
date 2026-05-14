/**
 * @param {import("express").Express} app
 */
export function registerRoutes(app) {
  app.get("/api", (req, res) => {
    res.json({ message: "Hello from ShareA backend" });
  });

  app.get("/", (req, res) => {
    res.send("Backend is running for ShareA");
  });
}
