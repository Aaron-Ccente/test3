const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ;

export const article = {
  async getAllArticles() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/article`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Error al obtener los datos");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error en getAllArticles:", error);
      return { error: error.message || "Error de red" };
    }
  },
};
