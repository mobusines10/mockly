const rateLimit = require('express-rate-limit');

module.exports = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  keyGenerator: req => req.get('x-api-key') || req.ip,
  message: { error: 'too many requests' },
});