function methodNotAllowed(allow) {
    return (req, res) => {
        res.set('Allow', allow.join(', '));
        res.status(405).json({ error: { status: 405, message: 'Method not allowed' } });
    };
}
module.exports = methodNotAllowed;
