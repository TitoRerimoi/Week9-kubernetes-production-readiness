const http = require("http");

const port = process.env.API_PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "healthy",
      service: "kk-api"
    }));
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    service: "kk-api",
    message: "KijaniKiosk API is running"
  }));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`kk-api listening on port ${port}`);
});
