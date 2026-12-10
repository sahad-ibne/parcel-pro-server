import app from "./app.js";
const port = 8080;

const server = app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
