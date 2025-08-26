require('dotenv').config()
const app = require('./app')
const connectDB = require('./src/config/db')

const port = process.env.PORT || 8484;
const url = process.env.mongo_url;

connectDB(url).then(() => {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
});