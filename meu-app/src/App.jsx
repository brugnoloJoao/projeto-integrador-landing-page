import { useEffect, useState } from 'react'
import plataformaImg from './assets/img/plataforma-de-petroleo.avif'
import producaoImg from './assets/img/producao-de-petroleo.avif'
import './App.css'

/* ===================== ÍCONES (SVG inline, sem biblioteca) ===================== */

const caminhos = {
  seta: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 13l4 4L19 7',
  x: 'M6 6l12 12M18 6L6 18',
  alerta: 'M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  rede: 'M12 3v6m0 0l-6 6m6-6l6 6M4 15h4v4H4zm12 0h4v4h-4zM10 3h4v4h-4z',
  grafico: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  tela: 'M3 4h18v12H3zM8 20h8M12 16v4',
  chevron: 'M6 9l6 6 6-6',
  menu: 'M4 6h16M4 12h16M4 18h16',
}

function Icone({ nome, className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={caminhos[nome]} />
    </svg>
  )
}

/* ===================== DADOS ===================== */

const navLinks = [
  { id: 'solucao', label: 'Solução' },
  { id: 'modulos', label: 'Módulos' },
  { id: 'tecnologia', label: 'Tecnologia' },
  { id: 'escopo', label: 'Escopo' },
  { id: 'equipe', label: 'Nossa equipe' },
]

const fluxo = [
  { etapa: 'Campo', texto: 'Sensores IoT / SCADA' },
  { etapa: 'Protocolo', texto: 'OPC UA / MQTT' },
  { etapa: 'Nuvem', texto: 'Ingestão + Séries temporais' },
  { etapa: 'Análise', texto: 'Detecção de anomalias' },
  { etapa: 'Decisão', texto: 'Alertas + Ordens de serviço' },
  { etapa: 'Operador', texto: 'Dashboard web' },
]

const indicadores = [
  { sigla: 'MTBF', titulo: 'Mean Time Between Failures', texto: 'Tempo médio entre falhas, calculado por ativo' },
  { sigla: 'MTTR', titulo: 'Mean Time To Repair', texto: 'Tempo médio de reparo por ordem de serviço' },
  { sigla: '24/7', titulo: '24 horas por dia, 7 dias por semana', texto: 'Monitoramento contínuo com alertas automáticos' },
]

const pilares = [
  { icone: 'rede', titulo: 'Integração', texto: 'Conecta com SCADA e sensores existentes via OPC UA e MQTT.' },
  {
    icone: 'grafico',
    titulo: 'Manutenção antes da falha',
    texto: 'Modelos de ciência de dados identificam desvios de temperatura, pressão e vibração para evitar uma parada não planejada.',
  },
  {
    icone: 'tela',
    titulo: 'Um dashboard, três perfis',
    texto: 'Operador, engenheiro e gestor enxergam o mesmo dado com o nível de detalhe certo para cada função.',
  },
]

const modulos = [
  {
    id: 'm1',
    titulo: '01 · Backend e integração de dados',
    obrigatorio: true,
    descricao: 'API para ingestão, tratamento e disponibilização dos dados, com controle de acesso por perfil de usuário.',
    itens: [
      'Conectores OPC UA (SCADA) e MQTT (sensores IoT)',
      'Persistência de séries temporais e dados relacionais de ativos',
      'Motor de regras para alertas de desvio operacional',
      'Gestão de ativos, ordens de serviço e histórico de manutenção',
    ],
  },
  {
    id: 'm2',
    titulo: '02 · Dashboard web',
    obrigatorio: true,
    descricao: 'Aplicação web responsiva para monitoramento em tempo real e gestão de manutenção.',
    itens: [
      'Gráficos de tendência, status de equipamentos e tabela de ativos',
      'Painel de alertas e notificações',
      'Relatórios gerenciais com integração ao Power BI',
      'Interface de gestão de ordens de manutenção',
    ],
  },
  {
    id: 'm3',
    titulo: '03 · Computação em nuvem',
    obrigatorio: true,
    descricao: 'Hospedagem escalável com serviços gerenciados e entrega contínua.',
    itens: [
      'Banco de dados, mensageria e armazenamento gerenciados (AWS, Azure ou GCP)',
      'Escalabilidade automática para picos de eventos IoT/SCADA',
      'Pipeline de CI/CD para deploy contínuo',
      'Observabilidade: logs, métricas e saúde da aplicação',
    ],
  },
  {
    id: 'm4',
    titulo: '04 · Ciência de dados',
    obrigatorio: true,
    descricao: 'Modelos preditivos e indicadores de confiabilidade a partir do histórico de sensores.',
    itens: [
      'Análise exploratória e detecção de anomalias',
      'KPIs de confiabilidade: MTBF, MTTR, disponibilidade',
      'Python, pandas, scikit-learn, Jupyter e Power BI',
    ],
  },
  {
    id: 'm5',
    titulo: '05 · Automação industrial / TA',
    obrigatorio: true,
    descricao: 'A camada que conversa com o chão de fábrica, validada em ambiente simulado.',
    itens: [
      'Integração via OPC UA e MQTT com SCADA e sensores IoT',
      'Simulação do ambiente de planta para testes e validação, sem planta real',
      'Documentação da arquitetura de comunicação entre TA e TI',
    ],
  },
  {
    id: 'm6',
    titulo: '06 · Realidade Aumentada',
    obrigatorio: false,
    descricao:
      'Camada de visualização em campo, construída sobre a mesma API do núcleo — sem criar dependência. Condicionada a tempo/recursos disponíveis da equipe.',
    itens: [
      'Reconhecimento de equipamento via marcador ou visão computacional (Unity 3D + ARFoundation/Vuforia)',
      'Exibição de dados operacionais em tempo real sobre o equipamento identificado',
      'Testes de usabilidade (SUS) e avaliação ergonômica (ISO 9241 / NR-17)',
      'MVP em tablet/smartphone; validação em smart glasses é etapa estendida, não obrigatória',
    ],
  },
]

