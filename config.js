// Application Configuration - Performance Tuned
module.exports = {
    database: {
        host: 'localhost',
        port: 5432,
        name: 'ai_agent_db',
        pool: {
            min: 2,
            max: 10
        }
    },
    api: {
        timeout: 3000, // Reduced from 5000
        retries: 3
    },
    features: {
        authentication: true,
        logging: true,
        caching: true,
        compression: true
    },
    performance: {
        enableCaching: true,
        cacheTimeout: 3600
    }
};
