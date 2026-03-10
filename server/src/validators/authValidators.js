const { body, validationResult } = require('express-validator');

const signupValidator = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be >= 6 chars'),
  body('role').isIn(['student','teacher']).withMessage('Role must be student or teacher'),
  body('teacherId').trim().custom((value, { req }) => {
    if (req.body.role === 'student' && !value) {
      throw new Error('Student must specify teacherId');
    }
    return true;
  })
];

const loginValidator = [
  body('email').isEmail(),
  body('password').exists()
];

module.exports = { signupValidator, loginValidator };
