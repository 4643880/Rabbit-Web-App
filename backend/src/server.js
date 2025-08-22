import { app } from './app.js';
import { PORT } from './config/env.js';

import connectToDB from './db/mongodb_client.js';

connectToDB()
  .then(() => {
    app.listen(PORT || 8080, () => {
      console.log(`Connected to PORT: http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.log('Error: ', err);
  });
