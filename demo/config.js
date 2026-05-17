/**
 * Demo Configuration File
 * This file intentionally contains security vulnerabilities for demonstration.
 * DO NOT use this code in production!
 */

// CRITICAL: Hardcoded API credentials
const config = {
    apiKey: "sk_test_EXAMPLE_KEY_NOT_REAL_1234567890",
    apiSecret: "whsec_EXAMPLE_SECRET_NOT_REAL_123456",
    databaseUrl: "mongodb://admin:SuperSecret123@localhost:27017/myapp",
    jwtSecret: "my-super-secret-jwt-key-do-not-share",
    
    // CRITICAL: AWS credentials
    aws: {
        accessKeyId: "AKIAIOSFODNN7EXAMPLE",
        secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        region: "us-east-1"
    },
    
    // CRITICAL: Database credentials
    database: {
        host: "localhost",
        user: "root",
        password: "MyDatabasePassword123!",
        database: "production_db"
    },
    
    // CRITICAL: Third-party API keys
    services: {
        stripeKey: "sk_test_EXAMPLE_NOT_REAL_abcdefghijklmnop",
        twilioSid: "ACabcdefghijklmnopqrstuvwxyz123456",
        twilioToken: "1234567890abcdefghijklmnopqrstuv",
        sendgridKey: "SG.abcdefghijklmnopqrstuvwxyz.1234567890"
    }
};

// HIGH: SQL Injection vulnerability
function getUserByEmail(email) {
    const query = "SELECT * FROM users WHERE email = '" + email + "'";
    return db.execute(query);
}

// HIGH: SQL Injection with template literals
function deleteUser(userId) {
    const query = `DELETE FROM users WHERE id = ${userId}`;
    return db.execute(query);
}

// HIGH: XSS vulnerability
function displayUserComment(comment) {
    document.getElementById('comments').innerHTML = comment;
}

// HIGH: XSS with document.write
function showWelcomeMessage(username) {
    document.write("<h1>Welcome " + username + "</h1>");
}

// HIGH: Unsafe eval usage
function calculateExpression(expr) {
    return eval(expr);
}

// MEDIUM: Weak random for security
function generateSessionToken() {
    return Math.random().toString(36).substring(2);
}

// MEDIUM: Insecure cookie settings
function setAuthCookie(token) {
    document.cookie = "auth_token=" + token; // Missing secure, httpOnly flags
}

// LOW: Debug mode enabled
const DEBUG_MODE = true;

// MEDIUM: Logging sensitive data
function loginUser(username, password) {
    console.log(`Login attempt: ${username} with password: ${password}`);
    
    // Authentication logic here
    if (authenticate(username, password)) {
        console.log(`User ${username} logged in successfully`);
        return true;
    }
    return false;
}

// HIGH: Command injection vulnerability
function pingServer(hostname) {
    const { exec } = require('child_process');
    exec(`ping -c 4 ${hostname}`, (error, stdout, stderr) => {
        console.log(stdout);
    });
}

// MEDIUM: Path traversal vulnerability
function readUserFile(filename) {
    const fs = require('fs');
    const path = '/var/data/' + filename;
    return fs.readFileSync(path, 'utf8');
}

// CRITICAL: Private key in code
const PRIVATE_KEY = `-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA1234567890abcdefghijklmnopqrstuvwxyz
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
-----END RSA PRIVATE KEY-----`;

// MEDIUM: Hardcoded encryption key
const ENCRYPTION_KEY = "0123456789abcdef0123456789abcdef";

module.exports = config;

// Made with Bob
