const Resource = require("../models/Resource_model");

exports.createResource = (req, res, next) => {
  const resource = new Resource({
    ...req.body,
  });
  resource
    .save()
    .then(() => res.status(201).json({ message: "Resource enregistré" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.modifyResource = (req, res, next) => {
  Resource.updateOne(
    { _id: req.params.id },
    { ...req.body, _id: req.params.id },
  ) //p1 pointe vers données à modif, p2 nouvelles données qui arrivent
    .then(() => res.status(200).json({ message: "Objet modifié" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.deleteResource = (req, res, next) => {
  Resource.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: "Objet supprimé" }))
    .catch((error) => res.status(400).json({ error }));
};

exports.getOneResource = (req, res, next) => {
  Resource.findOne({ _id: req.params.id })
    .then((resource) => res.status(200).json(resource))
    .catch((error) => res.status(404).json({ error }));
};