const tecnologias = [
  { camada: 'Frontend', tec: 'React, Vue ou Angular + biblioteca de gráficos (Recharts / D3)' },
  { camada: 'Backend', tec: 'Python, C# ou Java (Spring Boot)' },
  { camada: 'Banco de dados', tec: 'PostgreSQL (relacional) + Azure CosmosDB, AWS DynamoDB ou Cloud Firestore (não relacional)' },
  { camada: 'Integração TA', tec: 'OPC UA, MQTT' },
  { camada: 'Nuvem', tec: 'AWS, Azure ou GCP — serviços gerenciados de banco de dados, mensageria e containers' },
  { camada: 'Ciência de dados', tec: 'Python (pandas, scikit-learn)' },
  { camada: 'RA (opcional)', tec: 'Unity 3D, ARFoundation, Vuforia' },
]

const noEscopo = [
  'Integração com dados simulados ou históricos de SCADA/IoT',
  'Simulação do ambiente de planta para testes e validação',
  'Modelos de detecção de anomalia e manutenção preditiva',
  'Dashboard web hospedado em ambiente cloud',
  'Documentação da arquitetura TI + TA',
]

const foraEscopo = [
  'Testes em ambiente real de planta operante',
  'Aquisição e configuração de hardware físico de sensores industriais',
  'Certificação ou homologação de segurança industrial (SIL, ATEX)',
  'Substituição de sistemas SCADA legados',
]

const riscos = [
  'Projeto permanece em fase teórica/exploratória, sem testes em planta real.',
  'Validação da integração depende da disponibilidade de dados reais, simulados ou históricos de sensores/SCADA.',
  'Equipe pode precisar de capacitação em protocolos industriais (OPC UA/MQTT) caso não haja domínio prévio.',
  'Sistemas legados podem exigir adaptadores ou middlewares específicos para integração.',
  'O módulo de Realidade Aumentada está sujeito a corte total caso o cronograma do núcleo não seja cumprido.',
]

const equipe = [
  {
    nome: 'Samuel Sousa',
    cargo: 'Dev Full-Stack',
    link: 'https://samuel-log.github.io/meu-portfolio/',
    foto: 'https://avatars.githubusercontent.com/u/267396546?v=4',
    descricao: 'Codifica, testa e mantém as funcionalidades do sistema, garantindo performance, segurança e uma entrega de alta qualidade.',
  },
  {
    nome: 'Lavynia Oliveira',
    cargo: 'PM - Product Manager & DEV',
    link: 'https://lavyniaoliveira.github.io/pag-pessoal/',
    foto: 'https://avatars.githubusercontent.com/u/283023506?v=4',
    descricao: 'Responsável pelo planejamento do produto, definição de objetivos e acompanhamento da evolução do projeto.',
  },
  {
    nome: 'João Brugnolo',
    cargo: 'PO - Product Owner & DEV',
    link: 'https://brugnolojoao.github.io/pagina-pessoal/',
    foto: 'https://avatars.githubusercontent.com/u/189455137?v=4',
    descricao:
      'Responsável por definir prioridades do produto, organizar as demandas e alinhar as necessidades do projeto com a equipe de desenvolvimento.',
  },
  {
    nome: 'Cauã Rodrigues',
    cargo: 'Tech Lead & DEV',
    link: 'https://goose-cauarodrigues.github.io/Portifolio/',
    foto: 'https://github.com/goose-cauarodrigues.png',
    descricao: 'Responsável pela qualidade do código, decisões tecnológicas e orientação técnica da equipe.',
  },
]

