import requests
from typing import List, Dict
from ..config.settings import API_BASE_URL

class DataCollector:
    def __init__(self, api_base_url: str = API_BASE_URL):
        self.api_base_url = api_base_url

    def get_all_sneakers(self) -> List[Dict]:
        try:
            response = requests.get(f"{self.api_base_url}/sneakers/search?limit=1000") # Ajustar limite conforme necessário
            response.raise_for_status()
            return response.json()["sneakers"]
        except requests.exceptions.RequestException as e:
            print(f"Erro ao buscar todos os tênis: {e}")
            return []

    def get_user_preferences(self, user_id: str, token: str) -> Dict:
        headers = {
            "Authorization": f"Bearer {token}"
        }
        try:
            response = requests.get(f"{self.api_base_url}/users/{user_id}/preferences", headers=headers)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"Erro ao buscar preferências do usuário {user_id}: {e}")
            return {}

    def get_search_history(self, user_id: str, token: str) -> List[Dict]:
        headers = {
            "Authorization": f"Bearer {token}"
        }
        try:
            response = requests.get(f"{self.api_base_url}/users/{user_id}/search-history", headers=headers)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"Erro ao buscar histórico de busca do usuário {user_id}: {e}")
            return []


