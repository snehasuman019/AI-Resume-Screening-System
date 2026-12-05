_model = None


def get_embedding_model():
    """Lazy-load SentenceTransformer so the API binds its port quickly on startup."""
    global _model
    if _model is None:
        from sentence_transformers import SentenceTransformer

        _model = SentenceTransformer("all-MiniLM-L6-v2")
    return _model


def get_embedding(text):
    model = get_embedding_model()
    embedding = model.encode(text)
    return embedding