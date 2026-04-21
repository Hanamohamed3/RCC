
/**
 * Standardized API response formatter
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Response message
 * @param {Object|Array|null} data - Response data
 * @param {Boolean} success - Whether the request was successful
 * @returns {Object} Formatted response
 */
export const formatResponse = (res, statusCode, message, data = null, success = true) => {
    return res.status(statusCode).json({
        status: success ? 'success' : 'error',
        message,
        data
    });
}

/**
 * Parse pagination parameters from request query
 * @param {Object} query - Express request query object
 * @returns {Object} Pagination parameters
 */
export const getPaginationParams = (query) => {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const skip = (page - 1) * limit;

    return {
        page,
        limit,
        skip
    };
}