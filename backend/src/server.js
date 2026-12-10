import { app } from './app.js';
import { PORT } from './config/env.js';
import dns from 'node:dns';
dns.setServers(['1.1.1.1', '8.8.8.8']);

import connectToDBWithRetry from './db/mongodb_client.js';

connectToDBWithRetry()
  .then(() => {
    app.listen(PORT || 8080, () => {
      console.log(`Connected to PORT: http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.log('Error: ', err);
  });
