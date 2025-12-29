import { useState, useEffect } from "react";
import { article } from "../api/article";
import EditArticle from "./EditArticle";

export default function ViewCases() {
  const [cases, setCases] = useState([
    {
      id: "",
      name: "",
      description: "",
    },
  ]);
  const [editArticleModal, setEditArticleModal] = useState({
    open: false,
    data: { id: "", name: "", description: "" },
    updateComponent: false,
  });
  const [deleteArt, setDeleteArt] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await article.getAllArticles();
        setCases(data.data);
      } catch (error) {
        console.log(error);
      }
    };
    loadData();
  }, [editArticleModal.updateComponent, deleteArt]);

  const handleViewModalConfirmEdit = ({ id, name, description }) => {
    setEditArticleModal({
      open: true,
      data: { id: id, name: name, description: description },
      updateComponent: false,
    });
  };

const handleViewModalConfirmDelete = ({ id }) => {
  if (confirm("¿Seguro de eliminar este artículo?")) {
    article.deleteArticle(id);
    setDeleteArt(!deleteArt);
  }
};


  return (
    <div className="relative w-full flex justify-center items-center px-10">
      <table className="bg-white/10 p-5 w-full text-center">
        <caption className="text-2xl font-bold mb-4">
          Tabla para mostrar los articulos
        </caption>
        <thead>
          <tr>
            <th className="px-4">id</th>
            <th className="px-4">name</th>
            <th className="px-4">description</th>
            <th className="px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((element) => (
            <tr key={element.id}>
              <td>{element.id}</td>
              <td>{element.name}</td>
              <td>{element.description}</td>
              <td className="h-10 ">
                <button
                  type="button"
                  onClick={() => handleViewModalConfirmEdit(element)}
                  className="boton boton-primary mr-2"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModalConfirmDelete(element)}
                  className="boton boton-secondary"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {editArticleModal.open && (
        <EditArticle
          info={editArticleModal}
          updateVoid={setEditArticleModal}
          view={editArticleModal.open}
        />
      )}
    </div>
  );
}
