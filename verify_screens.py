from playwright.sync_api import sync_playwright

def verify():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={'width': 1280, 'height': 800}) # Desktop viewport

        # 1. Login Page
        try:
            print("Navigating to Login Page...")
            page.goto("http://localhost:3000/login")
            page.wait_for_selector("text=Galsen Connect", state="visible")
            page.screenshot(path="verification_login.png", full_page=True)
            print("Login Page screenshot taken.")
        except Exception as e:
            print(f"Login Page failed: {e}")

        # 2. Dashboard (Root)
        try:
            print("Navigating to Dashboard...")
            page.goto("http://localhost:3000/")
            # Wait for content inside main
            page.wait_for_selector("text=Bonjour, Moussa", state="visible")
            page.screenshot(path="verification_dashboard.png", full_page=True)
            print("Dashboard screenshot taken.")
        except Exception as e:
            print(f"Dashboard failed: {e}")

        # 3. Coffre-fort
        try:
            print("Navigating to Coffre-fort...")
            page.goto("http://localhost:3000/coffre-fort")
            page.wait_for_selector("text=Mon Coffre-fort Numérique", state="visible")
            page.screenshot(path="verification_safe.png", full_page=True)
            print("Coffre-fort screenshot taken.")
        except Exception as e:
            print(f"Coffre-fort failed: {e}")

        # 4. Passport Tracking
        try:
            print("Navigating to Passport Tracking...")
            page.goto("http://localhost:3000/suivi-passeport")
            page.wait_for_selector("text=Suivi de demande", state="visible")
            page.screenshot(path="verification_passport.png", full_page=True)
            print("Passport Tracking screenshot taken.")
        except Exception as e:
            print(f"Passport Tracking failed: {e}")

        # 5. SenePay
        try:
            print("Navigating to SenePay...")
            page.goto("http://localhost:3000/senepay")
            # Wait for modal content
            page.wait_for_selector("text=Choisir le moyen de paiement", state="visible")
            page.screenshot(path="verification_senepay.png", full_page=True)
            print("SenePay screenshot taken.")
        except Exception as e:
            print(f"SenePay failed: {e}")

        # 6. Enterprise
        try:
            print("Navigating to Enterprise...")
            page.goto("http://localhost:3000/entreprise")
            page.wait_for_selector("text=Bonjour, Diop & Fils", state="visible")
            page.screenshot(path="verification_enterprise.png", full_page=True)
            print("Enterprise screenshot taken.")
        except Exception as e:
            print(f"Enterprise failed: {e}")

        # 7. Profile
        try:
            print("Navigating to Profile...")
            page.goto("http://localhost:3000/profil")
            page.wait_for_selector("text=Profil Citoyen", state="visible")
            page.screenshot(path="verification_profile.png", full_page=True)
            print("Profile screenshot taken.")
        except Exception as e:
            print(f"Profile failed: {e}")

        browser.close()

if __name__ == "__main__":
    verify()
