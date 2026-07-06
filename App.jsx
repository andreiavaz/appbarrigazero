import React, { useState, useEffect, useRef } from "react";
import { CalendarCheck, Scale, PlayCircle, Check, ChevronLeft, Award, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const DAYS = [
  { n: 1, icon: "📏", title: "Ponto de partida",
    why: "Se você não sabe onde está, não dá pra saber o quanto andou. Guarda o que já sabe num potinho por 15 dias e só executa, sem julgar o antes.",
    mission: "Pese-se, tire suas medidas e escolha 3 hábitos inegociáveis para os próximos 15 dias." },
  { n: 2, icon: "🍵", title: "Chá e a técnica da toalha",
    why: "O corpo se acostuma e o ponteiro para de mexer. Isso é efeito platô, não é fracasso seu.",
    mission: "Tome até 500ml de chá por dia, longe das refeições, e inclua o exercício da toalha.",
    video: "https://youtu.be/nQsyMqdJwf8",
    videoLabel: "Assistir a técnica da toalha",
    receita: {
      nome: "Chá Chapa Barriga (Chá de Maçã)",
      ingredientes: ["1 maçã picada", "12 cravos da Índia", "1 pedaço de canela em pau", "1 anis estrelado", "500 ml de água", "1 colher de sopa de cavalinha (opcional)"],
      modo: ["Coloque a água numa panela e leve ao fogo alto até ferver.", "Adicione a maçã picada, os cravos, a canela e o anis à água fervente.", "Deixe cozinhar por cerca de 10 minutos, até o aroma ficar intenso.", "Desligue o fogo e acrescente a cavalinha, se for usar.", "Deixe descansar alguns minutos antes de servir."]
    }
  },
  { n: 3, icon: "⏳", title: "Jejum intermitente",
    why: "Jejum não é privação, é dar um descanso pro corpo e aprender a diferenciar fome de sede, fome de vontade.",
    mission: "Se estiver liberada, comece uma janela de jejum de 12h.", warn: true },
  { n: 4, icon: "🪑", title: "Sentar pra comer",
    why: "O que a gente come em pé, sem perceber, entra e ninguém vê a conta no fim do dia.",
    mission: "Hoje você só come sentada. Celular só em pé, principalmente nos momentos de distração." },
  { n: 5, icon: "🥤", title: "Qualidade do que você bebe",
    why: "Suco de caixinha, refrigerante e álcool em excesso estufam a barriga, mesmo fazendo tudo certo na comida.",
    mission: "Troque uma bebida industrializada por algo natural hoje." },
  { n: 6, icon: "💧", title: "Sua água ideal",
    why: "Falta de água causa indisposição, prisão de ventre e trava o emagrecimento.",
    mission: "Calcule seu peso × 35 e beba essa quantidade de água ao longo do dia." },
  { n: 7, icon: "💛", title: "Fontes de prazer",
    why: "Quando o dia é estressante, o cérebro pede recompensa. Isso não é falta de força, é mecanismo emocional.",
    mission: "Anote 3 fontes de prazer que não sejam comida, e coloque 1 em prática hoje." },
  { n: 8, icon: "🌿", title: "Própolis verde",
    why: "O própolis verde é um anti-inflamatório natural que pode ajudar em vários aspectos.",
    mission: "Se sua rotina permitir, inclua o própolis verde na rotina.", warn: true },
  { n: 9, icon: "🍽️", title: "Reinventando o jantar",
    why: "Pular o jantar empurra você pro delivery ou pra beliscar besteira a noite toda.",
    mission: "Monte um jantar com proteína, carboidrato integral e salada." },
  { n: 10, icon: "📓", title: "O diário alimentar",
    why: "Quem não anota, se sabota. Isso não é pra te vigiar, é pra te dar clareza.",
    mission: "Registre tudo que você comer hoje, sem julgamento, só registro." },
  { n: 11, icon: "🍎", title: "O prato completo",
    why: "Fruta sozinha não segura fome. Fibra e proteína seguram.",
    mission: "Nunca coma fruta pelada, combine sempre com fibra ou proteína." },
  { n: 12, icon: "🧺", title: "A varredura",
    why: "Ambiente errado sabota decisão certa. Ambiente certo facilita, não depende de força de vontade.",
    mission: "Reavalie a despensa, faça a lista de compras e anote seus hábitos a mudar." },
  { n: 13, icon: "🥗", title: "Caprichar na salada",
    why: "A salada nutre e sacia, e isso muda o resultado do seu dia inteiro.",
    mission: "Faça um prato bem caprichado de salada no almoço e no jantar." },
  { n: 14, icon: "🗓️", title: "Constância",
    why: "Quem é constante desenvolve hábito automático, que não pede força de vontade todo dia.",
    mission: "Divida seu dia em blocos e defina seu plano B para hoje." },
  { n: 15, icon: "🎯", title: "Errar sem culpa",
    why: "Quem se culpa desiste. Quem entende o erro, continua. A culpa nunca foi falta de força.",
    mission: "Se sair do combinado, sem culpa. Volte ao plano na próxima refeição, não amanhã." },
];

const SABOTADORES = [
  { icon: "🌙", label: "Compulsão noturna", msg: "Compulsão às vezes não é sobre comida, é sobre um dia difícil pedindo colo. Você não falhou, só sentiu. Amanhã o prato continua no lugar." },
  { icon: "😰", label: "Ansiedade", msg: "Ansiedade grita mais alto que fome de verdade. Respira. Bebe água. A vontade passa em minutos, mesmo quando parece eterna." },
  { icon: "⏰", label: "Falta de tempo", msg: "Eu sei o que é o dia engolir você inteira. Uma missão só, do jeito que der, já é o suficiente hoje." },
  { icon: "😔", label: "Vergonha do corpo", msg: "Seu corpo não precisa virar castigo. Vergonha não emagrece ninguém, acolhimento sim. Você está aqui, e isso já conta." },
];

const MEASURES = ["Cintura", "Quadril"];
const STORAGE_KEY = "desafiobarrigazero-v1";
const TAPE_LINK = "https://meli.la/2sgrAE1";

function loadData() {
  return { nome: "", nasc: "", checks: {}, weighIns: [], medidas: {}, fotos: {}, sabotadorMsg: "" };
}

export default function App() {
  const [data, setData] = useState(loadData());
  const [registered, setRegistered] = useState(false);
  const [tab, setTab] = useState("aula");
  const [openDay, setOpenDay] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setData(parsed);
        if (parsed.nome) setRegistered(true);
      }
    } catch (e) {}
  }, []);

  const persist = (next) => {
    setData(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (e) {}
  };

  const toggleDay = (n) => {
    persist({ ...data, checks: { ...data.checks, [n]: !data.checks[n] } });
  };

  const doneCount = Object.values(data.checks).filter(Boolean).length;

  if (!registered) {
    return (
      <Frame>
        <Cadastro onDone={(nome, nasc) => { const next = { ...data, nome, nasc }; persist(next); setRegistered(true); }} />
      </Frame>
    );
  }

  return (
    <Frame>
      <div className="flex-1 overflow-y-auto pb-16">
        {tab === "aula" && <ComeceAqui />}
        {tab === "hoje" && <Hoje data={data} persist={persist} doneCount={doneCount} onOpenDay={(n) => { setOpenDay(n); setTab("desafio"); }} />}
        {tab === "desafio" && <Desafio data={data} toggleDay={toggleDay} openDay={openDay} setOpenDay={setOpenDay} doneCount={doneCount} />}
        {tab === "peso" && <Peso data={data} persist={persist} />}
      </div>
      <nav className="grid grid-cols-4 border-t border-[#e2ddc9] bg-white flex-shrink-0">
        <TabBtn label="Comece aqui" active={tab === "aula"} onClick={() => setTab("aula")} icon={PlayCircle} />
        <TabBtn label="Hoje" active={tab === "hoje"} onClick={() => setTab("hoje")} icon={Sparkles} />
        <TabBtn label="Desafio" active={tab === "desafio"} onClick={() => setTab("desafio")} icon={CalendarCheck} />
        <TabBtn label="Peso" active={tab === "peso"} onClick={() => setTab("peso")} icon={Scale} />
      </nav>
    </Frame>
  );
}

