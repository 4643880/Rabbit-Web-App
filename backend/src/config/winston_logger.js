import { createLogger, transports, format } from 'winston';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const logger = createLogger({
  level: 'info',
  format: format.combine(format.timestamp(), format.json()),
  transports: [
    new transports.Console(),
    new transports.File({
      filename: path.join(
        // @ts-ignore
        dirname(fileURLToPath(import.meta.url)),
        '../logs/error.log'
      ),
      level: 'error'
    }),
    new transports.File({
      filename: path.join(
        // @ts-ignore
        dirname(fileURLToPath(import.meta.url)),
        '../logs/app.log'
      )
    })
  ]
});

export default logger;
