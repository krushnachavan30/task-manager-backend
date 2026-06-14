const jwt = require('jsonwebtoken')

const protect = (req, res, next) => {
  try {
    // Token lo header se
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token, access denied' })
    }

    const token = authHeader.split(' ')[1]

    // Token verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // User id request mein daal do
    req.user = decoded

    next()

  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
}

module.exports = { protect }