const express = require("express");
const env = require("dotenv");
const contactRoutes = require("./routes/contactRoute");
const errorHandler = require("./middleware/errorHandler");
env.config();

const app = express();

app.use(express.json());

const port = process.env.PORT ?? 3000;

app.use("/api/contacts", contactRoutes);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
