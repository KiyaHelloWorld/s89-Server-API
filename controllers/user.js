const User = require("../models/User");
const bcrypt = require("bcrypt");
const { createAccessToken } = require("../auth");
const { errorHandler } = require("../auth")


module.exports.registerUser = (req, res) => {
  const { email, username, password } = req.body;

  if (!email.includes("@")) {
    return res.status(400).send({ message: "Email invalid" });
  }
  if (!username || username.trim().length < 4) {
    return res.status(400).send({ message: "Username invalid" });
  }     
  if (password.length < 8) {
    return res.status(400).send({ message: "Password must be at least 8 characters" });
  }

  User.findOne({ email })
    .then(existingUser => {
      if (existingUser) {
        return res.status(409).send({ message: "Duplicate email found" });
      }

      return User.findOne({ username })
        .then(existingUser => {
          if (existingUser) {
            return res.status(409).send({ message: "Duplicate username found" });
          }

          const newUser = new User({
            email,
            username,
            password: bcrypt.hashSync(password, 10),
          });

          return newUser
            .save()
            .then(() => res.status(201).send(
              { message: "Registered Successfully" }
              ))
            .catch(err => res.status(500).send(
              { error: err.message }));
          });
    })
    .catch(err => res.status(500).send(
      { error: err.message }
      ));
};

module.exports.loginUser = (req, res) => {
  const { email, username, password } = req.body;

  if (!email.includes("@")) {
    return res.status(400).send({ message: "Email inputed is invalid" });
  }

  User.findOne({ email })
    .then(user => {
      if (!user) {
        return res.status(404).send({ message: "No email found" });
      }

      if (!username || username.trim().length < 4) {
        return res.status(400).send({ message: "Email inputed is invalid" });
      }

      return User.findOne({ username })
        .then(user => {
          if (!user) {
            return res.status(404).send({ message: "No username found" });
          }

          const isPasswordCorrect = bcrypt.compareSync(password, user.password);

          if (isPasswordCorrect) {
            return res.status(200).send({ access: createAccessToken(user) });
          } else {
            return res.status(401).send({ message: "Email and password do not match" });
          }
        });
    })
    .catch(err => res.status(500).send({ error: err.message }));
};

module.exports.getProfile = (req, res) => {
  User.findById(req.user.id)
    .then(user => {
      if (!user) {
        return res.status(404).send({ message: "User not found" });
      }
      user.password = undefined;
      return res.status(200).send({ user });
    })
    .catch(err => res.status(500).send({ error: err.message }));
};