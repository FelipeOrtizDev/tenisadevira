import time
import requests
from src.config.settings import API_BASE_URL, UPDATE_INTERVAL_SECONDS
from src.models.recommendation_model import RecommendationModel
from src.models.price_monitor import PriceMonitor
from src.services.data_collector import DataCollector

class IAAgent:
    def __init__(self):
        self.data_collector = DataCollector(api_base_url=API_BASE_URL)
        self.recommendation_model = RecommendationModel()
        self.price_monitor = PriceMonitor(api_base_url=API_BASE_URL)
        self.admin_token = self._get_admin_token() # Token para ações administrativas

    def _get_admin_token(self):
        # Em um ambiente de produção, isso seria um token seguro ou um método de autenticação de serviço
        # Por simplicidade, vamos simular um login de admin ou usar uma variável de ambiente
        admin_email = "admin@tenisadevira.com"
        admin_password = "adminpassword"
        try:
            response = requests.post(f"{API_BASE_URL}/auth/login", json={
                "email": admin_email,
                "password": admin_password
            })
            response.raise_for_status()
            return response.json()["token"]
        except requests.exceptions.RequestException as e:
            print(f"Erro ao obter token de administrador: {e}")
            return None

    async def update_all_sneaker_prices(self):
        if not self.admin_token:
            print("Não foi possível obter token de administrador para atualizar preços.")
            return

        print("Iniciando atualização de preços de todos os tênis...")
        all_sneakers = self.data_collector.get_all_sneakers()
        for sneaker in all_sneakers:
            try:
                await self.price_monitor.update_sneaker_prices(sneaker["id"], self.admin_token)
                time.sleep(1) # Pequena pausa para evitar sobrecarga na API
            except Exception as e:
                print(f"Erro ao atualizar preços para o tênis {sneaker["id"]}: {e}")
        print("Atualização de preços concluída.")

    async def run_recommendation_training(self):
        print("Iniciando treinamento do modelo de recomendação...")
        all_sneakers = self.data_collector.get_all_sneakers()
        self.recommendation_model.train(all_sneakers)
        print("Treinamento do modelo de recomendação concluído.")

    async def run_monitoring_and_recommendations(self):
        # Este é um loop contínuo para o agente
        while True:
            print(f"Agente de IA: Executando ciclo em {time.ctime()}...")
            
            # 1. Atualizar preços (pode ser feito em um cron job separado ou aqui)
            await self.update_all_sneaker_prices()

            # 2. Retreinar modelo de recomendação periodicamente
            await self.run_recommendation_training()

            # 3. Monitorar preços de favoritos (para usuários específicos ou todos)
            # Para este exemplo, vamos simular para um usuário, mas em produção seria para todos os usuários logados
            # user_id = "some_user_id"
            # user_token = "some_user_token"
            # self.price_monitor.monitor_favorites(user_id, user_token)

            print(f"Agente de IA: Ciclo concluído. Próximo ciclo em {UPDATE_INTERVAL_SECONDS} segundos.")
            time.sleep(UPDATE_INTERVAL_SECONDS)

if __name__ == "__main__":
    agent = IAAgent()
    import asyncio
    asyncio.run(agent.run_monitoring_and_recommendations())


