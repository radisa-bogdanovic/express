const express = require("express");
const app = express();

let taskovi = [];
app.use((req, _res, next) => {
	console.log(`${req.method} ${req.url}`);
	next();
});

const auth = (req, res, next) => {
	const authKey = req.headers["auth-key"];
	if (authKey === "332") {
		next();
	} else {
		res.status(401).send("Ne mozes proci");
	}
};

app.use(express.json());

app.use((err, _req, res, next) => {
	console.error(err.stack);
	res.status(500).json({
		poruka: "Something went wrong",
	});
});

app.get("/", (req, res) => res.send("Cao ljudi"));

app.get("/protected", auth, (req, res) => res.send("Protected route"));

app.get("/o-nama", (req, res) =>
	res.send("Cao ljudi nalazimo se na o nama ruti"),
);

app.get("/taskovi", (req, res) => res.json(taskovi));

app.post("/napravi-task", (req, res) => {
	const bodyResponse = req.body;
	if (!bodyResponse.naslov) {
		res.status(500).json({
			error: "Hej, fali ti naslov ludace",
		});
	} else if (!bodyResponse.opis) {
		res.status(500).json({
			error: "Hej, fali ti opis ludace",
		});
	}
	const noviTask = {
		id: Date.now().toString(),
		...bodyResponse,
	};
	taskovi.push(noviTask);
	res.json(noviTask);
});

app.get("/task/:naslov", (req, res) => {
	const naslov = req.params.naslov;
	if (!naslov) {
		res.status(500).json({
			error: "Fali ti naslov ludace",
		});
	}
	const task = taskovi.find((task) => task.naslov === naslov);

	if (!task) {
		res.status(404).json({
			error: `Task sa naslovom: ${naslov} nije pronadjen`,
		});
	}

	res.json(task);
});

app.delete("/task/:naslov", (req, res) => {
	const naslov = req.params.naslov;
	if (!naslov) {
		res.status(500).json({
			error: "Fali ti naslov ludace",
		});
	}
	const taskIndex = taskovi.findIndex((task) => task.naslov === naslov);

	if (taskIndex === -1) {
		res.status(404).json({
			error: `Task sa naslovom: ${naslov} nije pronadjen`,
		});
	}
	const azuriranTask = taskovi.splice(taskIndex, 1);

	res.json({
		poruka: "Task je obrisan",
		task: azuriranTask[0],
	});
});

app.put("/task/:naslov", (req, res) => {
	const naslov = req.params.naslov;
	if (!naslov) {
		res.status(500).json({
			error: "Fali ti naslov ludace",
		});
	}
	const taskIndex = taskovi.findIndex((task) => task.naslov === naslov);

	if (taskIndex === -1) {
		res.status(404).json({
			error: `Task sa naslovom: ${naslov} nije pronadjen`,
		});
	}
	const azuriranTask = {
		...taskovi[taskIndex],
		...req.body,
	};
	taskovi[taskIndex] = azuriranTask;
	res.json(azuriranTask);
});

app.listen(3000, () => console.log("Server sljaka na 3000 portu"));
