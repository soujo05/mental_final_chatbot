import requests
import json

# Test registration
url = "http://localhost:8000/api/auth/register"
data = {
    "email": "test@example.com",
    "username": "testuser",
    "password": "testpass",
    "first_name": "Test",
    "last_name": "User"
}

try:
    response = requests.post(url, json=data)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")




