# ======================================================
# BASE IMAGE
# ======================================================
# Use slim Python image to reduce attack surface
FROM python:3.11-slim


# ======================================================
# ENVIRONMENT VARIABLES
# ======================================================
# Prevent Python from writing .pyc files
ENV PYTHONDONTWRITEBYTECODE=1

# Ensure logs are flushed immediately
ENV PYTHONUNBUFFERED=1


# ======================================================
# SYSTEM DEPENDENCIES
# ======================================================
# Install only what is strictly necessary
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*


# ======================================================
# WORKING DIRECTORY
# ======================================================
WORKDIR /app


# ======================================================
# DEPENDENCIES
# ======================================================
# Copy requirements separately to leverage Docker cache
COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt


# ======================================================
# APPLICATION CODE
# ======================================================
COPY app ./app


# ======================================================
# NON-ROOT USER (IMPORTANT)
# ======================================================
# Never run production containers as root
RUN adduser --disabled-password --gecos "" appuser
USER appuser


# ======================================================
# EXPOSE (INTERNAL ONLY)
# ======================================================
# This does NOT publish the port.
# Nginx will talk to this internally.
EXPOSE 8000


# ======================================================
# START COMMAND
# ======================================================
# No reload, no debug, single entrypoint
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
