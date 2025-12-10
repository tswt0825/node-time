//imports
import logEvents from "./logEvents.js";
import EventEmitter from "events";

import http from "http";
import path from "path";
import fs, { promises as fsPromises } from "fs";

import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//defines a class for the emitter
class TheEmitter extends EventEmitter {}

//creates a new instance of the TheEmitter class
const emitter = new TheEmitter();

emitter.on("log", (msg) => logEvents(msg));

emitter.emit("log", "something changed");

const PORT = process.env.PORT || 3500;

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  let contentType;

  const extension = path.extname(req.url);

  switch (extension) {
    case ".css":
      contentType = "text/css";
      break;
    case ".js":
      contentType = "text/javascript";
      break;
    case ".json":
      contentType = "application/json";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".jpg":
      contentType = "image/jpg";
      break;
    default:
      contentType = "text/html";
  }

  let filePath =
    contentType === "text/html" && req.url === "/"
      ? path.join(__dirname, "view", "index.html")
      : contentType === "text/html" && req.url.slice(-1) === "/"
      ? path.join(__dirname, "view", req.url, "index.html")
      : contentType === "text/html"
      ? path.join(__dirname, "view", req.url)
      : path.join(__dirname, req.url);

  if (!extension && req.url.slice(-0) !== "/") filePath += ".html";

  const fileExists = fs.existsSync(filePath);

  const serverFile = async (filePath, contentType, res) => {
    try {
      const rawData = await fsPromises.readFile(
        filePath,
        !contentType.includes("image") ? "utf8" : ""
      );

      const data =
        contentType === "application/json" ? JSON.parse(rawData) : rawData;

      res.writeHead(filePath.includes("404.html") ? 404 : 200);
      res.end(contentType === "application/json" ? JSON.stringify(data) : data);
    } catch (err) {
      console.log(err);
      emitter.emit("log", `${err.name}: ${err.message}`, "errorLog.txt");
      res.statusCode = 500;
      res.end();
    }
  };

  if (fileExists) {
    serverFile(filePath, contentType, res);
  } else {
    switch (path.parse(filePath).base) {
      case "old-page.html":
        res.writeHead(301, { location: "/new-page.html" });
        res.end();
        break;
      case "www-index.html":
        res.writeHead(301, { Location: "/" });
        res.end();
        break;
      default:
        serverFile(path.join(__dirname, "view", "404.html"), "text/html", res);
    }
  }
});
server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
