const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const { getInfo } = require('./controllers/info.controller');
const productsRouter = require('./routes/products.routes');

const app = express();
app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
    .head(methodNotAllowed(['GET']))
    .get(getInfo)
    .all(methodNotAllowed(['GET']));

app.use('/api/products', productsRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
