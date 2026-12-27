const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const FILE = path.join(__dirname, '../../data/products.json');
let pending = Promise.resolve();

async function readAll() {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
}

async function writeAll(products) {
    const temporary = FILE + '.tmp';
    await fs.writeFile(temporary, JSON.stringify(products, null, 2) + '\n', 'utf8');
    await fs.rename(temporary, FILE);
}

function modify(operation) {
    const result = pending.then(operation);
    pending = result.catch(() => {});
    return result;
}

function validateProduct(body, { partial = false } = {}) {
    const details = [];
    const data = {};
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { valid: false, details: ['Request body must be a JSON object'], data };
    }
    const has = key => Object.prototype.hasOwnProperty.call(body, key);
    for (const key of ['name', 'category']) {
        if (!partial || has(key)) {
            if (typeof body[key] !== 'string' || !body[key].trim()) {
                details.push(key + ' must be a non-empty string');
            } else data[key] = body[key].trim();
        }
    }
    if (!partial || has('price')) {
        if (typeof body.price !== 'number' || !Number.isFinite(body.price) || body.price < 0) {
            details.push('price must be a number >= 0');
        } else data.price = body.price;
    }
    if (has('inStock')) {
        if (typeof body.inStock !== 'boolean') details.push('inStock must be a boolean');
        else data.inStock = body.inStock;
    }
    return { valid: details.length === 0, details, data };
}

async function getAll(category) {
    const products = await readAll();
    if (typeof category !== 'string') return products;
    return products.filter(product => product.category.toLowerCase() === category.toLowerCase());
}

async function getById(id) {
    return (await readAll()).find(product => product.id === id);
}

async function create(data) {
    return modify(async () => {
        const products = await readAll();
        const now = new Date().toISOString();
        const product = { id: randomUUID(), ...data, createdAt: now, updatedAt: now };
        products.push(product);
        await writeAll(products);
        return product;
    });
}

async function update(id, data, partial) {
    return modify(async () => {
        const products = await readAll();
        const index = products.findIndex(product => product.id === id);
        if (index === -1) return null;
        const old = products[index];
        const product = {
            ...(partial ? old : {}),
            id: old.id,
            ...data,
            createdAt: old.createdAt,
            updatedAt: new Date().toISOString()
        };
        products[index] = product;
        await writeAll(products);
        return product;
    });
}

async function remove(id) {
    return modify(async () => {
        const products = await readAll();
        const index = products.findIndex(product => product.id === id);
        if (index === -1) return false;
        products.splice(index, 1);
        await writeAll(products);
        return true;
    });
}

module.exports = { validateProduct, getAll, getById, create, update, remove };
