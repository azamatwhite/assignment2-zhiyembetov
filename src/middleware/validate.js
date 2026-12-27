function validate(validationRules) {
    return (req, res, next) => {
        const result = validationRules(req.body, { partial: req.method === 'PATCH' });
        if (!result.valid) {
            return res.status(400).json({
                error: { status: 400, message: 'Validation failed', details: result.details }
            });
        }
        req.validatedData = result.data;
        next();
    };
}
module.exports = validate;
