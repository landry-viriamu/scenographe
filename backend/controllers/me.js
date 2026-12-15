exports.getUsername = (req, res) => {
  res.json({ username: req.user.username });
};
