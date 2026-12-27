function getInfo(req, res) {
    res.status(200).json({
        data: {
            fullName: 'Zhiyembetov Azamat',
            group: 'SE-2534',
            variant: 4,
            resource: 'Products',
            endpoints: [
                'GET /', 'GET /api/products', 'GET /api/products?category=<value>',
                'GET /api/products/:id', 'POST /api/products', 'PUT /api/products/:id',
                'PATCH /api/products/:id', 'DELETE /api/products/:id'
            ]
        }
    });
}
module.exports = { getInfo };
