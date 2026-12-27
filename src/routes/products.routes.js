const express = require('express');
const controller = require('../controllers/products.controller');
const { validateProduct } = require('../models/products.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();
const checkProduct = validate(validateProduct);

router.route('/')
    .head(methodNotAllowed(['GET', 'POST']))
    .get(controller.getAll)
    .post(checkProduct, controller.create)
    .all(methodNotAllowed(['GET', 'POST']));

router.route('/:id')
    .head(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']))
    .get(controller.getById)
    .put(checkProduct, controller.replace)
    .patch(checkProduct, controller.patch)
    .delete(controller.remove)
    .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;
