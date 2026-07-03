require('dotenv').config();
const { startServer } = require('./src/app');

const port = process.env.PORT || 3000;

startServer()
  .then((app) => {
    app.listen(port, () => {
      console.log(`Polls API running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
