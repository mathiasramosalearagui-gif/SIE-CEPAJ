const teacherMiddleware = async (req, res, next) => {
    if (req.user.role !== "professor" && req.user.role !== "diretor" && req.user.role !== "admin") {
        return res.status(403).json(
            {
                error: "Sorry, this route is only for teachers."
            }
        )
    }
    next()
}
export default teacherMiddleware