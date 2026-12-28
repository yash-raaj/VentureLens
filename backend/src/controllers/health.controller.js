export const getHealth = (req, res) => {
    res.json({
        status: "success",
        service: "VentureLens",
        message: "Server is healthy"
    });
};