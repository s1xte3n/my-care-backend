const dotenv = require("dotenv");
const app = require("./src/app");
const connectDB = require("./src/config/connectDB");

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`MY CARE API running on port ${PORT}`);
  });
};

startServer();
