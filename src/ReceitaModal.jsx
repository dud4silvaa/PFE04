import { useState, useEffect } from "react";
import { createReceita, updateReceita } from "./api";

export default function ReceitaModal({ fechar, receita, atualizarLista }) {
  const [titulo, setTitulo] = useState("");
  const [ingredientes, setIngredientes] = useState("");
  const [modoPreparo, setModoPreparo] = useState("");
  const [imagem, setImagem] = useState("");

  useEffect(() => {
    if (receita) {
      setTitulo(receita.titulo || receita.nome || "");
      const ingList = Array.isArray(receita.ingredientes)
        ? receita.ingredientes
        : (receita.ingredientes || "").split(",");
      setIngredientes(ingList.filter(Boolean).join(", "));
      setModoPreparo(receita.modoPreparo || receita.descricao || "");
      setImagem(receita.imagem || receita.imagemUrl || receita.image || "");
    } else {
      setTitulo(""); setIngredientes(""); setModoPreparo(""); setImagem("");
    }
  }, [receita]);

  async function salvar() {
    const payload = {
      titulo,
      ingredientes: ingredientes.split(",").map((i) => i.trim()).filter(Boolean),
      modoPreparo,
      ...(imagem ? { imagem } : {}),
    };

    if (receita?.id) {
      await updateReceita(receita.id, payload);
    } else {
      await createReceita(payload);
    }

    await atualizarLista();
    fechar();
  }

  return (
    <div className="modal-overlay" onClick={fechar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{receita ? "Editar Receita" : "Nova Receita"}</h2>

        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />

        <textarea
          placeholder="Ingredientes (separados por vírgula)"
          value={ingredientes}
          onChange={(e) => setIngredientes(e.target.value)}
          rows={3}
        />

        <textarea
          placeholder="Modo de preparo"
          value={modoPreparo}
          onChange={(e) => setModoPreparo(e.target.value)}
          rows={4}
        />

        <input
          type="url"
          placeholder="URL da imagem (opcional)"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
        />

        <div className="buttons">
          <button onClick={fechar}>Cancelar</button>
          <button onClick={salvar}>Salvar</button>
        </div>
      </div>
    </div>
  );
}
