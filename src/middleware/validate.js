const Joi = require('joi');

function validate(schema) {
  return (req, res, next) => {
    if (req.body === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Request body is required and must be JSON. Set Content-Type: application/json.'
      });
    }

    const result = schema.validate(req.body, { abortEarly: false });
    if (result.error) {
      return res.status(400).json({ success: false, message: 'Validation error', details: result.error.details.map(d => d.message) });
    }
    next();
  };
}

module.exports = validate;
