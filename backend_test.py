#!/usr/bin/env python3
"""
Backend API Testing Script for Lokatani Marketplace
Tests all FastAPI endpoints and MongoDB connectivity
"""

import requests
import json
import sys
from datetime import datetime
import os
from pathlib import Path

# Load environment variables to get the correct backend URL
def load_env_file(file_path):
    env_vars = {}
    if os.path.exists(file_path):
        with open(file_path, 'r') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, value = line.split('=', 1)
                    env_vars[key] = value.strip('"')
    return env_vars

# Get backend URL from frontend environment
frontend_env = load_env_file('/app/frontend/.env')
BACKEND_URL = frontend_env.get('EXPO_PUBLIC_BACKEND_URL', 'http://localhost:8001')
API_BASE_URL = f"{BACKEND_URL}/api"

print(f"Testing backend at: {API_BASE_URL}")
print("=" * 60)

def test_root_endpoint():
    """Test GET /api/ endpoint"""
    print("\n1. Testing Root Endpoint (GET /api/)")
    print("-" * 40)
    
    try:
        response = requests.get(f"{API_BASE_URL}/", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Hello World":
                print("✅ Root endpoint working correctly")
                return True
            else:
                print("❌ Root endpoint returned unexpected message")
                return False
        else:
            print(f"❌ Root endpoint failed with status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Root endpoint request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Root endpoint returned invalid JSON: {e}")
        return False

def test_get_status_endpoint():
    """Test GET /api/status endpoint"""
    print("\n2. Testing Get Status Endpoint (GET /api/status)")
    print("-" * 40)
    
    try:
        response = requests.get(f"{API_BASE_URL}/status", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {data}")
            
            if isinstance(data, list):
                print(f"✅ Get status endpoint working correctly (returned {len(data)} items)")
                return True
            else:
                print("❌ Get status endpoint should return a list")
                return False
        else:
            print(f"❌ Get status endpoint failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Get status endpoint request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Get status endpoint returned invalid JSON: {e}")
        return False

def test_post_status_endpoint():
    """Test POST /api/status endpoint"""
    print("\n3. Testing Post Status Endpoint (POST /api/status)")
    print("-" * 40)
    
    test_data = {
        "client_name": "test_client_lokatani"
    }
    
    try:
        response = requests.post(
            f"{API_BASE_URL}/status", 
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {data}")
            
            # Validate response structure
            required_fields = ["id", "client_name", "timestamp"]
            if all(field in data for field in required_fields):
                if data["client_name"] == test_data["client_name"]:
                    print("✅ Post status endpoint working correctly")
                    return True, data
                else:
                    print("❌ Post status endpoint returned wrong client_name")
                    return False, None
            else:
                print(f"❌ Post status endpoint missing required fields: {required_fields}")
                return False, None
        else:
            print(f"❌ Post status endpoint failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Post status endpoint request failed: {e}")
        return False, None
    except json.JSONDecodeError as e:
        print(f"❌ Post status endpoint returned invalid JSON: {e}")
        return False, None

def test_mongodb_connectivity():
    """Test MongoDB connectivity by creating and retrieving data"""
    print("\n4. Testing MongoDB Connectivity")
    print("-" * 40)
    
    # First create a status check
    post_success, created_data = test_post_status_endpoint()
    if not post_success:
        print("❌ MongoDB connectivity test failed - could not create data")
        return False
    
    # Then retrieve all status checks to verify data persistence
    try:
        response = requests.get(f"{API_BASE_URL}/status", timeout=10)
        if response.status_code == 200:
            data = response.json()
            
            # Check if our created data is in the response
            found_our_data = False
            for item in data:
                if item.get("client_name") == "test_client_lokatani":
                    found_our_data = True
                    break
            
            if found_our_data:
                print("✅ MongoDB connectivity working - data persisted and retrieved successfully")
                return True
            else:
                print("❌ MongoDB connectivity issue - created data not found in retrieval")
                return False
        else:
            print("❌ MongoDB connectivity test failed - could not retrieve data")
            return False
            
    except Exception as e:
        print(f"❌ MongoDB connectivity test failed: {e}")
        return False

def test_cors_headers():
    """Test CORS configuration"""
    print("\n5. Testing CORS Configuration")
    print("-" * 40)
    
    try:
        # Test preflight request
        response = requests.options(f"{API_BASE_URL}/", timeout=10)
        print(f"OPTIONS Status Code: {response.status_code}")
        
        # Check CORS headers
        cors_headers = {
            'Access-Control-Allow-Origin': response.headers.get('Access-Control-Allow-Origin'),
            'Access-Control-Allow-Methods': response.headers.get('Access-Control-Allow-Methods'),
            'Access-Control-Allow-Headers': response.headers.get('Access-Control-Allow-Headers'),
        }
        
        print("CORS Headers:")
        for header, value in cors_headers.items():
            print(f"  {header}: {value}")
        
        # Check if CORS is properly configured
        if cors_headers['Access-Control-Allow-Origin']:
            print("✅ CORS is configured")
            return True
        else:
            print("❌ CORS headers not found")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ CORS test failed: {e}")
        return False

def test_json_responses():
    """Test that all endpoints return proper JSON responses"""
    print("\n6. Testing JSON Response Format")
    print("-" * 40)
    
    endpoints_to_test = [
        ("GET", f"{API_BASE_URL}/"),
        ("GET", f"{API_BASE_URL}/status"),
    ]
    
    all_json_valid = True
    
    for method, url in endpoints_to_test:
        try:
            if method == "GET":
                response = requests.get(url, timeout=10)
            
            content_type = response.headers.get('content-type', '')
            print(f"{method} {url}: Content-Type = {content_type}")
            
            if 'application/json' in content_type:
                try:
                    response.json()  # Try to parse JSON
                    print(f"  ✅ Valid JSON response")
                except json.JSONDecodeError:
                    print(f"  ❌ Invalid JSON response")
                    all_json_valid = False
            else:
                print(f"  ❌ Not JSON content type")
                all_json_valid = False
                
        except requests.exceptions.RequestException as e:
            print(f"  ❌ Request failed: {e}")
            all_json_valid = False
    
    if all_json_valid:
        print("✅ All endpoints return proper JSON responses")
        return True
    else:
        print("❌ Some endpoints have JSON response issues")
        return False

def run_all_tests():
    """Run all backend tests and return summary"""
    print("LOKATANI MARKETPLACE - BACKEND API TESTING")
    print("=" * 60)
    
    test_results = {
        "root_endpoint": test_root_endpoint(),
        "get_status": test_get_status_endpoint(),
        "post_status": test_post_status_endpoint()[0],
        "mongodb_connectivity": test_mongodb_connectivity(),
        "cors_configuration": test_cors_headers(),
        "json_responses": test_json_responses()
    }
    
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(test_results)
    
    for test_name, result in test_results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend tests passed! Backend is working correctly.")
        return True
    else:
        print("⚠️  Some backend tests failed. Check the details above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)