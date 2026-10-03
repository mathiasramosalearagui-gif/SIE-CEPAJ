const adimMiddlewares = async (req, res, next) => {
    if (req.user.role !== "admin" && req.user.role !== "diretor") {
        return res.status(403).json({
            error: "Sorry, this route is only for admins."
        })
    }
    next()
}
export default adimMiddlewares;