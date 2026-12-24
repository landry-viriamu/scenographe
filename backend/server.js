// const http = require("http");

// const normalizePort = (val) => {
//   const port = parseInt(val, 10);
//   if (isNaN(port)) {
//     return val;
//   }
//   if (port >= 0) {
//     return port;
//   }
//   return false;
// };

// const port = normalizePort(process.env.PORT || 3000);
// app.set("port", process.env.PORT || 3000);

const http = require("http");
const app = require("./app");

const port = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/api/health") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ status: "autre réponse" }));
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end("Serveur Node.js actif\n");
});

app.listen(port, () => {
  console.log(`Serveur démarré sur ${port}`);
});

// server.on("error", errorHandler);

// const errorHandler = (error) => {
//   if (error.syscall !== "listen") {
//     throw error;
//   }
//   const address = server.address();
//   const bind = typeof address === "string" ? "pipe" + address : "port:" + port;
//   switch (error.code) {
//     case "EACCES":
//       console.error(bind + "requires elevated privileges.");
//       process.exit(1);
//       break;
//     case "EADDRINUSE":
//       console.error(bind + " is already in use.");
//       process.exit(1);
//       break;

//     default:
//       throw error;
//   }
// };
