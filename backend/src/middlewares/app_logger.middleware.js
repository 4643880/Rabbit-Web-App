import logger from '../config/winston_logger.js';

let appLogger = (req, res, next) => {
  // const date = new Date().toLocaleDateString();
  // const time = new Date().toLocaleTimeString();
  // const method = req.method;
  // const url = req.url;

  // console.log(
  //   `[Date : ${date}] | [Time : ${time}] | [Method : ${method}] | [Url : ${url}]`
  // );

  logger.info(`[Method: ${req.method}] [Url: ${req.url}]`);
  next();
};

export default appLogger;
