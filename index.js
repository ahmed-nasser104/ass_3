//1
// const fs = require("fs");
// const readData = fs.createReadStream("./file.txt", {
//   encoding: "utf-8",
//   highWaterMark: 1024,
// });
// readData.on("data", (chunk) => {
//   console.log(chunk);
// });
// readData.on("end", () => {
//   console.log("done");
// });
//=============================================================
// 2
// const writeData = fs.createWriteStream("writeFile.txt", {
//   encoding: "utf-8",
// });
// readData.on("data", (chunk) => {
//   writeData.write(chunk);
// });
//=============================================================
//3
// const fs = require("fs");
// const read = fs.createReadStream("./file.txt", {
//   encoding: "utf-8",
//   highWaterMark: 1024,
// });
// const writeData = fs.createWriteStream("./writeFile.txt", "utf-8");
// const zlip = require("zlib");
// const zip = zlip.createGzip();
// read.pipe(zip).pipe(writeData);
// readData.pipe(writeData); // pipe ->>> بستخدمها عشان انقل البيانات
