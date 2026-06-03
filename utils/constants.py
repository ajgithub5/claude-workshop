# Application Configuration
APP_NAME = "Task Manager"
APP_VERSION = "1.0.0"
DEBUG = True

# Database Configuration
DB_HOST = "localhost"
DB_PORT = 5432
DB_NAME = "task_db"
DB_USER = "admin"

# API Configuration
API_BASE_URL = "http://localhost:8000"
API_TIMEOUT = 30
MAX_RETRIES = 3

# User Configuration
MAX_USERNAME_LENGTH = 50
MIN_PASSWORD_LENGTH = 8
MAX_PASSWORD_LENGTH = 128
MAX_EMAIL_LENGTH = 254

# Task Configuration
MAX_TASK_TITLE_LENGTH = 200
MAX_TASK_DESCRIPTION_LENGTH = 5000
DEFAULT_TASK_PRIORITY = "medium"

TASK_PRIORITIES = [
    "low",
    "medium",
    "high",
    "urgent"
]

TASK_STATUSES = [
    "pending",
    "in_progress",
    "completed",
    "archived"
]

# Date and Time Formats
DATE_FORMAT = "%Y-%m-%d"
TIME_FORMAT = "%H:%M:%S"
DATETIME_FORMAT = "%Y-%m-%d %H:%M:%S"

# Pagination
DEFAULT_PAGE_SIZE = 20
MAX_PAGE_SIZE = 100

# Error Messages
ERROR_INVALID_EMAIL = "Invalid email address"
ERROR_INVALID_PASSWORD = "Password does not meet security requirements"
ERROR_TASK_NOT_FOUND = "Task not found"
ERROR_UNAUTHORIZED = "Unauthorized access"
ERROR_SERVER_ERROR = "An unexpected error occurred"

# Success Messages
SUCCESS_TASK_CREATED = "Task created successfully"
SUCCESS_TASK_UPDATED = "Task updated successfully"
SUCCESS_TASK_DELETED = "Task deleted successfully"
SUCCESS_LOGIN = "Login successful"
