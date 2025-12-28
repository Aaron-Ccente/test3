import { useState } from "react";

function EditArticle({ id, name, description }) {
  const [article, setArticle] = useState({
    id: id,
    name: name,
    description: description,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setArticle((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
      <label>Id: </label>
      <input
        type="text"
        id="id"
        name="id"
        value={article.id}
        onChange={() => handleChange()}
      />
      <label>Name: </label>
      <input
        type="text"
        id="name"
        name="name"
        value={article.name}
        onChange={() => handleChange()}
      />
      <label>Description: </label>
      <input
        type="text"
        id="description"
        name="description"
        value={article.description}
        onChange={() => handleChange()}
      />
      <button type="submit">Confirmar</button>
      <button type="button">Cancelar</button>
    </form>
  );
}

export default EditArticle;
