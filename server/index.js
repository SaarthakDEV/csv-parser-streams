import * as csv from "fast-csv";
import { Duplex, PassThrough } from "stream";
import fs from "fs";
import path from "path";

const start = performance.now();
class streamParser extends Duplex{
    constructor(){
        super();
    }

    _read(size){
        // console.log("Parsing " + chunk)
    }

    _final(){
        this.push(null);
    }

    _write(chunk, encoding, callback){
            this.push(chunk)
            callback();
    }
}

const readStream = fs.createReadStream(path.join("organizations-2000000.csv"));
const writeStream = fs.createWriteStream("output.txt");

const parser = new streamParser();
const pass = new PassThrough();
let currCount = 0;
pass.on("data", chunk => {
    console.log(`Parsing chunk ${++currCount} [${chunk.toString().substring(0, 20)}...]`)
})

readStream.pipe(parser).pipe(pass).pipe(writeStream)

writeStream.on("finish", () => {
    const end = performance.now();
    const duration = end - start;
    console.log(`Took ${duration}ms`);
});