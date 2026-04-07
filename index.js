const express = require("express");
const app = express();

app.use(express.json());

const taskRoutes = require("./routes/taskovi.routes");

app.use("/", taskRoutes);

app.listen(3000, () => console.log("Sljakamo na 3000"));
