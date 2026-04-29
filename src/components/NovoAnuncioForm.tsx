import { useState, type FormEvent } from "react";
import { categorias } from "../data/mockData";
import type { Anuncio, Categoria } from "../types";

type Props = {
  userId: string;
  onCreate: (anuncio: Anuncio) => void;
};

export function NovoAnuncioForm({ userId, onCreate }: Props) {
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("Compra e Venda");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!titulo.trim() || !descricao.trim() || !whatsapp.trim()) return;
    const agora = new Date();
    const expira = new Date();
    expira.setDate(expira.getDate() + 30);
    onCreate({
      id: crypto.randomUUID(),
      titulo,
      categoria,
      descricao,
      preco: preco ? Number(preco) : undefined,
      fotos: ["upload-pendente"],
      whatsappContato: whatsapp,
      userId,
      status: "PENDENTE",
      destacado: false,
      visualizacoes: 0,
      criadoEm: agora.toISOString().slice(0, 10),
      expiraEm: expira.toISOString().slice(0, 10),
    });
    setTitulo("");
    setDescricao("");
    setPreco("");
    setWhatsapp("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5">
      <h3 className="text-xl font-black text-stone-950">Criar novo anúncio</h3>
      <input value={titulo} onChange={(event) => setTitulo(event.target.value)} placeholder="Título" className="w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#145a32]" />
      <select value={categoria} onChange={(event) => setCategoria(event.target.value as Categoria)} className="w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#145a32]">
        {categorias.map((item) => <option key={item}>{item}</option>)}
      </select>
      <textarea value={descricao} onChange={(event) => setDescricao(event.target.value)} placeholder="Descrição" rows={4} className="w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#145a32]" />
      <div className="grid gap-4 sm:grid-cols-2">
        <input value={preco} onChange={(event) => setPreco(event.target.value)} placeholder="Preço opcional" type="number" className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#145a32]" />
        <input value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="WhatsApp com DDD" className="rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-[#145a32]" />
      </div>
      <label className="block rounded-2xl border border-dashed border-stone-300 p-4 text-sm text-stone-500">Upload de foto: no backend real, enviar para Cloudinary e salvar a URL no anúncio.</label>
      <button className="w-full rounded-full bg-[#145a32] px-5 py-3 font-bold text-white transition hover:bg-[#0f4727]">Enviar para moderação</button>
    </form>
  );
}