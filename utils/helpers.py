from datetime import datetime


def format_date(date_obj, format_str="%B %d, %Y"):
    """
    Format a date object into a readable string.

    Args:
        date_obj: datetime object or string in ISO format
        format_str: desired output format (default: "Month Day, Year")

    Returns:
        Formatted date string
    """
    if isinstance(date_obj, str):
        date_obj = datetime.fromisoformat(date_obj)

    return date_obj.strftime(format_str)


def format_time(time_obj, include_seconds=False):
    """
    Format a time object into a readable string.

    Args:
        time_obj: datetime object
        include_seconds: whether to include seconds in output

    Returns:
        Formatted time string (HH:MM or HH:MM:SS)
    """
    format_str = "%H:%M:%S" if include_seconds else "%H:%M"
    return time_obj.strftime(format_str)


def get_relative_time(date_obj):
    """
    Get relative time description (e.g., '2 hours ago', 'in 3 days').

    Args:
        date_obj: datetime object to compare with now

    Returns:
        Relative time string
    """
    now = datetime.now()
    diff = now - date_obj

    seconds = diff.total_seconds()

    if seconds < 60:
        return "just now"
    elif seconds < 3600:
        minutes = int(seconds / 60)
        return f"{minutes} minute{'s' if minutes > 1 else ''} ago"
    elif seconds < 86400:
        hours = int(seconds / 3600)
        return f"{hours} hour{'s' if hours > 1 else ''} ago"
    else:
        days = int(seconds / 86400)
        return f"{days} day{'s' if days > 1 else ''} ago"
