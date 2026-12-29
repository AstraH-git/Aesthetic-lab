import unittest

from app import greeting


class GreetingTests(unittest.TestCase):
    def test_default_name(self):
        self.assertEqual(greeting(), "Hello, world!")

    def test_custom_name(self):
        self.assertEqual(greeting("Aesthetic Lab"), "Hello, Aesthetic Lab!")


if __name__ == "__main__":
    unittest.main()
