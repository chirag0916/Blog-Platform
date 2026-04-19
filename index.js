const app = require("./app");
require("dotenv").config();

app.listen(3000, () => {
  console.log("running on server 3000");
});
