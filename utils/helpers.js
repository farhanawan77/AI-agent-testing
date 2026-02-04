// Utility Helper Functions - API v2
function formatResponse(data, message = 'Success') {
    return {
        success: true,
        message: message,
        data: data,
        timestamp: new Date().toISOString(),
        apiVersion: '2.0.0'
    };
}

function handleError(error, res) {
    console.error(error);
    res.status(500).json({
        success: false,
        error: error.message
    });
}

module.exports = { formatResponse, handleError };
