import requests
import time
from datetime import datetime
from typing import List, Dict

class PriceMonitor:
    def __init__(self, api_base_url: str):
        self.api_base_url = api_base_url

    def get_user_favorites(self, user_id: str, token: str) -> List[Dict]:
        headers = {
            "Authorization": f"Bearer {token}"
        }
        response = requests.get(f"{self.api_base_url}/sneakers/user/favorites", headers=headers)
        response.raise_for_status()
        return response.json()

    def get_sneaker_prices(self, sneaker_id: str) -> List[Dict]:
        response = requests.get(f"{self.api_base_url}/stores/prices/{sneaker_id}")
        response.raise_for_status()
        return response.json()

    def update_sneaker_prices(self, sneaker_id: str, token: str):
        headers = {
            "Authorization": f"Bearer {token}"
        }
        response = requests.post(f"{self.api_base_url}/sneakers/{sneaker_id}/update-prices", headers=headers)
        response.raise_for_status()
        print(f"Preços para o tênis {sneaker_id} atualizados com sucesso.")

    def monitor_favorites(self, user_id: str, token: str):
        favorites = self.get_user_favorites(user_id, token)
        for fav in favorites:
            sneaker_id = fav["sneakerId"]
            current_prices = self.get_sneaker_prices(sneaker_id)
            
            # Lógica para comparar preços e notificar (simplificado)
            if current_prices:
                cheapest_price = min(p["price"] for p in current_prices)
                print(f"Tênis {fav["sneaker"]["name"]}: Preço mais baixo atual: {cheapest_price}")
                # Aqui poderia haver uma lógica para verificar se o preço caiu e enviar uma notificação
            else:
                print(f"Nenhum preço encontrado para o tênis {fav["sneaker"]["name"]}")

    def run_price_monitoring(self, user_id: str, token: str, interval_seconds: int):
        while True:
            print(f"[{datetime.now()}] Monitorando favoritos para o usuário {user_id}...")
            self.monitor_favorites(user_id, token)
            time.sleep(interval_seconds)

# Exemplo de uso (para testes)
if __name__ == "__main__":
    # Este exemplo requer um backend rodando e um token JWT válido
    # Para fins de teste, você precisaria de um usuário e um token gerado pelo backend
    API_BASE = "http://localhost:3000/api"
    TEST_USER_ID = "algum_id_de_usuario"
    TEST_JWT_TOKEN = "seu_token_jwt_aqui"

    # monitor = PriceMonitor(API_BASE)
    # monitor.run_price_monitoring(TEST_USER_ID, TEST_JWT_TOKEN, 60)
    print("PriceMonitor pronto para uso.")

