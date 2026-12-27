const model = require('../models/products.model');

function notFound(res) {
    return res.status(404).json({ error: { status: 404, message: 'Product not found' } });
}

async function getAll(req, res) {
    const data = await model.getAll(req.query.category);
    res.status(200).json({ count: data.length, data });
}

async function getById(req, res) {
    const data = await model.getById(req.params.id);
    if (!data) return notFound(res);
    res.status(200).json({ data });
}

async function create(req, res) {
    const data = await model.create(req.validatedData);
    res.set('Location', '/api/products/' + data.id);
    res.status(201).json({ data });
}

async function replace(req, res) {
    const data = await model.update(req.params.id, req.validatedData, false);
    if (!data) return notFound(res);
    res.status(200).json({ data });
}

async function patch(req, res) {
    const data = await model.update(req.params.id, req.validatedData, true);
    if (!data) return notFound(res);
    res.status(200).json({ data });
}

async function remove(req, res) {
    if (!await model.remove(req.params.id)) return notFound(res);
    res.status(204).end();
}

module.exports = { getAll, getById, create, replace, patch, remove };
