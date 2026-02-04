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
        jwtSecret: 'super-secret-key-2024',
        sessionTimeout: 3600
    }
};
