const express = require("express");
const app = express();
const port = 8080;
const cookieSession = require("cookie-session");
app.use(express.json());

// Sets a cookie when routed to /login with user name
app.use(
  cookieSession({
    name: "user_session", //Name of the cookie

    //options
    httpOnly: true,
    sameSite: "strict",
    //add secret key
    keys: ["thekey"],
  }),
);

function loginSuccess(username, password) {
  return username === "Cliff" && password === "password123";
}

app.post("/login", function (req, res) {
  if (loginSuccess(req.body.username, req.body.password)) {
    req.session.username = req.body.username;
    res.status(200).send("Dude you were successful");
  } else {
    res.status(401).send("Dude you failed");
  }
});

// If cookie is present with a name key, "Welcome name!" when routing to /hello
app.post("/hello", function (req, res) {
  res.status(200).send(`Welcome ${req.session.username}!`);
});

app.listen(port, () =>
  console.log(`Example app listening at http://localhost:${port}`),
);
