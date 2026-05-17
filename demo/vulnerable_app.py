"""
Demo Vulnerable Application
This file intentionally contains security vulnerabilities for demonstration purposes.
DO NOT use this code in production!
"""

import os
import sqlite3
import pickle
import hashlib

# CRITICAL: Hardcoded credentials
API_KEY = "sk_live_abc123xyz789def456"
DATABASE_PASSWORD = "super_secret_password_123"
AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"

# Configuration with secrets
config = {
    "api_key": "prod_key_9876543210",
    "secret_token": "token_abcdefghijklmnop",
    "db_password": "MyP@ssw0rd2024"
}


class UserDatabase:
    """Database operations with security vulnerabilities"""
    
    def __init__(self):
        self.conn = sqlite3.connect('users.db')
        self.cursor = self.conn.cursor()
    
    # HIGH: SQL Injection vulnerability
    def get_user_by_username(self, username):
        """Vulnerable to SQL injection"""
        query = "SELECT * FROM users WHERE username = '" + username + "'"
        return self.cursor.execute(query).fetchall()
    
    # HIGH: SQL Injection with format
    def get_user_by_email(self, email):
        """Vulnerable to SQL injection via format"""
        query = "SELECT * FROM users WHERE email = '{}'".format(email)
        return self.cursor.execute(query).fetchall()
    
    # HIGH: SQL Injection with f-string
    def delete_user(self, user_id):
        """Vulnerable to SQL injection via f-string"""
        query = f"DELETE FROM users WHERE id = {user_id}"
        self.cursor.execute(query)
        self.conn.commit()
    
    # HIGH: SQL Injection in UPDATE
    def update_user_role(self, username, role):
        """Vulnerable to SQL injection"""
        query = "UPDATE users SET role = '" + role + "' WHERE username = '" + username + "'"
        self.cursor.execute(query)
        self.conn.commit()


class DataProcessor:
    """Data processing with unsafe operations"""
    
    # HIGH: Unsafe eval usage
    def calculate_expression(self, expression):
        """Dangerous use of eval"""
        result = eval(expression)
        return result
    
    # HIGH: Unsafe exec usage
    def execute_code(self, code):
        """Dangerous use of exec"""
        exec(code)
    
    # HIGH: Unsafe deserialization
    def load_data(self, data):
        """Unsafe pickle deserialization"""
        return pickle.loads(data)
    
    # MEDIUM: Weak cryptography
    def hash_password(self, password):
        """Using weak MD5 for password hashing"""
        return hashlib.md5(password.encode()).hexdigest()
    
    # MEDIUM: Weak cryptography
    def generate_token(self, user_id):
        """Using weak SHA1"""
        return hashlib.sha1(str(user_id).encode()).hexdigest()


class FileHandler:
    """File operations with path traversal vulnerabilities"""
    
    # MEDIUM: Path traversal vulnerability
    def read_user_file(self, filename):
        """Vulnerable to path traversal"""
        file_path = "/var/data/" + filename
        with open(file_path, 'r') as f:
            return f.read()
    
    # MEDIUM: Path traversal with user input
    def save_upload(self, filename, content):
        """Vulnerable to path traversal"""
        path = os.path.join("/uploads", filename)
        with open(path, 'w') as f:
            f.write(content)


class CommandExecutor:
    """Command execution with injection vulnerabilities"""
    
    # HIGH: Command injection
    def ping_host(self, hostname):
        """Vulnerable to command injection"""
        command = "ping -c 4 " + hostname
        os.system(command)
    
    # HIGH: Command injection via subprocess
    def run_script(self, script_name):
        """Vulnerable to command injection"""
        import subprocess
        subprocess.run(f"bash {script_name}", shell=True)


# MEDIUM: Debug mode enabled
DEBUG = True

# LOW: Sensitive data in print statements
def login_user(username, password):
    """Login function with password logging"""
    print(f"Attempting login for user: {username} with password: {password}")
    
    # MEDIUM: Weak password validation
    if len(password) < 6:
        return False
    
    return True


# MEDIUM: Hardcoded secret in function
def generate_jwt_token(user_id):
    """Generate JWT with hardcoded secret"""
    secret = "my_super_secret_jwt_key_12345"
    # Token generation logic here
    return f"token_for_{user_id}_signed_with_{secret}"


# LOW: Using random instead of secrets
import random

def generate_session_id():
    """Insecure random for session ID"""
    return random.randint(100000, 999999)


# CRITICAL: Private key in code
PRIVATE_KEY = """-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA1234567890abcdefghijklmnopqrstuvwxyz
-----END RSA PRIVATE KEY-----"""


if __name__ == "__main__":
    # Example usage (also vulnerable)
    db = UserDatabase()
    
    # This would be vulnerable to SQL injection
    user_input = input("Enter username: ")
    results = db.get_user_by_username(user_input)
    
    print(f"Found {len(results)} users")
    print(f"Using API key: {API_KEY}")  # MEDIUM: Logging sensitive data

# Made with Bob
