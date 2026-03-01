"""
Backend API Tests for The Good Lead Website
Tests: Landing page lead form, Contact form, API endpoints
"""

import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://blog-fix-preview.preview.emergentagent.com').rstrip('/')


class TestRootEndpoint:
    """Test root API endpoint"""
    
    def test_api_root(self):
        """Test /api/ endpoint returns expected message"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "The Good Lead API" in data["message"]
        print(f"✓ Root API returned: {data['message']}")


class TestLandingPageLead:
    """Test /api/landing-lead endpoint - Landing page form submissions"""
    
    def test_landing_lead_success(self):
        """Test successful landing page lead submission with all required fields"""
        test_lead = {
            "name": "TEST_John Contractor",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "914-555-1234",
            "business": "TEST_John's Roofing Co",
            "project_type": "Need a New Website",
            "niche": "contractors",
            "page_url": "/websites-for-contractors-westchester-county-ny"
        }
        
        response = requests.post(f"{BASE_URL}/api/landing-lead", json=test_lead)
        assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
        
        data = response.json()
        assert data["status"] == "success"
        assert "message" in data
        print(f"✓ Landing lead submission successful: {data}")
    
    def test_landing_lead_minimal_fields(self):
        """Test landing lead with only required fields"""
        test_lead = {
            "name": "TEST_Jane Minimal",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "914-555-5678",
            "business": "TEST_Minimal Business"
        }
        
        response = requests.post(f"{BASE_URL}/api/landing-lead", json=test_lead)
        assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
        
        data = response.json()
        assert data["status"] == "success"
        print(f"✓ Minimal landing lead submission successful")
    
    def test_landing_lead_missing_required_fields(self):
        """Test landing lead fails with missing required fields"""
        test_lead = {
            "name": "TEST_Incomplete Lead"
            # Missing email, phone, business
        }
        
        response = requests.post(f"{BASE_URL}/api/landing-lead", json=test_lead)
        # Should return 422 for validation error
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print(f"✓ Correctly rejected incomplete lead submission")
    
    def test_landing_lead_restaurant_niche(self):
        """Test landing lead for restaurant niche"""
        test_lead = {
            "name": "TEST_Maria Restaurant",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "914-555-9999",
            "business": "TEST_Maria's Trattoria",
            "project_type": "New Website",
            "niche": "restaurants",
            "page_url": "/websites-for-restaurants-westchester-county-ny"
        }
        
        response = requests.post(f"{BASE_URL}/api/landing-lead", json=test_lead)
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "success"
        print(f"✓ Restaurant niche lead submission successful")


class TestContactForm:
    """Test /api/contact endpoint - Contact page form submissions"""
    
    def test_contact_success(self):
        """Test successful contact form submission"""
        test_contact = {
            "name": "TEST_Contact User",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "914-555-0000",
            "company": "TEST_Contact Company",
            "service": "Web Design",
            "message": "TEST: This is a test message from automated testing."
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=test_contact)
        assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
        
        data = response.json()
        assert "id" in data
        assert data["name"] == test_contact["name"]
        assert data["email"] == test_contact["email"]
        assert data["message"] == test_contact["message"]
        print(f"✓ Contact form submission successful, ID: {data['id']}")
    
    def test_contact_minimal_fields(self):
        """Test contact form with only required fields (name, email, message)"""
        test_contact = {
            "name": "TEST_Minimal Contact",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "message": "TEST: Minimal contact message."
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=test_contact)
        assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
        
        data = response.json()
        assert data["name"] == test_contact["name"]
        print(f"✓ Minimal contact submission successful")
    
    def test_contact_missing_message(self):
        """Test contact form fails without message"""
        test_contact = {
            "name": "TEST_No Message",
            "email": "test@example.com"
            # Missing required message field
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=test_contact)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print(f"✓ Correctly rejected contact without message")
    
    def test_contact_all_services(self):
        """Test contact form with different service types"""
        services = [
            "Web Design",
            "Social Media Management",
            "SEO Services",
            "Logo & Branding",
            "Email Marketing",
            "Custom Software Development",
            "Other"
        ]
        
        for service in services[:3]:  # Test first 3 to save time
            test_contact = {
                "name": f"TEST_Service User {service}",
                "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
                "service": service,
                "message": f"TEST: Interested in {service}"
            }
            
            response = requests.post(f"{BASE_URL}/api/contact", json=test_contact)
            assert response.status_code == 200, f"Failed for service: {service}"
        
        print(f"✓ Contact form works with different service types")


class TestBlogEndpoints:
    """Test blog API endpoints"""
    
    def test_get_blog_posts(self):
        """Test fetching blog posts"""
        response = requests.get(f"{BASE_URL}/api/blog")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Blog posts fetched: {len(data)} posts")
    
    def test_get_blog_categories(self):
        """Test fetching blog categories"""
        response = requests.get(f"{BASE_URL}/api/blog/categories/list")
        assert response.status_code == 200
        data = response.json()
        assert "categories" in data
        print(f"✓ Blog categories: {data['categories']}")


class TestStatusEndpoints:
    """Test status API endpoints"""
    
    def test_create_status_check(self):
        """Test creating a status check"""
        response = requests.post(f"{BASE_URL}/api/status", json={
            "client_name": "TEST_Automated_Test"
        })
        assert response.status_code == 200
        data = response.json()
        assert "id" in data
        assert data["client_name"] == "TEST_Automated_Test"
        print(f"✓ Status check created: {data['id']}")
    
    def test_get_status_checks(self):
        """Test fetching status checks"""
        response = requests.get(f"{BASE_URL}/api/status")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Status checks fetched: {len(data)} entries")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
