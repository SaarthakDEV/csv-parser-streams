import express from "express";
import fs from "fs";
import cors from "cors"

// for compression of chunks
import zlib from "zlib";

const app = express();
app.use(cors());

app.get("/", async (req, res) => {
  const readStream = fs.createReadStream("organizations-2000000.csv");
  //   res.setHeader("Content-Encoding", "gzip");
  res.setHeader("Content-Type", "text/csv");

  //   const gzip = zlib.createGzip({ level: 1});
  //   readStream.pipe(gzip).pipe(res);

  readStream.on("data", (chunk) => {
    // const compressedChunk = zlib.createGzip()
    res.write(chunk);
  });

  readStream.on("end", () => {
    return res.end();
  });

  readStream.on("error", (err) => {
    return res.status(500).json({
      message: err.message,
    });
  });
});

app.get("/health", (req, res) => {
  return res.status(200).json({
    message: "ok",
  });
});

app.listen(8080);
