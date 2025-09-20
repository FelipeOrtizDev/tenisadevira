import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import linear_kernel

class RecommendationModel:
    def __init__(self):
        self.tfidf_vectorizer = TfidfVectorizer(stop_words="portuguese")
        self.cosine_similarities = None
        self.sneakers_df = None
        self.indices = None

    def train(self, sneakers_data: list):
        if not sneakers_data:
            print("Nenhum dado de tênis fornecido para treinamento.")
            return

        self.sneakers_df = pd.DataFrame(sneakers_data)
        self.sneakers_df["description_combined"] = self.sneakers_df["name"] + " " + \
                                                  self.sneakers_df["brand"] + " " + \
                                                  self.sneakers_df["model"] + " " + \
                                                  self.sneakers_df["style"].fillna("") + " " + \
                                                  self.sneakers_df["description"].fillna("")

        self.tfidf_matrix = self.tfidf_vectorizer.fit_transform(self.sneakers_df["description_combined"])
        self.cosine_similarities = linear_kernel(self.tfidf_matrix, self.tfidf_matrix)
        self.indices = pd.Series(self.sneakers_df.index, index=self.sneakers_df["id"]).drop_duplicates()

    def get_recommendations(self, sneaker_id: str, num_recommendations: int = 5):
        if self.indices is None or sneaker_id not in self.indices:
            return []

        idx = self.indices[sneaker_id]
        sim_scores = list(enumerate(self.cosine_similarities[idx]))
        sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
        sim_scores = sim_scores[1:num_recommendations+1]  # Excluir o próprio tênis

        sneaker_indices = [i[0] for i in sim_scores]
        return self.sneakers_df.iloc[sneaker_indices].to_dict(orient="records")

# Exemplo de uso (para testes)
if __name__ == "__main__":
    sample_sneakers = [
        {"id": "s1", "name": "Nike Air Max 90", "brand": "Nike", "model": "Air Max 90", "description": "Tênis casual e esportivo", "style": "streetwear"},
        {"id": "s2", "name": "Adidas Ultraboost 21", "brand": "Adidas", "model": "Ultraboost 21", "description": "Tênis de corrida de alta performance", "style": "esportivo"},
        {"id": "s3", "name": "Nike Dunk Low", "brand": "Nike", "model": "Dunk Low", "description": "Tênis de skate e casual", "style": "streetwear"},
        {"id": "s4", "name": "Puma Suede Classic", "brand": "Puma", "model": "Suede Classic", "description": "Tênis clássico casual", "style": "casual"},
        {"id": "s5", "name": "Adidas Stan Smith", "brand": "Adidas", "model": "Stan Smith", "description": "Tênis casual icônico", "style": "casual"},
    ]

    model = RecommendationModel()
    model.train(sample_sneakers)

    recommendations = model.get_recommendations("s1")
    print("Recomendações para Nike Air Max 90:", recommendations)

    recommendations = model.get_recommendations("s2")
    print("Recomendações para Adidas Ultraboost 21:", recommendations)


