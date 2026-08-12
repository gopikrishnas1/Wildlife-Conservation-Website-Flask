import unittest
import os
from app import app, get_db_connection

# Tests
class KomodoHubTestCase(unittest.TestCase):
    def setUp(self):
        # Client
        app.config['TESTING'] = True
        self.client = app.test_client()

    def tearDown(self):
        # Cleanup
        pass

    def test_index_page(self):
        # Home
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'Endangered Species Overview', response.data)

    def test_register_page_get(self):
        # Register
        response = self.client.get('/register')
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'Register', response.data)

    def test_login_page_get(self):
        # Login
        response = self.client.get('/login')
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'Login', response.data)

    def test_404_page(self):
        # Missing page
        response = self.client.get('/nonexistent_route')
        self.assertEqual(response.status_code, 404)
        self.assertIn(b'404', response.data)

    def test_newsletter_subscription(self):
        # Newsletter
        email = "test@example.com"
        response = self.client.post('/subscribe_newsletter', data={'email': email}, follow_redirects=True)
        self.assertEqual(response.status_code, 200)
        # Messages
        self.assertTrue(b"Thank you for subscribing" in response.data or b"already subscribed" in response.data)

if __name__ == '__main__':
    unittest.main()
