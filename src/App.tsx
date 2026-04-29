import { useMemo, useState } from "react";
import { BannerRotativo } from "./components/BannerRotativo";
import { CadastroForm } from "./components/CadastroForm";
import { FeedAnuncios } from "./components/FeedAnuncios";
import { FiltroCategorias } from "./components/FiltroCategorias";
import { ForgotPassword } from "./components/ForgotPassword";
import { LoginForm } from "./components/LoginForm";
import { NovoAnuncioForm } from "./components/NovoAnuncioForm";
import { PlanosCard } from "./components/PlanosCard";
import { banners, categorias, initialAnuncios, users as initialUsers } from "./data/mockData";
import type { Anuncio, Categoria, User } from "./types";

type View = "home" | "sobre" | "painel" | "admin" | "lancamento" | "detalhe" | "login" | "cadastro" | "forgot";

function Hero({ onNavigate, isLoggedIn }: { onNavigate: (view: View) => void; isLoggedIn: boolean }) {
  return (
    <section className="relative overflow-hidden bg-[#0e3d25] text-white">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(120deg,transparent_0%,transparent_45%,#f47a20_45%,#f47a20_47%,transparent_47%)]" />
      <div className="mx-auto grid min-h-[78vh] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10 animate-rise space-y-6">
          <p className="text-lg font-black uppercase tracking-[0.24em] text-[#f5c36b]">Mural MS</p>
          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl">Mural Digital Mundo Novo</h1>
            <p className="max-w-xl text-lg leading-8 text-emerald-50">Tudo que acontece em Mundo Novo, em um só lugar. Classificados, vagas, serviços, imóveis e promoções locais direto no celular.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button onClick={() => onNavigate(isLoggedIn ? "painel" : "login")} className="rounded-full bg-[#f47a20] px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e46b17]">Anunciar grátis</button>
            <a href="#feed" className="rounded-full border border-white/30 px-6 py-3 text-center font-bold text-white transition hover:bg-white/10">Ver anúncios</a>
          </div>
        </div>
        <div className="relative z-10 -mx-4 h-full min-h-[360px] animate-float md:mx-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_25%,rgba(244,122,32,0.45),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]" />
          <svg viewBox="0 0 620 520" className="h-full w-full" role="img" aria-label="Ilustração de lojas e mural de anúncios de Mundo Novo">
            <rect x="40" y="300" width="540" height="150" rx="22" fill="#f7f4ed" />
            <rect x="82" y="180" width="190" height="240" rx="18" fill="#ffffff" />
            <rect x="304" y="138" width="236" height="282" rx="18" fill="#ffffff" />
            <rect x="92" y="205" width="170" height="46" rx="8" fill="#145a32" />
            <rect x="322" y="166" width="198" height="54" rx="10" fill="#f47a20" />
            <rect x="110" y="276" width="54" height="86" rx="8" fill="#145a32" opacity="0.18" />
            <rect x="181" y="276" width="54" height="86" rx="8" fill="#145a32" opacity="0.18" />
            <rect x="332" y="250" width="170" height="28" rx="8" fill="#145a32" opacity="0.18" />
            <rect x="332" y="294" width="128" height="28" rx="8" fill="#145a32" opacity="0.18" />
            <rect x="332" y="338" width="154" height="28" rx="8" fill="#145a32" opacity="0.18" />
            <circle cx="104" cy="410" r="23" fill="#f47a20" />
            <circle cx="514" cy="410" r="23" fill="#145a32" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function Parceiros({ users }: { users: User[] }) {
  const parceiros = users.filter((user) => user.tipo === "LOJA" && user.plano !== "GRATUITO");
  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-black text-stone-950">Lojas Parceiras</h2>
        <p className="mt-2 max-w-2xl text-stone-600">Comércios que ajudam o mural da cidade a se manter ativo e aparecem com mais destaque para moradores.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {parceiros.map((loja) => (
            <div key={loja.id} className="flex gap-4 rounded-3xl border border-stone-200 bg-white p-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#145a32] text-xl font-black text-white">{loja.logoUrl}</div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-[#f47a20]">{loja.plano === "DESTAQUE" ? "Parceiro Oficial" : "Loja Verificada"}</p>
                <h3 className="text-xl font-black text-stone-950">{loja.nome}</h3>
                <p className="mt-1 text-sm leading-6 text-stone-600">{loja.descricaoLoja}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home({ anuncios, users, onOpen, onNavigate, isLoggedIn }: { anuncios: Anuncio[]; users: User[]; onOpen: (id: string) => void; onNavigate: (view: View) => void; isLoggedIn: boolean }) {
  const [categoria, setCategoria] = useState<Categoria | "Todos">("Todos");
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => anuncios.filter((anuncio) => {
    const texto = `${anuncio.titulo} ${anuncio.descricao}`.toLowerCase();
    return anuncio.status === "ATIVO" && (categoria === "Todos" || anuncio.categoria === categoria) && texto.includes(busca.toLowerCase());
  }), [anuncios, busca, categoria]);

  return (
    <>
      <Hero onNavigate={onNavigate} isLoggedIn={isLoggedIn} />
      <section id="feed" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Feed público</p>
            <h2 className="mt-2 text-3xl font-black text-stone-950">Anúncios recentes em Mundo Novo</h2>
          </div>
          <input value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar vaga, aluguel, serviço..." className="w-full rounded-full border border-stone-200 bg-white px-5 py-3 outline-none focus:border-[#145a32] md:max-w-sm" />
        </div>
        <div className="mt-6"><FiltroCategorias categorias={categorias} ativa={categoria} onChange={setCategoria} /></div>
        <FeedAnuncios anuncios={filtrados} users={users} onOpen={onOpen} />
      </section>
      <Parceiros users={users} />
      <PlanosCard />
    </>
  );
}

import type { Comentario } from "./types";

function DetalheAnuncio({
  anuncio,
  user,
  onBack,
  comentarios,
  onAddComentario,
  currentUser,
}: {
  anuncio?: Anuncio;
  user?: User;
  onBack: () => void;
  comentarios: Comentario[];
  onAddComentario: (anuncioId: string, nome: string, texto: string) => void;
  currentUser: User | null;
}) {
  const [novoComentario, setNovoComentario] = useState("");
  const [nomeConvidado, setNomeConvidado] = useState("");
  const [erro, setErro] = useState("");

  if (!anuncio) return <main className="mx-auto max-w-3xl px-4 py-20">Anúncio não encontrado.</main>;
  
  const preco = anuncio.preco?.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const comentariosDoAnuncio = comentarios.filter((c) => c.anuncioId === anuncio.id);

  function handleSubmitComentario(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    if (!novoComentario.trim()) {
      setErro("Digite um comentário");
      return;
    }

    const nomeAutor = currentUser ? currentUser.nome : nomeConvidado.trim();
    if (!nomeAutor) {
      setErro("Digite seu nome para comentar");
      return;
    }

    if (!anuncio) return;
    onAddComentario(anuncio.id, nomeAutor, novoComentario.trim());
    setNovoComentario("");
    if (!currentUser) setNomeConvidado("");
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <button onClick={onBack} className="font-bold text-[#145a32] flex items-center gap-2 hover:underline">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Voltar ao feed
      </button>
      
      <div className="mt-6 grid gap-8 md:grid-cols-[0.9fr_1.1fr] border-b border-stone-200 pb-10">
        <div className="min-h-72 rounded-3xl bg-gradient-to-br from-[#145a32] to-[#0e3d25] p-8 text-white flex flex-col justify-between shadow-md">
          <div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide">
              {anuncio.categoria}
            </span>
            <div className="mt-14 text-5xl font-black">Mural MS</div>
            <p className="mt-3 text-emerald-100 text-sm">Foto do anúncio (via Cloudinary em produção)</p>
          </div>
          <div className="text-xs text-white/50">Mundo Novo, MS</div>
        </div>
        
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-stone-950 sm:text-4xl">{anuncio.titulo}</h1>
            {preco && <p className="mt-4 text-3xl font-black text-[#145a32]">{preco}</p>}
            <p className="mt-5 leading-relaxed text-stone-700 whitespace-pre-line">{anuncio.descricao}</p>
            
            <div className="mt-6 rounded-2xl bg-stone-100 p-4 space-y-2 text-sm text-stone-600 border border-stone-200">
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Anunciante:</span> {user?.nome ?? "Anunciante local"}
                {user?.plano === "DESTAQUE" && <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-700">Parceiro Oficial</span>}
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Visualizações:</span> {anuncio.visualizacoes}
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Válido até:</span> {new Date(anuncio.expiraEm).toLocaleDateString("pt-BR")}
              </p>
            </div>
          </div>
          
          <a
            href={`https://wa.me/${anuncio.whatsappContato}?text=Olá!%20Vi%20seu%20anúncio%20"${anuncio.titulo}"%20no%20Mural%20MS.`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-[#f47a20] px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e46b17] text-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.845-1.587-5.921.003-6.556 5.338-11.891 11.893-11.891 3.176.001 6.165 1.234 8.408 3.48s3.473 5.234 3.473 8.409c-.003 6.557-5.338 11.892-11.893 11.892-1.986-.001-3.937-.5-5.712-1.447l-6.369 1.641zm6.242-3.61c1.6.952 3.545 1.453 5.514 1.454h.005c5.454 0 9.893-4.441 9.896-9.897.002-2.643-1.029-5.127-2.903-7.001-1.874-1.874-4.359-2.903-7.002-2.904h-.005c-5.454 0-9.894 4.441-9.897 9.897-.001 1.83.5 3.614 1.448 5.176l-.946 3.454 3.54-.913zm11.758-6.126c-.322-.162-1.905-.941-2.2-.1.047-.322-.162-.941-.2-.1.047-.033-.117-.08-.242-.161-.314-.404-.755-.773-1.048-1.127-.29-.35-.417-.5-.417-.5-.145-.174-.117-.268-.026-.353.082-.077.162-.161.242-.242.082-.08.107-.138.162-.242.055-.104.027-.194-.014-.268-.04-.077-.322-.777-.443-1.066-.117-.282-.244-.242-.323-.245l-.265-.005c-.104 0-.266.038-.403.188-.138.152-.52.507-.52 1.236 0 .73.53 1.433.605 1.536.074.103 1.04 1.587 2.522 2.226.353.152.628.243.843.31.353.112.674.096.926.058.283-.042.905-.371 1.032-.73.127-.359.127-.665.088-.73-.038-.065-.145-.104-.467-.266z"/>
            </svg>
            Chamar no WhatsApp
          </a>
        </div>
      </div>

      {/* Seção de Comentários */}
      <section className="mt-10">
        <h2 className="text-2xl font-black text-stone-950 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#145a32]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Comentários e Dúvidas ({comentariosDoAnuncio.length})
        </h2>
        
        <p className="mt-2 text-sm text-stone-600">
          Deixe sua dúvida, sugestão ou elogio sobre este anúncio. Lembre-se de manter o respeito.
        </p>

        {/* Formulário de Comentário */}
        <form onSubmit={handleSubmitComentario} className="mt-6 rounded-3xl bg-white border border-stone-200 p-4 sm:p-6 shadow-sm">
          {erro && (
            <div className="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-700 border border-red-200">
              {erro}
            </div>
          )}

          <div className="space-y-4">
            {!currentUser && (
              <div>
                <label htmlFor="nomeConvidado" className="mb-2 block text-sm font-semibold text-stone-700">
                  Seu nome (como visitante)
                </label>
                <input
                  id="nomeConvidado"
                  type="text"
                  value={nomeConvidado}
                  onChange={(e) => setNomeConvidado(e.target.value)}
                  placeholder="Ex: Maria Souza"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-950 outline-none transition focus:border-[#145a32] focus:bg-white"
                />
              </div>
            )}
            
            <div>
              <label htmlFor="textoComentario" className="mb-2 block text-sm font-semibold text-stone-700">
                {currentUser ? `Comentar como ${currentUser.nome.split(" ")[0]}` : "Seu comentário"}
              </label>
              <textarea
                id="textoComentario"
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                placeholder="Pergunte sobre entrega, estado do produto, horário de atendimento..."
                rows={3}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-950 outline-none transition focus:border-[#145a32] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="rounded-full bg-[#145a32] px-6 py-2.5 font-bold text-white text-sm shadow transition hover:bg-[#0f4727] flex items-center gap-2"
            >
              Publicar comentário
            </button>
          </div>
        </form>

        {/* Lista de Comentários */}
        <div className="mt-6 space-y-4">
          {comentariosDoAnuncio.length === 0 ? (
            <p className="text-center py-10 text-stone-500 rounded-3xl border border-dashed border-stone-300 bg-stone-50/50">
              Ninguém comentou ainda. Seja o primeiro a comentar!
            </p>
          ) : (
            comentariosDoAnuncio.map((c) => (
              <div key={c.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm flex gap-3 animate-rise">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#145a32]/10 text-[#145a32] font-bold">
                  {c.nome.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-stone-900 text-sm">{c.nome}</span>
                    <span className="text-xs text-stone-400">{new Date(c.criadoEm).toLocaleDateString("pt-BR")}</span>
                  </div>
                  <p className="mt-1 text-sm text-stone-700 leading-relaxed break-words">{c.texto}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

function PainelAnunciante({ anuncios, user, onCreate, onDelete }: { anuncios: Anuncio[]; user: User; onCreate: (anuncio: Anuncio) => void; onDelete: (id: string) => void }) {
  const meus = anuncios.filter((anuncio) => anuncio.userId === user.id);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-3xl bg-[#145a32] p-6 text-white">
          <p className="font-bold uppercase tracking-[0.2em] text-[#f5c36b]">Área do anunciante</p>
          <h1 className="mt-3 text-3xl font-black">Olá, {user.nome}</h1>
          <div className="mt-8 space-y-3 text-emerald-50">
            <p>Plano ativo: <strong>{user.plano}</strong></p>
            <p>Vencimento: {user.planoVencimento ? new Date(user.planoVencimento).toLocaleDateString("pt-BR") : "sem vencimento"}</p>
            <p>Anúncios publicados: {meus.length}</p>
          </div>
        </aside>
        <NovoAnuncioForm userId={user.id} onCreate={onCreate} />
      </div>
      <section className="mt-10">
        <h2 className="text-2xl font-black text-stone-950">Meus anúncios</h2>
        <div className="mt-4 divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-white">
          {meus.map((anuncio) => (
            <div key={anuncio.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="font-bold text-stone-950">{anuncio.titulo}</p><p className="text-sm text-stone-500">{anuncio.status} | {anuncio.visualizacoes} visualizações</p></div>
              <button onClick={() => onDelete(anuncio.id)} className="rounded-full border border-red-200 px-4 py-2 text-sm font-bold text-red-700">Excluir</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function AdminPanel({ anuncios, users, onStatus }: { anuncios: Anuncio[]; users: User[]; onStatus: (id: string, status: Anuncio["status"]) => void }) {
  const pendentes = anuncios.filter((a) => a.status === "PENDENTE").length;
  const metricas = [
    ["Anúncios", anuncios.length],
    ["Pendentes", pendentes],
    ["Ativos", anuncios.filter((a) => a.status === "ATIVO").length],
    ["Usuários", users.length],
    ["Lojas", users.filter((u) => u.tipo === "LOJA").length],
    ["Visitas", anuncios.reduce((sum, item) => sum + item.visualizacoes, 0)],
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
      {/* Header Admin */}
      <div className="rounded-3xl bg-gradient-to-br from-[#145a32] to-[#0e3d25] p-6 text-white sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5c36b]">Painel privado do administrador</p>
        <h1 className="mt-2 text-2xl font-black sm:text-4xl">Olá, Administrador</h1>
        <p className="mt-2 text-emerald-50">Aqui você gerencia todo o Mural MS</p>
      </div>

      {/* Métricas */}
      <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {metricas.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-xs text-stone-500">{label}</p>
            <p className="mt-1 text-2xl font-black text-[#145a32] sm:text-3xl">{value}</p>
          </div>
        ))}
      </div>

      {/* Moderação */}
      <section className="mt-8 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-stone-950 sm:text-2xl">Moderação de anúncios</h2>
          {pendentes > 0 && (
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
              {pendentes} pendentes
            </span>
          )}
        </div>
        <div className="mt-4 divide-y divide-stone-200">
          {anuncios.map((anuncio) => {
            const autor = users.find((u) => u.id === anuncio.userId);
            return (
              <div key={anuncio.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-bold text-stone-950">{anuncio.titulo}</p>
                  <p className="text-sm text-stone-500">
                    {anuncio.categoria} | {autor?.nome ?? "Desconhecido"} |{" "}
                    <span className={`font-semibold ${anuncio.status === "PENDENTE" ? "text-orange-600" : anuncio.status === "ATIVO" ? "text-green-600" : "text-red-600"}`}>
                      {anuncio.status}
                    </span>
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => onStatus(anuncio.id, "ATIVO")}
                    className="rounded-full bg-[#145a32] px-4 py-2 text-xs font-bold text-white sm:text-sm"
                  >
                    Aprovar
                  </button>
                  <button
                    onClick={() => onStatus(anuncio.id, "REPROVADO")}
                    className="rounded-full bg-stone-100 px-4 py-2 text-xs font-bold text-stone-700 sm:text-sm"
                  >
                    Reprovar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Usuários */}
      <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="text-xl font-black text-stone-950 sm:text-2xl">Usuários cadastrados</h2>
        <div className="mt-4 divide-y divide-stone-200">
          {users.map((user) => (
            <div key={user.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#145a32] text-sm font-bold text-white">
                  {user.nome.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-stone-950">{user.nome}</p>
                  <p className="text-xs text-stone-500">{user.email}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${user.tipo === "LOJA" ? "bg-blue-100 text-blue-700" : "bg-stone-100 text-stone-700"}`}>
                  {user.tipo === "LOJA" ? "Loja" : "Pessoa"}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${user.plano === "DESTAQUE" ? "bg-[#f47a20] text-white" : user.plano === "BASICO" ? "bg-amber-100 text-amber-700" : "bg-stone-100 text-stone-600"}`}>
                  {user.plano}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banners */}
      <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="text-xl font-black text-stone-950 sm:text-2xl">Banners patrocinados</h2>
        <p className="mt-2 text-sm text-stone-600">
          Espaço para gerenciar banners rotativos no topo da página. CRUD real previsto em /api/banners.
        </p>
        <div className="mt-4 rounded-2xl border border-dashed border-stone-300 p-6 text-center text-sm text-stone-500">
          Upload de banners e gerenciamento de período disponível no backend final.
        </div>
      </section>
    </main>
  );
}

function Lancamento() {
  const launch = new Date("2026-03-01T09:00:00").getTime();
  const [email, setEmail] = useState("");
  const diff = Math.max(0, launch - Date.now());
  const dias = Math.floor(diff / 86400000);
  const horas = Math.floor((diff % 86400000) / 3600000);
  return (
    <main className="min-h-[80vh] bg-[#0e3d25] px-4 py-16 text-white">
      <section className="mx-auto max-w-3xl text-center">
        <p className="font-bold uppercase tracking-[0.22em] text-[#f5c36b]">Lançamento</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Mundo Novo vai ter seu próprio mural digital.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-emerald-50">Cadastre sua loja agora e ganhe 30 dias grátis no lançamento.</p>
        <div className="mt-8 flex justify-center gap-3">
          <div className="rounded-3xl bg-white/10 p-5"><p className="text-4xl font-black">{dias}</p><p>dias</p></div>
          <div className="rounded-3xl bg-white/10 p-5"><p className="text-4xl font-black">{horas}</p><p>horas</p></div>
        </div>
        <form onSubmit={(event) => event.preventDefault()} className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="seu@email.com" className="min-w-0 flex-1 rounded-full px-5 py-3 text-stone-950 outline-none" />
          <button className="rounded-full bg-[#f47a20] px-6 py-3 font-bold">Entrar na lista</button>
        </form>
        <a href="https://wa.me/?text=Mundo%20Novo%20vai%20ter%20seu%20próprio%20Mural%20Digital" target="_blank" rel="noreferrer" className="mt-5 inline-flex font-bold text-[#f5c36b]">Compartilhar no WhatsApp</a>
      </section>
    </main>
  );
}

function Sobre() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Quem somos</p>
      <h1 className="mt-3 text-4xl font-black text-stone-950">O mural de recados digital de Mundo Novo</h1>
      <p className="mt-6 text-lg leading-8 text-stone-700">O Mural MS nasceu para concentrar oportunidades locais em um canal simples: vender um item usado, encontrar emprego, divulgar serviços, anunciar imóveis e mostrar promoções de lojas da cidade.</p>
      <p className="mt-4 text-lg leading-8 text-stone-700">A proposta é ser leve, focado em dispositivos móveis (mobile-first) e acessível para moradores, enquanto empresas locais ganham planos de visibilidade com custo previsível.</p>
    </main>
  );
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [anuncios, setAnuncios] = useState<Anuncio[]>(initialAnuncios);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [comentarios, setComentarios] = useState<Comentario[]>([
    {
      id: "c1",
      anuncioId: "a1",
      nome: "Marcos Oliveira",
      texto: "Excelente oportunidade! Mandei meu currículo pelo WhatsApp, sou daqui do Centro.",
      criadoEm: "2026-01-16",
    },
    {
      id: "c2",
      anuncioId: "a2",
      nome: "Sandra Regina",
      texto: "Essa picanha está com um preço ótimo, vou buscar o kit amanhã de manhã!",
      criadoEm: "2026-01-17",
    },
    {
      id: "c3",
      anuncioId: "a2",
      nome: "Roberto Silva",
      texto: "Vocês fazem entrega ali perto da Praça Central? Atenciosamente.",
      criadoEm: "2026-01-18",
    }
  ]);

  function handleAddComentario(anuncioId: string, nome: string, texto: string) {
    const novo: Comentario = {
      id: `c${Date.now()}`,
      anuncioId,
      nome,
      texto,
      criadoEm: new Date().toISOString().slice(0, 10),
    };
    setComentarios((prev) => [novo, ...prev]);
  }

  function openAnuncio(id: string) {
    setAnuncios((items) => items.map((item) => item.id === id ? { ...item, visualizacoes: item.visualizacoes + 1 } : item));
    setSelectedId(id);
    setView("detalhe");
    setMenuOpen(false);
  }

  function handleLogin(email: string, senha: string): string | null {
    const user = users.find((u) => u.email === email && u.senha === senha);
    if (!user) {
      return "E-mail ou senha incorretos";
    }
    setCurrentUser(user);
    setView("home");
    setMenuOpen(false);
    return null;
  }

  function handleCadastro(dados: {
    nome: string;
    email: string;
    senha: string;
    whatsapp: string;
    tipo: "PESSOA" | "LOJA";
    descricaoLoja?: string;
  }): string | null {
    if (users.find((u) => u.email === dados.email)) {
      return "Este e-mail já está cadastrado";
    }

    const newUser: User = {
      id: `u${Date.now()}`,
      nome: dados.nome,
      email: dados.email,
      senha: dados.senha,
      whatsapp: dados.whatsapp,
      tipo: dados.tipo,
      plano: "GRATUITO",
      descricaoLoja: dados.descricaoLoja,
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setView("home");
    setMenuOpen(false);
    return null;
  }

  function handleLogout() {
    setCurrentUser(null);
    setView("home");
    setMenuOpen(false);
  }

  const selected = anuncios.find((anuncio) => anuncio.id === selectedId);

  // Verificar se usuario e admin
  const isAdmin = currentUser?.id === "admin";

  // Funcao para navegacao protegida
  function navigateTo(view: View) {
    setView(view);
    setMenuOpen(false);
  }

  function navigateToPainel() {
    if (!currentUser) {
      setView("login");
    } else {
      setView("painel");
    }
    setMenuOpen(false);
  }

  function navigateToAdmin() {
    if (!currentUser || !isAdmin) {
      setView("login");
    } else {
      setView("admin");
    }
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#fbfaf6] text-stone-900">
      <BannerRotativo banners={banners} />
      <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#fbfaf6]/90 backdrop-blur">
        <nav className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <button onClick={() => navigateTo("home")} className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#145a32]">
                <span className="text-lg font-black text-white">M</span>
              </div>
              <span className="text-xl font-black text-[#145a32]">Mural MS</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-4 md:flex">
              <button onClick={() => navigateTo("home")} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "home" ? "text-[#145a32]" : "text-stone-700"}`}>
                Anúncios
              </button>
              <button onClick={() => navigateTo("sobre")} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "sobre" ? "text-[#145a32]" : "text-stone-700"}`}>
                Quem somos
              </button>
              <button onClick={() => navigateTo("lancamento")} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "lancamento" ? "text-[#145a32]" : "text-stone-700"}`}>
                Lançamento
              </button>

              {currentUser ? (
                <>
                  <div className="h-6 w-px bg-stone-200"></div>
                  <button onClick={navigateToPainel} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "painel" ? "text-[#145a32]" : "text-stone-700"}`}>
                    Meu Painel
                  </button>
                  {isAdmin && (
                    <button onClick={navigateToAdmin} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "admin" ? "text-[#145a32]" : "text-stone-700"}`}>
                      Admin
                    </button>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-stone-600">Olá, {currentUser.nome.split(" ")[0]}</span>
                    <button onClick={handleLogout} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-red-200 hover:text-red-600">
                      Sair
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="h-6 w-px bg-stone-200"></div>
                  <button onClick={() => navigateTo("login")} className="rounded-full border border-[#145a32] px-5 py-2 text-sm font-bold text-[#145a32] transition hover:bg-[#145a32] hover:text-white">
                    Entrar
                  </button>
                  <button onClick={() => navigateTo("cadastro")} className="rounded-full bg-[#f47a20] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#e46b17]">
                    Cadastre-se
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 transition hover:bg-stone-100 md:hidden"
            >
              {menuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="border-t border-stone-200 py-4 md:hidden">
              <div className="space-y-1">
                <button onClick={() => navigateTo("home")} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                  Anúncios
                </button>
                <button onClick={() => navigateTo("sobre")} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                  Quem somos
                </button>
                <button onClick={() => navigateTo("lancamento")} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                  Lançamento
                </button>

                {currentUser ? (
                  <>
                    <div className="my-3 border-t border-stone-200"></div>
                    <div className="px-4 py-2 text-sm font-semibold text-stone-500">
                      Logado como {currentUser.nome}
                    </div>
                    <button onClick={navigateToPainel} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                      Meu Painel
                    </button>
                    {isAdmin && (
                      <button onClick={navigateToAdmin} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-[#f47a20] transition hover:bg-orange-50">
                        Painel Admin
                      </button>
                    )}
                    <button onClick={handleLogout} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 transition hover:bg-red-50">
                      Sair da conta
                    </button>
                  </>
                ) : (
                  <>
                    <div className="my-3 border-t border-stone-200"></div>
                    <button onClick={() => navigateTo("login")} className="block w-full rounded-xl border border-[#145a32] px-4 py-3 text-center text-sm font-bold text-[#145a32] transition">
                      Entrar
                    </button>
                    <button onClick={() => navigateTo("cadastro")} className="block w-full rounded-xl bg-[#f47a20] px-4 py-3 text-center text-sm font-bold text-white transition">
                      Cadastre-se grátis
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Content */}
      {view === "home" && <Home anuncios={anuncios} users={users} onOpen={openAnuncio} onNavigate={setView} isLoggedIn={!!currentUser} />}
      {view === "detalhe" && (
        <DetalheAnuncio
          anuncio={selected}
          user={users.find((user) => user.id === selected?.userId)}
          onBack={() => setView("home")}
          comentarios={comentarios}
          onAddComentario={handleAddComentario}
          currentUser={currentUser}
        />
      )}
      {view === "sobre" && <Sobre />}
      {view === "login" && (
        <LoginForm
          onLogin={handleLogin}
          onSwitchToCadastro={() => setView("cadastro")}
          onForgotPassword={() => setView("forgot")}
        />
      )}
      {view === "cadastro" && (
        <CadastroForm
          onCadastro={handleCadastro}
          onSwitchToLogin={() => setView("login")}
        />
      )}
      {view === "forgot" && (
        <ForgotPassword onBack={() => setView("login")} />
      )}
      {view === "painel" && currentUser && (
        <PainelAnunciante
          anuncios={anuncios}
          user={currentUser}
          onCreate={(anuncio) => setAnuncios((items) => [anuncio, ...items])}
          onDelete={(id) => setAnuncios((items) => items.filter((item) => item.id !== id))}
        />
      )}
      {view === "admin" && isAdmin && (
        <AdminPanel
          anuncios={anuncios}
          users={users}
          onStatus={(id, status) => setAnuncios((items) => items.map((item) => item.id === id ? { ...item, status } : item))}
        />
      )}
      {view === "lancamento" && <Lancamento />}

      <footer className="border-t border-stone-200 px-4 py-8 text-center text-sm text-stone-500">
        Mural Digital Mundo Novo | MVP para classificados locais e micro SaaS.
      </footer>
    </div>
  );
}