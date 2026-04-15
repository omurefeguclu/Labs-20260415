from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

def test_form_usability(html_file, test_name):
    driver = webdriver.Chrome()
    driver.get(f'file:///path/to/your/{html_file}')
    
    start_time = time.time()
    
    try:
        # Wait for form to load
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.TAG_NAME, "form"))
        )
        
        # Fill form
        username_field = driver.find_element(By.NAME, "username")
        username_field.send_keys("admin")
        
        password_field = driver.find_element(By.NAME, "pass") if "original" in html_file else driver.find_element(By.ID, "password")
        password_field.send_keys("password")
        
        # Submit
        submit_button = driver.find_element(By.CSS_SELECTOR, "input[type='submit']") if "original" in html_file else driver.find_element(By.TAG_NAME, "button")
        submit_button.click()
        
        # Wait for response
        time.sleep(2)
        
        end_time = time.time()
        task_time = end_time - start_time
        
        print(f"{test_name} - Task completion time: {task_time:.2f} seconds")
        
        return task_time
        
    except Exception as e:
        print(f"Error in {test_name}: {e}")
        return None
    finally:
        driver.quit()

def main():
    original_time = test_form_usability("original.html", "Original Form")
    improved_time = test_form_usability("improved.html", "Improved Form")
    
    if original_time and improved_time:
        improvement = ((original_time - improved_time) / original_time) * 100
        print(f"Usability improvement: {improvement:.1f}% faster task completion")

if __name__ == "__main__":
    main()