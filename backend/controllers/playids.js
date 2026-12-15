const Playids = require("../models/Playids_model");

exports.createPlayids = (req, res, next) => {
  const playids = new Playids({
    ...req.body,
  });
  playids
    .save()
    .then(() => res.status(201).json({ message: "playids enregistré" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.modifyPlayids = (req, res, next) => {
  Playids.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id }) //p1 pointe vers données à modif, p2 nouvelles données qui arrivent
    .then(() => res.status(200).json({ message: "Objet modifié" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.deletePlayids = (req, res, next) => {
  Playids.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: "Objet supprimé" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.getOnePlayids = (req, res, next) => {
  Playids.findOne({ _id: req.params.id })
    .then((playids) => res.status(200).json(playids))
    .catch((error) => res.status(404).json({ error }));
};
