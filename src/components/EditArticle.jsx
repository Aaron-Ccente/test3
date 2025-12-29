import { useState } from "react";
import { article } from "../api/article";

function EditArticle({ info, updateVoid, view }) {
  const { data } = info;
  const [articleData, setArticle] = useState({
    id: data.id,
    name: data.name,
    description: data.description,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setArticle((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancelChanges = () => {
    updateVoid({
      open: !view,
      data: { id: "", name: "", description: "" },
      updateComponent: false,
    });
  };

  const handleSubmit = async (e) =>{
    try {
    e.preventDefault();
    const response = await article.editArticle(articleData);
      if(response.success){
        updateVoid({
        open: !view,
        data: { id: "", name: "", description: "" },
        updateComponent: true,
    });
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <form className="absolute bg-black/40 min-h-screen w-full grid place-items-center" onSubmit={handleSubmit}>
      <div className="flex flex-col bg-white/90 rounded-2xl px-8 py-6 text-black text-center">
        <strong><p>Modal para editar un articulo</p></strong>
        <div className="flex">
          <label htmlFor="id">Id: </label>
          <input
            type="text"
            id="id"
            name="id"
            value={articleData.id}
            onChange={handleChange}
          />
        </div>
        <div className="flex">
          <label>Name: </label>
          <input
            type="text"
            id="name"
            name="name"
            value={articleData.name}
            onChange={handleChange}
          />
        </div>
        <div className="flex">
          <label>Description: </label>
          <input
            type="text"
            id="description"
            name="description"
            value={articleData.description}
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit" className="cursor-pointer boton boton-primary">
            Confirmar
          </button>
          <button
            type="button"
            onClick={handleCancelChanges}
            className="cursor-pointer boton boton-secondary"
          >
            Cancelar
          </button>
        </div>
      </div>
    </form>
  );
}

export default EditArticle;
