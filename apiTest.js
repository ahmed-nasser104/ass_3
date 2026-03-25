const fs = require("fs");
const http = require("http");
const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));
const server = http.createServer((req, res) => {
  const { url, method } = req;
  if (url == "/" && method == "GET") {
    res.end("welcome to our server");
  } else if (url == "/add_user" && method == "POST") {
    let userData = "";
    let id = users.length + 1;
    req.on("data", (chunk) => {
      userData = JSON.parse(chunk);
    });
    req.on("end", () => {
      const { email } = userData;
      const returnEmail = users.find((el) => el.email == email);
      if (returnEmail) {
        res.end("user already exist");
      } else {
        users.push({ id, ...userData });
        fs.writeFileSync("./users.json", JSON.stringify(users));
        res.end("user added");
      }
    });
  } else if (url.startsWith("/edit_user/") && method == "PATCH") {
    let id = url.split("/")[2];
    let dataFromUser = "";
    req.on("data", (chunk) => {
      dataFromUser = JSON.parse(chunk);
    });
    req.on("end", () => {
      const { name, age } = dataFromUser;
      const state = users.find((user) => user.id == id);
      if (state) {
        state.name = name;
        state.age = age;
        fs.writeFileSync("./users.json", JSON.stringify(users));
        res.end("user modified");
      } else {
        res.end("user not founded");
      }
    });
  } else if (url.startsWith("/delete_user/") && method == "DELETE") {
    let id = url.split("/")[2];
    let findId = users.findIndex((user) => user.id == id);
    if (findId > -1) {
      users.splice(findId, 1);
      fs.writeFileSync("./users.json", JSON.stringify(users));
      res.end("user deleted");
    } else {
      res.end("user not found");
    }
  } else if (url == "/get_user" && method == "GET") {
    res.end(JSON.stringify(users));
  } else if (url.startsWith("/get_user_by_id/") && method == "GET") {
    let id = url.split("/")[2];
    const idToSearch = users.find((user) => user.id == id);
    if (idToSearch) {
      res.end(JSON.stringify(idToSearch));
    } else {
      res.end("user not founded");
    }
  }
});
const port = 3000;
server.listen(port, () => {
  console.log(`server is runing on port: ${port}`);
});
