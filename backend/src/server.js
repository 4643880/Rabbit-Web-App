import { app } from './app.js';

import connectToDB from './db/mongodb_client.js';

connectToDB()
  .then(() => {
    app.listen(process.env.PORT || 8080, () => {
      console.log(`Connected to PORT: http://localhost:${process.env.PORT}`);
    });
  })
  .catch(err => {
    console.log('Error: ', err);
  });
