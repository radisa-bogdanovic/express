const servisi = require("../services/taskovi.service");

const sviTaskovi = (req, res) => {
	res.json(servisi.sviTaskovi());
};

const task = (req, res) => {
	const id = req.params.id;

	if (!id) res.status(500).send("Hej fali ti ID!");

	const selektovanTask = servisi.task(id);

	if (!selektovanTask) res.status(404).send("Hej ovaj task ne postoji");

	res.json(selektovanTask);
};

const napravi = (req, res) => {
	const bodyResponse = req.body;
	if (!bodyResponse.naslov) res.status(500).send("Hej, fali ti naslov ludace");
	else if (!bodyResponse.opis) res.status(500).send("Hej, fali ti opis ludace");

	const task = servisi.napravi(bodyResponse);
	res.json(task);
};

const azuriraj = (req, res) => {
	const id = req.params.id;
	if (!id) res.status(500).send("Hej fali ti ID!");
	const task = servisi.azuriraj(id, req.body);

	if (!task) res.status(404).send("Hej ovaj task ne postoji");
	res.json(task);
};

const obrisi = (req, res) => {
	const id = req.params.id;
	if (!id) res.status(500).send("Hej fali ti ID!");

	const task = servisi.obrisi(id);

	if (!task) res.status(404).send("Hej ovaj task ne postoji");
	res.json(task);
};

module.exports = {
	azuriraj,
	napravi,
	obrisi,
	task,
	sviTaskovi,
};
