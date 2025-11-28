const http = require("http");

const server = http.createServer(function (req, res) {
  res.end("Hello world");
});

server.listen(1000);
//mangodb: bykuAp7ZMy8XYtE5
//mongodb+srv://namaste_dev:<db_password>@namastenode.kjxat1t.mongodb.net/
