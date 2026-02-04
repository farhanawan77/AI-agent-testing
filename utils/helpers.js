// Utility Helper Functions
function formatResponse(data, message = 'Success') {
    return {
        success: true,
        message: message,
        data: data,
        timestamp: new Date().toISOString()
    };
}

function handleError(error, res) {
    // Don't expose internal error details in production
    console.error(error);
    const isDevelopment = process.env.NODE_ENV === 'development';
    res.status(500).json({
        success: false,
        error: isDevelopment ? error.message : 'Internal server error',
        ...(isDevelopment && { stack: error.stack })
    });
}

module.exports = { formatResponse, handleError };
