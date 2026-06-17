import json
import urllib.request
import urllib.error
import time

def run_tests():
    base_url = "http://localhost:8000"
    
    # Check health / root endpoint
    print("Testing root endpoint...")
    try:
        with urllib.request.urlopen(f"{base_url}/") as response:
            data = json.loads(response.read().decode())
            print("Root Response:", data)
    except urllib.error.URLError as e:
        print(f"Failed to connect to backend: {e}")
        print("Please ensure your backend server is running on port 8000.")
        return

    # Checkin payload (Low Risk Case)
    payload_low = {
        "name": "Alex",
        "mood_score": 8,
        "journal_text": "I had a wonderful day today. Finished my tasks early and went for a run. Feeling very stable.",
        "typing_speed": 45.0,
        "pause_count": 2,
        "backspace_count": 4,
        "voice_energy": 65.0,
        "speech_rate": 95.0
    }
    
    # Checkin payload (High Risk Case)
    payload_high = {
        "name": "Alex Under Stress",
        "mood_score": 2,
        "journal_text": "I feel so stressed, tired, and overwhelmed. This burnout is exhausting and I can't sleep at all. Too much pressure.",
        "typing_speed": 15.0,
        "pause_count": 12,
        "backspace_count": 15,
        "voice_energy": 30.0,
        "speech_rate": 70.0
    }

    headers = {'Content-Type': 'application/json'}

    # 1. Post Low Risk Check-in
    print("\nPosting low-risk check-in...")
    req = urllib.request.Request(
        f"{base_url}/checkin",
        data=json.dumps(payload_low).encode(),
        headers=headers,
        method="POST"
    )
    try:
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode())
            print(f"Status Code: {response.status}")
            print(f"Risk Score: {res_data['risk_score']} | Risk Level: {res_data['risk_level']}")
            print(f"Explanation: {res_data['explanation']}")
            print(f"Recommendation: {res_data['recommendation']}")
    except urllib.error.HTTPError as e:
        print(f"HTTP Error: {e.code} - {e.read().decode()}")
        return

    # 2. Post High Risk Check-in
    print("\nPosting high-risk check-in...")
    req = urllib.request.Request(
        f"{base_url}/checkin",
        data=json.dumps(payload_high).encode(),
        headers=headers,
        method="POST"
    )
    try:
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode())
            print(f"Status Code: {response.status}")
            print(f"Risk Score: {res_data['risk_score']} | Risk Level: {res_data['risk_level']}")
            print(f"Explanation: {res_data['explanation']}")
            print(f"Recommendation: {res_data['recommendation']}")
    except urllib.error.HTTPError as e:
        print(f"HTTP Error: {e.code} - {e.read().decode()}")
        return

    # 3. Get Check-ins List
    print("\nFetching all check-ins...")
    try:
        with urllib.request.urlopen(f"{base_url}/checkins") as response:
            checkins = json.loads(response.read().decode())
            print(f"Retrieved {len(checkins)} check-ins from database:")
            for c in checkins:
                print(f"- {c['name']} (Score: {c['risk_score']} | Level: {c['risk_level']}) logged at {c['created_at']}")
    except urllib.error.URLError as e:
        print(f"Failed to fetch check-ins list: {e}")

if __name__ == "__main__":
    run_tests()
