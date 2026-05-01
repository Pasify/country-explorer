import path from "node:path";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import { fetchCountries } from "./countries-services.js";
import { json } from "node:stream/consumers";

export function handleRequest(request, response) {
  let { url, method } = request;

  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  //handle request for default page -- ./
  let filePath = `.${url}`;

  if (filePath === "./") {
    filePath = "./index.html";
  } else if (filePath.includes("./details.html")) {
    filePath = "./details.html";
  } else if (method === "GET" && filePath === "./countries") {
    fetchCountries()
      .then((countriesData) => {
        if (countriesData) {
          console.log(
            `countries data fetched successfully with length of ${countriesData.length}`,
          );
          response.writeHead(200, { "Content-Type": "application/json" });
          response.end(JSON.stringify(countriesData));
        } else if (countriesData === null) {
          response.writeHead(500, { "Content-Type": "text/plain" });
          response.end("Response from fetchCountries is null");
        }
      })
      .catch((error) => {
        console.error("Error Fetching Countries Data:", error);
        response.writeHead(500, { "Content-Type": "text/plain" });
        response.end("failed to fetch Countries data");
      });
  }

  let extensionType = path.extname(filePath);

  if (extensionType) {
    readAndServe(filePath, extensionType, response);
  }

  //handle request for details page ./details.html
}
export function getContentType(extName) {
  let contentType = "";

  switch (extName) {
    case ".html":
      contentType = "text/html";
      break;
    case ".js":
      contentType = "text/javascript";
      break;
    case ".css":
      contentType = "text/css";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".svg":
      contentType = "image/svg+xml";
      break;
    case ".json":
      contentType = "application/json";
      break;
  }
  return contentType;
}
export async function readAndServe(filePath, extname, res) {
  let decodedFilePath = decodeURIComponent(filePath);
  // console.log(decodedFilePath);
  if (!existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("File not found");
    return;
  }
  try {
    const fileContent = await fs.readFile(filePath, "utf-8");

    let contentType = getContentType(extname);
    res.writeHead(200, { "Content-Type": contentType });
    res.end(fileContent, "utf-8");
  } catch (err) {
    console.log(err);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end(`Error Coming from server is : ${err.code}`);
  }
}
