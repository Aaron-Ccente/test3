import { useState } from "react";
import { useEffect } from "react";
import { article } from "../api/article";

export default function ViewCases() {
  const [cases, setCases] = useState([
    {
      id: "",
      name: "",
      description: "",
    },
  ]);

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
  }, []);
  const handleViewModalConfirmEdit = ({id, name, description}) =>{
    console.log(id, name, description)
  }

  const handleViewModalConfirmDelete = ({id}) =>{
    console.log(id)
  }

  return (
    <table className="bg-white/10 p-5">
      <caption className="text-2xl font-bold mb-4">Tabla para mostrar los articulos</caption>
      <thead>
        <tr >
          <th className="px-4">id</th>
          <th className="px-4">name</th>
          <th className="px-4">description</th>
          <th className="px-4">Actions</th>
        </tr>
      </thead>
      <tbody>
        {cases.map((element, index) => (
          <tr key={index}>
            <td>{element.id}</td>
            <td>{element.name}</td>
            <td>{element.description}</td>
            <td>
                <button type="button" onClick={()=>handleViewModalConfirmEdit(element)}>Editar</button>
                <button type="button" onClick={()=>handleViewModalConfirmDelete(element)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
