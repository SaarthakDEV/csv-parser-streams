import fs from "fs/promises";

const ioFile = async () => {
    const data = await fs.readFile("organizations-2000000.csv", "utf-8");

    await fs.writeFile("output-fs.txt", data);
};

const start = performance.now();

await ioFile();

const end = performance.now();

console.log(`It took ${end - start}ms`);