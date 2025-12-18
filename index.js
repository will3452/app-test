import http from "http";

http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "text/plain");
    res.writeHead(200);
    res.end("Nodejs is in hostinger!");
  })
  .listen(8000, "localhost", () => {
    console.log("Server is running...");
  });
