const PlayData = require("../models/Playdata_model");

exports.createPlayData = (req, res, next) => {
  const playData = new PlayData({
    ...req.body,
  });
  playData
    .save()
    .then(() => res.status(201).json({ message: "PlayData enregistré" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.modifyPlayData = (req, res, next) => {
  PlayData.updateOne({ _id: req.params.id }, { ...req.body })
    .then(() => res.status(200).json({ message: "Objet modifié" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.deletePlayData = (req, res, next) => {
  PlayData.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: "Objet supprimé" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.getOnePlayData = (req, res, next) => {
  PlayData.findOne({ _id: req.params.id })
    .then((playData) => res.status(200).json(playData))
    .catch((error) => res.status(404).json({ error }));
};