function Frame({ children }) {
  return (
    <div className="w-full max-w-sm mx-auto bg-[#FAF6EC] min-h-[700px] flex flex-col rounded-[28px] overflow-hidden shadow-xl border border-[#e2ddc9]">
      <div className="bg-[#5F7A54] text-white text-center py-2 text-xs tracking-wide font-semibold flex-shrink-0 flex items-center justify-center gap-2">
        <img src="/logo.png" alt="Andréia Vaz" className="h-5 opacity-90" />
        Desafio Barriga Zero
      </div>
      {children}
    </div>
  );
}

function TabBtn({ icon: Icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 py-3 text-[10px] font-bold ${active ? "text-[#B5527A]" : "text-[#9b9788]"}`}>
      <Icon size={18} strokeWidth={active ? 2.5 : 2} />
      {label}
    </button>
  );
}

function Cadastro({ onDone }) {
  const [nome, setNome] = useState("");
  const [nasc, setNasc] = useState("");
  const [err, setErr] = useState(false);
  return (
    <div className="flex-1 flex flex-col justify-center px-6 py-10">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-[#B5527A] mb-1">Seja bem-vinda</p>
      <h1 className="text-center text-xl font-bold text-[#2E2B20] mb-6" style={{ fontFamily: "Georgia, serif" }}>
        Antes de começar,<br />me conta seu nome
      </h1>
      <label className="text-xs font-bold text-[#5F7A54] mb-1">Seu nome</label>
      <input value={nome} onChange={(e) => { setNome(e.target.value); setErr(false); }} placeholder="Como posso te chamar?"
        className={`text-sm px-3 py-2.5 rounded-lg border mb-3 outline-none ${err ? "border-[#B5527A]" : "border-[#e2ddc9]"}`} />
      <label className="text-xs font-bold text-[#5F7A54] mb-1">Data de nascimento</label>
      <input type="date" value={nasc} onChange={(e) => setNasc(e.target.value)} className="text-sm px-3 py-2.5 rounded-lg border border-[#e2ddc9] mb-5 outline-none" />
      <button
        onClick={() => { if (!nome.trim()) return setErr(true); onDone(nome.trim().split(" ")[0], nasc); }}
        className="w-full py-3 rounded-xl bg-[#5F7A54] text-white font-bold text-sm active:scale-[0.98] transition"
      >
        Começar meu desafio
      </button>
    </div>
  );
}

function ComeceAqui() {
  const [showComer, setShowComer] = useState(false);
  return (
    <div className="px-5 pt-6">
      <h2 className="text-xl font-bold text-[#2E2B20] mb-1" style={{ fontFamily: "Georgia, serif" }}>Comece aqui</h2>
      <p className="text-xs text-[#6b6858] mb-4">Seus materiais do Desafio Barriga Zero.</p>
      <h3 className="text-xs font-bold uppercase text-[#2E2B20] mb-3">Seus arquivos</h3>
      <div className="bg-white rounded-xl px-4 py-3 border border-[#e2ddc9] flex items-center gap-3 mb-2">
        <span className="text-xl">📓</span>
        <span className="text-sm font-semibold text-[#2E2B20] flex-1">Caderno de Missões</span>
        <span className="text-[10px] font-bold text-[#5F7A54] uppercase">Abrir</span>
      </div>
      <div className="bg-white rounded-xl border border-[#e2ddc9] overflow-hidden">
        <button onClick={() => setShowComer(!showComer)} className="w-full px-4 py-3 flex items-center gap-3">
          <span className="text-xl">🍽️</span>
          <span className="text-sm font-semibold text-[#2E2B20] flex-1 text-left">O Que Comer nos 15 Dias</span>
          <span className="text-[10px] font-bold text-[#5F7A54] uppercase">{showComer ? "Fechar" : "Ver prato"}</span>
        </button>
        {showComer && (
          <div className="px-4 pb-4 border-t border-[#e2ddc9] pt-3">
            <PratoGrupo label="Café da manhã" items={[["img/f010.jpg", "Ovos"], ["img/f011.jpg", "Abacate"], ["img/f012.jpg", "Biomassa"], ["img/f014.jpg", "Hommus"], ["img/f020.jpg", "Chá"]]} />
            <PratoGrupo label="Lanches" items={[["img/f027.jpg", "Fruta"], ["img/f032.jpg", "Iogurte"]]} />
            <PratoGrupo label="Almoço e jantar" items={[["img/f043.jpg", "Hortaliças"], ["img/f049.jpg", "Proteína"], ["img/f052.jpg", "Carboidrato"], ["img/f055.jpg", "Leguminosa"]]} />
          </div>
        )}
      </div>
      <p className="text-center text-[10px] text-[#8b897d] mt-6">@andreiavaznutri</p>
    </div>
  );
}

function PratoGrupo({ label, items }) {
  return (
    <div className="mb-3">
      <p className="text-[10px] font-bold uppercase text-[#B5527A] mb-2">{label}</p>
      <div className="flex gap-3 flex-wrap">
        {items.map(([src, name], i) => (
          <div key={i} className="text-center w-12">
            <img src={src} alt={name} className="w-11 h-11 rounded-full object-cover border-2 border-[#93A981] mx-auto" />
            <span className="text-[8.5px] text-[#6b6858]">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hoje({ data, persist, doneCount, onOpenDay }) {
  const next = DAYS.find((d) => !data.checks[d.n]) || DAYS[14];
  return (
    <div className="px-5 pt-6">
      <p className="text-xs font-bold uppercase tracking-widest text-[#B5527A] mb-1">Aceleradora · 15 dias</p>
      <h1 className="text-xl font-bold text-[#2E2B20] mb-4" style={{ fontFamily: "Georgia, serif" }}>
        Oi, {data.nome || "querida"}!
      </h1>

      <div className="bg-[#93A981] rounded-2xl p-4 text-white mb-4">
        <div className="flex justify-between text-[11px] font-bold uppercase opacity-90 mb-1.5">
          <span>Seu progresso</span><span>{doneCount}/15</span>
        </div>
        <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full" style={{ width: `${Math.round((doneCount / 15) * 100)}%` }} />
        </div>
      </div>

      <button onClick={() => onOpenDay(next.n)} className="w-full bg-white rounded-2xl p-4 shadow-sm border border-[#e2ddc9] text-left flex items-center gap-3 active:scale-[0.98] mb-5">
        <div className="w-12 h-12 rounded-full bg-[#FAF6EC] border-2 border-[#5F7A54] flex items-center justify-center text-xl flex-shrink-0">{next.icon}</div>
        <div>
          <p className="text-[10px] font-bold uppercase text-[#B5527A]">Dia {next.n} de 15</p>
          <p className="font-bold text-sm text-[#2E2B20]">{next.title}</p>
        </div>
      </button>

      <p className="text-xs font-bold uppercase text-[#5F7A54] mb-2">Qual foi seu maior desafio hoje?</p>
      <div className="grid grid-cols-2 gap-2 mb-3">
        {SABOTADORES.map((s) => (
          <button
            key={s.label}
            onClick={() => persist({ ...data, sabotadorMsg: s.msg })}
            className={`rounded-xl border px-2 py-3 text-[11px] font-semibold text-center ${data.sabotadorMsg === s.msg ? "border-[#B5527A] bg-[#FAF6EC]" : "border-[#e2ddc9] bg-white"}`}
          >
            <div className="text-lg mb-1">{s.icon}</div>
            {s.label}
          </button>
        ))}
      </div>
      {data.sabotadorMsg && (
        <div className="bg-[#EFE9D8] border-l-4 border-[#B5527A] rounded-lg p-3 text-xs italic text-[#4c4a3d] leading-relaxed">
          "{data.sabotadorMsg}"
        </div>
      )}
    </div>
  );
}

function Desafio({ data, toggleDay, openDay, setOpenDay, doneCount }) {
  const [showReceita, setShowReceita] = useState(false);

  if (openDay) {
    const d = DAYS.find((x) => x.n === openDay);
    const done = !!data.checks[d.n];
    return (
      <div className="px-5 pt-6">
        <button onClick={() => setOpenDay(null)} className="flex items-center gap-1 text-sm text-[#5F7A54] font-bold mb-3"><ChevronLeft size={16} />Voltar</button>
        <div className="w-14 h-14 rounded-full bg-white border-2 border-[#5F7A54] flex items-center justify-center text-2xl mb-3">{d.icon}</div>
        <p className="text-[10px] font-bold uppercase text-[#B5527A]">Dia {d.n} de 15</p>
        <h2 className="text-lg font-bold text-[#2E2B20] mb-3" style={{ fontFamily: "Georgia, serif" }}>{d.title}</h2>
        <div className="bg-[#EFE9D8] rounded-lg p-3 mb-3">
          <p className="text-[9px] font-bold uppercase text-[#5F7A54] mb-1">Por que isso importa</p>
          <p className="text-xs leading-relaxed text-[#4c4a3d]">{d.why}</p>
        </div>
        {d.warn && (
          <div className="bg-white border-l-4 border-[#B5527A] rounded-lg p-3 text-xs text-[#5b4433] mb-3">
            <b className="text-[#B5527A]">Atenção:</b> leia a orientação de segurança no Manual antes de seguir.
          </div>
        )}
        <div className="bg-[#93A981] rounded-2xl p-4 text-white mb-4">
          <p className="text-[9px] font-bold uppercase opacity-85 mb-1">Sua missão hoje</p>
          <p className="text-sm leading-relaxed">{d.mission}</p>
        </div>

        {d.video && (
          <a href={d.video} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-[#e2ddc9] rounded-xl px-4 py-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-[#2E2B20] flex items-center justify-center text-white text-sm flex-shrink-0">▶</div>
            <span className="text-sm font-semibold text-[#2E2B20] flex-1">{d.videoLabel}</span>
            <span className="text-[10px] font-bold text-[#5F7A54]">Abrir</span>
          </a>
        )}

        {d.receita && (
          <div className="bg-white border border-[#e2ddc9] rounded-xl overflow-hidden mb-4">
            <button onClick={() => setShowReceita(!showReceita)} className="w-full px-4 py-3 flex items-center gap-3">
              <span className="text-lg">🍎</span>
              <span className="text-sm font-semibold text-[#2E2B20] flex-1 text-left">{d.receita.nome}</span>
              <span className="text-[10px] font-bold text-[#5F7A54] uppercase">{showReceita ? "Fechar" : "Ver receita"}</span>
            </button>
            {showReceita && (
              <div className="px-4 pb-4 border-t border-[#e2ddc9] pt-3">
                <p className="text-[10px] font-bold uppercase text-[#B5527A] mb-1.5">Ingredientes</p>
                <ul className="text-xs text-[#4c4a3d] leading-relaxed mb-3 list-disc pl-4">
                  {d.receita.ingredientes.map((ing, i) => <li key={i}>{ing}</li>)}
                </ul>
                <p className="text-[10px] font-bold uppercase text-[#B5527A] mb-1.5">Modo de preparo</p>
                <ol className="text-xs text-[#4c4a3d] leading-relaxed list-decimal pl-4 space-y-1">
                  {d.receita.modo.map((passo, i) => <li key={i}>{passo}</li>)}
                </ol>
              </div>
            )}
          </div>
        )}

        <button onClick={() => toggleDay(d.n)} className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 ${done ? "bg-[#5F7A54] text-white" : "bg-white border-2 border-[#5F7A54] text-[#5F7A54]"}`}>
          <Check size={17} />{done ? "Missão concluída" : "Marcar como concluída"}
        </button>
      </div>
    );
  }

  return (
    <div className="px-5 pt-6">
      <h2 className="text-lg font-bold text-[#2E2B20] mb-1" style={{ fontFamily: "Georgia, serif" }}>Calendário de progresso</h2>
      <p className="text-xs text-[#6b6858] mb-3">Toque em um dia pra abrir a missão.</p>
      <div className="space-y-1.5">
        {DAYS.map((d) => {
          const done = !!data.checks[d.n];
          return (
            <button key={d.n} onClick={() => setOpenDay(d.n)} className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left ${done ? "bg-[#93A981]/15 border-[#93A981]" : "bg-white border-[#e2ddc9]"}`}>
              <div className="w-9 h-9 rounded-full bg-[#FAF6EC] border border-[#e2ddc9] flex items-center justify-center text-base flex-shrink-0">{d.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-bold text-[#B5527A]">DIA {d.n}</p>
                <p className="text-xs font-semibold text-[#2E2B20] truncate">{d.title}</p>
              </div>
              {done && <Check size={16} className="text-[#5F7A54] flex-shrink-0" />}
            </button>
          );
        })}
      </div>
      <div className={`mt-4 rounded-2xl p-4 text-center ${doneCount === 15 ? "bg-[#B5527A] text-white" : "bg-[#EFE9D8] text-[#8b897d]"}`}>
        {doneCount === 15 ? (
          <><Award className="mx-auto mb-1" size={22} /><p className="font-bold text-sm">Certificado liberado!</p><p className="text-xs opacity-90 mt-1">Poste sua foto e marque a nutri</p></>
        ) : (<p className="text-xs font-semibold">Certificado libera ao concluir os 15 dias</p>)}
      </div>
    </div>
  );
}

function Peso({ data, persist }) {
  const [weightInput, setWeightInput] = useState("");
  const fileRefs = { frente: useRef(), perfil: useRef() };

  const addWeight = () => {
    const val = parseFloat(weightInput.replace(",", "."));
    if (!val || val <= 0) return;
    const entry = { date: new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }), weight: val };
    persist({ ...data, weighIns: [...data.weighIns, entry] });
    setWeightInput("");
  };

  const setMedida = (m, v) => persist({ ...data, medidas: { ...data.medidas, [m]: v } });

  const handlePhoto = (slot, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => persist({ ...data, fotos: { ...data.fotos, [slot]: ev.target.result } });
    reader.readAsDataURL(file);
  };

  const chartData = data.weighIns.map((w) => ({ name: w.date, peso: w.weight }));

  return (
    <div className="px-5 pt-6">
      <p className="text-xs font-bold uppercase text-[#5F7A54] mb-2">Como tirar as medidas</p>
      <div className="bg-white rounded-2xl p-3.5 border border-[#e2ddc9] flex gap-3 items-center mb-2">
        <svg width="66" height="140" viewBox="0 0 76 160" className="flex-shrink-0">
          <path d="M28 8 Q26 2 38 2 Q50 2 48 8 Q52 10 50 20 Q49 28 44 30 L32 30 Q27 28 26 20 Q24 10 28 8 Z" fill="#2E2B20" />
          <ellipse cx="38" cy="20" rx="11" ry="13" fill="none" stroke="#2E2B20" strokeWidth="1.5" />
          <path d="M27 32 Q37 37 49 32" fill="none" stroke="#2E2B20" strokeWidth="1.5" />
          <path d="M27 32 Q21 55 25 74 Q19 93 23 117 Q21 132 27 155 M49 32 Q55 55 51 74 Q57 93 53 117 Q55 132 49 155" fill="none" stroke="#2E2B20" strokeWidth="1.5" />
          <path d="M25 74 Q38 80 51 74" fill="none" stroke="#2E2B20" strokeWidth="1.2" />
          <line x1="8" y1="68" x2="66" y2="68" stroke="#B5527A" strokeWidth="1.3" strokeDasharray="2,2" />
          <line x1="8" y1="104" x2="66" y2="104" stroke="#B5527A" strokeWidth="1.3" strokeDasharray="2,2" />
        </svg>
        <div className="text-[10.5px] text-[#4c4a3d] leading-loose">
          <p><b className="text-[#B5527A]">Cintura</b> — acima do umbigo</p>
          <p><b className="text-[#B5527A]">Quadril</b> — parte mais larga</p>
        </div>
      </div>
      <p className="text-[10px] text-[#8b897d] mb-4">Fita na horizontal, sem apertar, meça após soltar o ar.</p>

      <div className="flex gap-2 mb-3">
        <input value={weightInput} onChange={(e) => setWeightInput(e.target.value)} inputMode="decimal" placeholder="Peso hoje (kg)" className="flex-1 text-sm px-3 py-2 rounded-lg border border-[#e2ddc9]" />
        <button onClick={addWeight} className="bg-[#5F7A54] text-white text-sm font-bold px-4 rounded-lg">Salvar</button>
      </div>

      {chartData.length > 1 && (
        <div className="bg-white rounded-2xl border border-[#e2ddc9] p-2 mb-3" style={{ height: 130 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EFE9D8" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} />
              <YAxis tick={{ fontSize: 9 }} domain={["dataMin - 1", "dataMax + 1"]} />
              <Tooltip />
              <Line type="monotone" dataKey="peso" stroke="#B5527A" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      <div className="space-y-1.5 mb-4">
        {[...data.weighIns].reverse().map((w, i) => (
          <div key={i} className="flex justify-between bg-white rounded-lg px-3 py-2 border border-[#e2ddc9] text-xs">
            <span className="text-[#6b6858]">{w.date}</span><span className="font-bold text-[#2E2B20]">{w.weight} kg</span>
          </div>
        ))}
      </div>

      <div className="bg-[#EFE9D8] rounded-xl px-3 py-3 flex items-center gap-2 mb-4">
        <span className="text-lg">📏</span>
        <span className="text-[11.5px] text-[#4c4a3d] flex-1">Não tem fita métrica em casa?</span>
        <a href={TAPE_LINK} target="_blank" rel="noopener noreferrer" className="text-[10.5px] font-bold text-[#B5527A]">Comprar aqui →</a>
      </div>

      <p className="text-xs font-bold uppercase text-[#5F7A54] mb-2">Suas medidas (cm)</p>
      <div className="grid grid-cols-2 gap-2 mb-5">
        {MEASURES.map((m) => (
          <div key={m}>
            <label className="text-[10px] text-[#6b6858] block mb-1">{m}</label>
            <input value={data.medidas[m] || ""} onChange={(e) => setMedida(m, e.target.value)} inputMode="decimal" placeholder="cm" className="w-full text-xs px-2 py-1.5 rounded-lg border border-[#e2ddc9]" />
          </div>
        ))}
      </div>

      <p className="text-xs font-bold uppercase text-[#5F7A54] mb-2">Registro fotográfico</p>
      <div className="grid grid-cols-2 gap-2.5">
        {["frente", "perfil"].map((slot) => (
          <label key={slot} className="aspect-[3/4] bg-[#EFE9D8] border-2 border-dashed border-[#93A981] rounded-xl flex items-center justify-center text-xs text-[#6b6858] cursor-pointer overflow-hidden bg-cover bg-center"
            style={data.fotos[slot] ? { backgroundImage: `url(${data.fotos[slot]})`, border: "2px solid #93A981" } : {}}>
            {!data.fotos[slot] && (slot === "frente" ? "Frente" : "Perfil")}
            <input ref={fileRefs[slot]} type="file" accept="image/*" className="hidden" onChange={(e) => handlePhoto(slot, e.target.files[0])} />
          </label>
        ))}
      </div>
      <p className="text-[10px] text-[#8b897d] mt-2">Essa foto não é pra postar. É pra você comparar daqui a 15 dias.</p>
    </div>
  );
}