/* ===================== HOOK: seção visível (substitui o scrollspy do Bootstrap) ===================== */

function useSecaoAtiva(ids) {
  const [ativa, setAtiva] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtiva(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return ativa
}

/* ===================== COMPONENTES REUTILIZÁVEIS ===================== */

function Secao({ id, className = '', style, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-16 border-b border-neutral-800 py-20 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-4">{children}</div>
    </section>
  )
}

function Cabecalho({ id, rotulo, titulo, children }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-1 text-sm font-medium uppercase tracking-wider text-petro">{rotulo}</p>
      <h2 id={`${id}-titulo`} className="mb-3 text-3xl font-bold md:text-4xl">
        {titulo}
      </h2>
      {children && <p className="text-neutral-400">{children}</p>}
    </div>
  )
}

/* ===================== SEÇÕES ===================== */

function Navbar() {
  const [aberto, setAberto] = useState(false)
  const ativa = useSecaoAtiva(navLinks.map((l) => l.id))

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-black/80 backdrop-blur" aria-label="Navegação principal">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold" aria-label="PetroSync — voltar ao topo">
          <span className="size-3 animate-pulse rounded-full bg-green-500" aria-hidden="true"></span>
          PetroSync
        </a>

        <button
          type="button"
          className="rounded-md p-2 text-neutral-300 hover:bg-neutral-800 lg:hidden"
          aria-controls="nav"
          aria-expanded={aberto}
          aria-label="Alternar navegação"
          onClick={() => setAberto(!aberto)}
        >
          <Icone nome="menu" className="size-6" />
        </button>

        <ul
          id="nav"
          className={`${aberto ? 'flex' : 'hidden'} absolute left-0 top-16 w-full flex-col gap-1 border-b border-neutral-800 bg-black p-4 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setAberto(false)}
                aria-current={ativa === link.id ? 'true' : undefined}
                className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                  ativa === link.id ? 'text-petro' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="lg:ml-2">
            <a
              href="#contato"
              onClick={() => setAberto(false)}
              className="block rounded-md bg-petro px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Falar com o time
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header
      id="top"
      aria-labelledby="hero-titulo"
      className="border-b border-neutral-800 bg-cover bg-bottom py-28"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.92) 100%), url(${plataformaImg})`,
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="mb-5 inline-block rounded-full border border-petro/60 bg-petro/10 px-3 py-1 text-xs font-medium tracking-wider text-petro">
            MANUTENÇÃO · REFINO DE PETRÓLEO
          </span>
          <h1 id="hero-titulo" className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Uma torre de controle para a <span className="text-petro">manutenção</span> da sua planta
          </h1>
          <p className="text-lg text-neutral-300">
            O PetroSync centraliza dados de sensores IoT e sistemas SCADA, aplica ciência de dados para notificar falhas
            antes que elas parem a operação, e entrega tudo em dashboards que qualquer engenheiro de manutenção entende de
            cara.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#solucao" className="rounded-lg bg-petro px-6 py-3 font-semibold text-black transition hover:-translate-y-0.5 hover:brightness-110">
              Ver como funciona
            </a>
            <a href="#equipe" className="rounded-lg border border-neutral-500 px-6 py-3 transition hover:border-white hover:bg-white/5">
              Conheça a equipe
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

function Solucao() {
  return (
    <Secao id="solucao" className="bg-petro-dark">
      <div className="mb-16 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Cabecalho id="solucao" rotulo="A solução" titulo="TI e Automação Industrial, na mesma plataforma">
            O PetroSync nasceu para resolver um problema específico: dados de planta que ficam presos em sistemas SCADA
            isolados, sem virar decisão de manutenção a tempo. A plataforma surge com a ideia de fazer essa ponte.
          </Cabecalho>
        </div>

        {/* Fluxo de dados */}
        <div className="rounded-2xl border border-neutral-800 bg-black p-6 lg:col-span-7">
          <p id="fluxo-titulo" className="mb-4 text-xs font-medium uppercase tracking-wider text-petro">
            Fluxo de dados — do sensor ao alerta
          </p>
          <ol aria-labelledby="fluxo-titulo" className="grid gap-3 sm:grid-cols-3">
            {fluxo.map((passo, i) => (
              <li
                key={passo.etapa}
                className="group relative rounded-lg border border-petro/40 bg-neutral-900 p-3 text-center transition hover:-translate-y-1 hover:border-petro hover:shadow-lg hover:shadow-petro/10"
              >
                <span className="text-[10px] text-neutral-500">{String(i + 1).padStart(2, '0')}</span>
                <div className="text-xs uppercase text-petro">{passo.etapa}</div>
                <div className="text-sm font-semibold">{passo.texto}</div>
              </li>
            ))}
          </ol>
          <hr className="my-5 border-neutral-800" />
          <p className="text-sm text-neutral-500">
            O módulo de Realidade Aumentada consome a mesma API, como camada opcional de visualização em campo.
          </p>
        </div>
      </div>

      {/* Indicadores */}
      <ul aria-label="Indicadores de confiabilidade" className="mb-16 grid overflow-hidden rounded-2xl border border-neutral-800 bg-black md:grid-cols-3">
        {indicadores.map((ind) => (
          <li key={ind.sigla} className="border-neutral-800 p-6 text-center not-last:border-b md:not-last:border-b-0 md:not-last:border-r">
            <abbr title={ind.titulo} className="text-3xl font-bold text-petro no-underline">
              {ind.sigla}
            </abbr>
            <p className="mt-1 text-sm text-neutral-400">{ind.texto}</p>
          </li>
        ))}
      </ul>

      {/* Pilares */}
      <div className="grid gap-8 md:grid-cols-3">
        {pilares.map((p) => (
          <div key={p.titulo}>
            <div className="mb-4 inline-flex rounded-lg bg-petro/10 p-3 text-petro">
              <Icone nome={p.icone} className="size-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{p.titulo}</h3>
            <p className="text-sm text-neutral-400">{p.texto}</p>
          </div>
        ))}
      </div>
    </Secao>
  )
}

function Modulos() {
  const [aberto, setAberto] = useState('m1')

  return (
    <Secao id="modulos">
      <Cabecalho id="modulos" rotulo="Escopo funcional" titulo="Seis módulos, um só sistema">
        Cinco módulos formam o núcleo obrigatório da plataforma. A Realidade Aumentada é entregável adicional — não trava a
        entrega principal.
      </Cabecalho>

      <div className="divide-y divide-neutral-800 overflow-hidden rounded-2xl border border-neutral-800">
        {modulos.map((m) => {
          const estaAberto = aberto === m.id
          return (
            <div key={m.id} className="bg-petro-dark">
              <h3 id={`${m.id}-titulo`}>
                <button
                  type="button"
                  aria-expanded={estaAberto}
                  aria-controls={m.id}
                  onClick={() => setAberto(estaAberto ? null : m.id)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-white/5"
                >
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-semibold ${
                      m.obrigatorio ? 'bg-green-600 text-white' : 'bg-petro text-black'
                    }`}
                  >
                    {m.obrigatorio ? 'Obrigatório' : 'Opcional'}
                  </span>
                  <span className="flex-1 font-medium">{m.titulo}</span>
                  <Icone nome="chevron" className={`size-5 transition-transform duration-300 ${estaAberto ? 'rotate-180 text-petro' : ''}`} />
                </button>
              </h3>

              {/* Truque do grid-rows para animar a altura */}
              <div
                id={m.id}
                role="region"
                aria-labelledby={`${m.id}-titulo`}
                className={`grid transition-all duration-300 ${estaAberto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 text-sm text-neutral-400">
                    <p className="mb-3">{m.descricao}</p>
                    <ul className="list-disc space-y-1 pl-5">
                      {m.itens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Secao>
  )
}

function Tecnologia() {
  return (
    <Secao
      id="tecnologia"
      className="bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.88), rgba(0,0,0,0.95)), url(${producaoImg})` }}
    >
      <Cabecalho id="tecnologia" rotulo="Stack técnica" titulo="Tecnologia escolhida para o contexto, não pela moda">
        Ferramentas consolidadas, amplamente documentadas e adequadas ao porte de um projeto integrador de TI — sem exigir
        hardware especializado para a entrega principal.
      </Cabecalho>

      <div className="overflow-x-auto rounded-2xl border border-neutral-800" role="region" aria-labelledby="tecnologia-titulo" tabIndex={0}>
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Tecnologias sugeridas por camada da arquitetura</caption>
          <thead className="bg-black/60 text-neutral-300">
            <tr>
              <th scope="col" className="px-5 py-3">Camada</th>
              <th scope="col" className="px-5 py-3">Tecnologias sugeridas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {tecnologias.map((t) => (
              <tr key={t.camada} className="transition hover:bg-petro/5">
                <th scope="row" className="whitespace-nowrap px-5 py-3 font-semibold">{t.camada}</th>
                <td className="px-5 py-3 text-neutral-400">{t.tec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Secao>
  )
}

function Escopo() {
  return (
    <Secao id="escopo" className="bg-petro-dark">
      <Cabecalho id="escopo" rotulo="Limites do projeto" titulo="O que entra e o que fica de fora">
        Clareza de escopo evita retrabalho. O PetroSync é dimensionado para um projeto integrador acadêmico de TI — não para
        substituir infraestrutura industrial existente.
      </Cabecalho>

      <div className="mb-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-l-4 border-green-600/60 border-l-green-500 bg-black p-6">
          <h3 id="no-escopo-titulo" className="mb-4 text-xs font-semibold uppercase tracking-wider text-green-500">No escopo</h3>
          <ul aria-labelledby="no-escopo-titulo" className="space-y-3">
            {noEscopo.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-neutral-300">
                <Icone nome="check" className="size-5 shrink-0 text-green-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-l-4 border-neutral-700 border-l-neutral-500 bg-black p-6">
          <h3 id="fora-escopo-titulo" className="mb-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Fora do escopo</h3>
          <ul aria-labelledby="fora-escopo-titulo" className="space-y-3">
            {foraEscopo.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-neutral-400">
                <Icone nome="x" className="size-5 shrink-0 text-red-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 id="riscos-titulo" className="mb-4 text-xs font-medium uppercase tracking-wider text-petro">Riscos e restrições</h3>
      <ul aria-labelledby="riscos-titulo" className="divide-y divide-neutral-800 rounded-2xl border border-neutral-800 bg-black">
        {riscos.map((r) => (
          <li key={r} className="flex gap-3 px-5 py-3 text-sm text-neutral-400">
            <Icone nome="alerta" className="size-5 shrink-0 text-petro" />
            {r}
          </li>
        ))}
      </ul>
    </Secao>
  )
}

function Equipe() {
  return (
    <Secao id="equipe">
      <Cabecalho id="equipe" rotulo="Conheça nossa equipe" titulo="Quem está construindo o PetroSync">
        Um time pequeno, organizado pelas mesmas camadas do sistema que constrói: dados de campo, nuvem, ciência de dados e
        experiência do operador.
      </Cabecalho>

      <ul aria-label="Membros da equipe" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {equipe.map((p) => (
          <li key={p.nome}>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.nome}, ${p.cargo} — abrir página em nova aba`}
              className="group block h-full rounded-2xl border border-petro/40 bg-petro-dark p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-petro hover:shadow-xl hover:shadow-petro/10"
            >
              <img
                src={p.foto}
                alt=""
                className="mx-auto mb-4 size-20 rounded-full border-2 border-neutral-700 object-cover transition group-hover:scale-110 group-hover:border-petro"
              />
              <h4 className="text-lg font-semibold">{p.nome}</h4>
              <p className="mb-3 text-sm text-petro">{p.cargo}</p>
              <p className="text-sm text-neutral-400">{p.descricao}</p>
            </a>
          </li>
        ))}
      </ul>
    </Secao>
  )
}

function Contato() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-16 bg-black py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-1 text-sm font-medium uppercase tracking-wider text-petro">Próximo passo</p>
          <h2 id="contato-titulo" className="mb-2 text-3xl font-bold">Vamos apresentar o PetroSync para sua equipe</h2>
          <p className="text-neutral-400">
            Preparamos uma demonstração do fluxo completo da ingestão de dados via OPC UA/MQTT até o alerta de manutenção
            preditiva no dashboard.
          </p>
        </div>
        <a
          href="mailto:contato@petrosync.dev"
          className="rounded-lg bg-petro px-6 py-3 text-lg font-semibold text-black transition hover:-translate-y-0.5 hover:brightness-110"
        >
          contato@petrosync.dev
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-black py-6 text-sm text-neutral-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
        <strong className="text-neutral-300">PetroSync</strong>
        <span>Plataforma de gestão de manutenção e monitoramento de ativos — refino de petróleo</span>
      </div>
    </footer>
  )
}

/* ===================== APP ===================== */

function App() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-petro focus:p-2 focus:text-black"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <Solucao />
        <Modulos />
        <Tecnologia />
        <Escopo />
        <Equipe />
        <Contato />
      </main>

      <Footer />
    </>
  )
}

export default App