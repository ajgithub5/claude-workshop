import re


def validate_email(email):
    """
    Validate if a string is a valid email address.

    Args:
        email: email address string to validate

    Returns:
        True if valid email format, False otherwise
    """
    if not isinstance(email, str) or not email.strip():
        return False

    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None


def validate_password(password, min_length=8):
    """
    Validate if a password meets security requirements.

    Args:
        password: password string to validate
        min_length: minimum password length (default: 8)

    Returns:
        Tuple of (is_valid, error_message)
    """
    if not isinstance(password, str):
        return False, "Password must be a string"

    if len(password) < min_length:
        return False, f"Password must be at least {min_length} characters long"

    if not re.search(r'[A-Z]', password):
        return False, "Password must contain at least one uppercase letter"

    if not re.search(r'[a-z]', password):
        return False, "Password must contain at least one lowercase letter"

    if not re.search(r'[0-9]', password):
        return False, "Password must contain at least one digit"

    return True, "Password is valid"


def validate_phone(phone):
    """
    Validate if a string is a valid phone number.

    Args:
        phone: phone number string to validate

    Returns:
        True if valid phone format, False otherwise
    """
    if not isinstance(phone, str):
        return False

    pattern = r'^[+]?[0-9\s\-()]{10,}$'
    cleaned = re.sub(r'[\s\-()]+', '', phone)
    return len(cleaned) >= 10 and re.match(r'^[+]?[0-9]{10,}$', cleaned) is not None


def validate_url(url):
    """
    Validate if a string is a valid URL.

    Args:
        url: URL string to validate

    Returns:
        True if valid URL format, False otherwise
    """
    if not isinstance(url, str):
        return False

    pattern = r'^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$'
    return re.match(pattern, url) is not None
