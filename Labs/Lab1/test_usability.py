"""Lab 1 usability smoke test.
Run: python test_usability.py
Requires: pip install selenium webdriver-manager
"""
from time import perf_counter
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager


def run_test(url: str) -> None:
    options = webdriver.ChromeOptions()
    options.add_argument("--headless=new")
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
    t0 = perf_counter()
    try:
        driver.get(url)
        driver.find_element(By.ID, "username").send_keys("iso_user")
        driver.find_element(By.ID, "password").send_keys("StrongPass1")
        driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        status = driver.find_element(By.ID, "feedback").text
        elapsed = perf_counter() - t0
        print({"task": "login", "seconds": round(elapsed, 3), "feedback": status})
    finally:
        driver.quit()


if __name__ == "__main__":
    run_test("http://localhost:8000/Labs/Lab1/index.html")
