"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const ApiError_1 = require("../utils/ApiError");
const config_1 = require("../config");
function errorHandler(err, _req, res, _next) {
    if (err instanceof ApiError_1.ApiError) {
        res.status(err.statusCode).json({ success: false, message: err.message });
        return;
    }
    if (err.name === 'ValidationError') {
        res.status(400).json({ success: false, message: err.message });
        return;
    }
    const statusCode = 500;
    const message = config_1.config.env === 'production' ? 'Internal server error' : err.message;
    if (config_1.config.env !== 'production') {
        console.error(err);
    }
    res.status(statusCode).json({ success: false, message });
}
//# sourceMappingURL=errorHandler.js.map