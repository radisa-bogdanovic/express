let taskovi = [];

const sviTaskovi = () => taskovi;

const task = (id) => taskovi.find((t) => t.id === id);

const napravi = (task) => {
	const noviTask = {
		id: Date.now().toString(),
		...task,
	};
	taskovi.push(noviTask);
	return noviTask;
};

const azuriraj = (id, data) => {
	const index = taskovi.findIndex((t) => t.id === id);
	if (index === -1) return null;

	taskovi[index] = { ...taskovi[index], ...data };

	return taskovi[index];
};

const obrisi = (id) => {
	const index = taskovi.findIndex((t) => t.id === id);

	if (index === -1) return null;

	return taskovi.splice(index, 1)[0];
};

module.exports = {
	task,
	sviTaskovi,
	obrisi,
	azuriraj,
	napravi,
};
