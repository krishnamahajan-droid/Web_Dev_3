// // const cities = require ("./data/data.js");
// // console.log(cities);

// // const fs = require("fs");

// // fs.writeFileSync("./data/test.txt", " HEllo world!");
// const path = require ("path");
// const filename = path.join(__dirname, "data", "test.txt");
// console.log(filename);

// const os = require("os");
// const userInfo = os.userInfo();
// const freeMemory = os.freemem();
// const totalMemory = os.totalmem();
// const uptime = os.uptime();

// console.log(userInfo);
// console.log("free memory:", freeMemory);
// console.log("total memory:", totalMemory);
// console.log("uptime:", uptime);
// const chalk = require("chalk");

import chalk from "chalk";

console.log(chalk.blue("Hello World"));
console.log(chalk.red("Error: Something went wrong!"));
console.log(chalk.green("Success: Operation completed successfully!"));
console.log(
  chalk.yellow("Warning: This action may have consequences.")
);