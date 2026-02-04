// Application Configuration
module.exports = {
    database: {
        host: 'localhost',
        port: 5432,
        name: 'ai_agent_db'
    },
    api: {
        timeout: 5000,
        retries: 3
    },
    features: {
        authentication: true,
        logging: true,
        dashboard: true,
        analytics: true,
        theme: 'dark'
    }
};
