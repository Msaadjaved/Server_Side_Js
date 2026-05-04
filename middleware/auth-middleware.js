const authCheck = (req, res, next) => {
    const token = req.headers.authorization

    if (!token) {
        return res.status(401).json({ msg: "Unauthorized: No token provided" })
    }

    next()
}

module.exports = authCheck