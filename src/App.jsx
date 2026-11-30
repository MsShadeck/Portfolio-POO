import { useState } from "react";
import foto from "./assets/foto.jpeg";
import { instituicao, discente, diario, atividades, projeto } from "./dados.js";
import { diarioNovo, atividadesNovas, avaliacao } from "./dadosNovos.js";

const todoDiario = [...diario, ...diarioNovo];
const todasAtividades = [...atividades, ...atividadesNovas];

const secoes = [
  { id: "apresentacao", rotulo: "Apresentação" },
  { id: "diario", rotulo: "Diário" },
  { id: "atividades", rotulo: "Atividades" },
  { id: "projeto", rotulo: "Projeto" },
];

function Topo() {
  return (
    <header className="topo">
      <div className="container topo-conteudo">
        <a href="#apresentacao" className="topo-nome">{discente.nome}</a>
        <nav aria-label="Seções do portfólio">
          {secoes.map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.rotulo}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

// 1. Apresentação institucional e pessoal
function Apresentacao() {
  return (
    <section id="apresentacao" className="apresentacao" aria-label="Apresentação institucional e pessoal">
      <div className="container">
        <dl className="carimbo" aria-label="Identificação institucional">
          <div className="carimbo-celula carimbo-instituicao">
            <dt>Instituição</dt>
            <dd>
              <strong>{instituicao.nome}</strong>
              <span>{instituicao.nomeCompleto}</span>
            </dd>
          </div>
          <div className="carimbo-celula carimbo-curso">
            <dt>Curso</dt>
            <dd>{instituicao.curso}</dd>
          </div>
          <div className="carimbo-celula">
            <dt>Disciplina</dt>
            <dd>{instituicao.disciplina}</dd>
          </div>
          <div className="carimbo-celula">
            <dt>Docente</dt>
            <dd>{instituicao.docente}</dd>
          </div>
          <div className="carimbo-celula">
            <dt>Semestre</dt>
            <dd>{instituicao.semestre}</dd>
          </div>
        </dl>

        <div className="sobre-grid">
          <figure className="foto-bloco">
            <img src={foto} width="880" height="1100" fetchPriority="high" alt={`Foto de ${discente.nome}`} />
            <div className="uml" aria-label="Diagrama de classe sobre mim">
              <p className="uml-nome">Eu</p>
              <ul className="uml-atributos">
                {discente.atributos.map((a) => (
                  <li key={a.nome}>
                    - {a.nome}: <span className="uml-tipo">{a.tipo}</span> = {a.valor}
                  </li>
                ))}
              </ul>
              <ul className="uml-metodos">
                {discente.metodos.map((m) => (
                  <li key={m}>+ {m}</li>
                ))}
              </ul>
            </div>
          </figure>

          <div className="sobre-texto">
            <p className="sobre-legenda">Portfólio digital de</p>
            <h1>{discente.nome}</h1>

            <dl className="dados-discente">
              <div><dt>RA</dt><dd>{discente.ra}</dd></div>
              <div><dt>E-mail institucional</dt><dd>{discente.email}</dd></div>
              <div><dt>Período</dt><dd>{discente.periodo}</dd></div>
            </dl>

            <h2 className="subtitulo">Perfil acadêmico e profissional</h2>
            {discente.perfil.map((p, i) => (
              <p key={i} className="paragrafo">{p}</p>
            ))}

            <ul className="contatos">
              {discente.contatos.map((c) => (
                <li key={c.rotulo}>
                  <a href={c.link} target="_blank" rel="noreferrer">{c.rotulo}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// 2. Diário de bordo
function Diario() {
  const campos = [
    { chave: "conteudo", rotulo: "Conteúdo do material" },
    { chave: "proposta", rotulo: "Atividade proposta" },
    { chave: "cenario", rotulo: "Cenário proposto" },
    { chave: "duvidas", rotulo: "Dúvidas debatidas" },
    { chave: "discussoes", rotulo: "Discussões técnicas" },
    { chave: "dinamica", rotulo: "Dinâmica realizada" },
  ];

  return (
    <section id="diario" className="secao">
      <div className="container">
        <header className="secao-cabecalho">
          <h2>Diário de bordo</h2>
          <p>Registro de TP I: conceitos de POO, cenários, materiais e atividades propostas.</p>
        </header>

        <ol className="linha-tempo">
          {todoDiario.map((e) => (
            <li className="registro" key={e.titulo}>
              <div className="registro-data">
                <span className="registro-aula">{e.aula ? `Aula ${e.aula}` : "Material"}</span>
                <time>{e.data}</time>
              </div>
              <div className="registro-corpo">
                <h3>{e.titulo}</h3>
                <ul className="etiquetas" aria-label="Conceitos abordados">
                  {e.conceitos.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <dl className="registro-campos">
                  {campos.filter((campo) => e[campo.chave]).map((campo) => (
                    <div key={campo.chave}>
                      <dt>{campo.rotulo}</dt>
                      <dd>{e[campo.chave]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// 3. Repositório de atividades
function CaixaCodigo({ arquivo, codigo }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo.trim());
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="codigo-caixa">
      <div className="codigo-barra">
        <span>{arquivo}</span>
        <button type="button" onClick={copiar} aria-label={copiado ? `${arquivo} copiado` : `Copiar código de ${arquivo}`}>
          <span aria-live="polite">{copiado ? "Copiado" : "Copiar código"}</span>
        </button>
      </div>
      <pre tabIndex={0} role="region" aria-label={`Conteúdo de ${arquivo}`} translate="no"><code>{codigo.trim()}</code></pre>
    </div>
  );
}

// Um arquivo aparece aberto; vários ficam recolhidos para a página não ficar longa demais
function ListaCodigos({ codigos }) {
  if (codigos.length === 1) return <CaixaCodigo {...codigos[0]} />;

  return (
    <div className="arquivos">
      {codigos.map((c, i) => (
        <details key={c.arquivo} open={i === 0}>
          <summary translate="no">{c.arquivo}</summary>
          <CaixaCodigo {...c} />
        </details>
      ))}
    </div>
  );
}

function Atividades() {
  return (
    <section id="atividades" className="secao">
      <div className="container">
        <header className="secao-cabecalho">
          <h2>Atividades e resoluções</h2>
          <p>Exercícios, estudos de caso e desafios práticos, com código comentado e explicação.</p>
        </header>

        <nav className="indice" aria-label="Índice de atividades">
          <ol>
            {todasAtividades.map((a) => (
              <li key={a.numero}>
                <a href={`#atividade-${a.numero}`}>
                  <span>{String(a.numero).padStart(2, "0")}</span> {a.titulo}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {todasAtividades.map((a) => (
          <article className="atividade" id={`atividade-${a.numero}`} key={a.numero}>
            <header className="atividade-cabecalho">
              <span className="atividade-numero">Atividade {a.numero}</span>
              <h3>{a.titulo}</h3>
              <p className="atividade-meta">{a.tipo}</p>
              <time className="atividade-meta">{a.data}</time>
            </header>

            <div className="atividade-corpo">
              <div className="bloco">
                <h4 className="subtitulo">Enunciado</h4>
                <p className="paragrafo">{a.enunciado}</p>
              </div>

              {a.questoes && (
                <div className="bloco">
                  <h4 className="subtitulo">{a.tituloQuestoes || "Questões"}</h4>
                  <dl className="questoes">
                    {a.questoes.map((q) => (
                      <div key={q.pergunta}>
                        <dt>{q.pergunta}</dt>
                        <dd>{q.resposta}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {a.passos && (
                <div className="bloco">
                  <h4 className="subtitulo">Roteiro passo a passo</h4>
                  <ol className="passos">
                    {a.passos.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                </div>
              )}

              {a.codigos && (
                <div className="bloco">
                  <h4 className="subtitulo">{a.tituloCodigo || "Resolução em Python"}</h4>
                  <ListaCodigos codigos={a.codigos} />
                </div>
              )}

              {a.imagens && (
                <div className="bloco">
                  <h4 className="subtitulo">Programa em execução</h4>
                  <div className="telas">
                    {a.imagens.map((img) => (
                      <figure key={img.legenda}>
                        <img src={img.src} alt={img.legenda} width={img.largura} height={img.altura} loading="lazy" />
                        <figcaption>{img.legenda}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {a.codigo && (
                <div className="bloco">
                  <h4 className="subtitulo">{a.tituloCodigo || `Resolução em ${a.linguagem}`}</h4>
                  <CaixaCodigo arquivo={a.arquivo} codigo={a.codigo} />
                </div>
              )}

              <div className="bloco">
                <h4 className="subtitulo">Explicação do código</h4>
                <p className="paragrafo">{a.explicacao}</p>
              </div>

              {a.reflexao && (
                <aside className="bloco nota">
                  <h4 className="subtitulo">Reflexão individual</h4>
                  <p>{a.reflexao}</p>
                </aside>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// 4. Escopo do projeto POO
function Projeto() {
  return (
    <section id="projeto" className="secao">
      <div className="container">
        <header className="secao-cabecalho">
          <h2>Projeto POO</h2>
          <p>Projeto em equipe: tema, integrantes, regras de negócio, as quatro etapas da Avaliação II e a versão final.</p>
        </header>

        <div className="projeto-tema">
          <h3 className="subtitulo">Tema do projeto</h3>
          <p className="tema-nome">{projeto.tema}</p>
          <p className="paragrafo">{projeto.contexto}</p>
        </div>

        <div className="projeto-bloco">
          <h3 className="subtitulo">Equipe</h3>
          <div className="tabela-rolagem">
            <table className="tabela-equipe">
              <thead>
                <tr>
                  <th scope="col">Nome</th>
                  <th scope="col">RA</th>
                  <th scope="col">Responsabilidade inicial</th>
                </tr>
              </thead>
              <tbody>
                {projeto.equipe.map((pessoa) => (
                  <tr key={pessoa.nome}>
                    <td>{pessoa.nome}</td>
                    <td>{pessoa.ra}</td>
                    <td>{pessoa.responsabilidade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="projeto-bloco">
          <h3 className="subtitulo">Regras de negócio</h3>
          <ol className="regras">
            {projeto.regras.map((regra, i) => (
              <li key={i}>
                <span className="regra-codigo">RN{String(i + 1).padStart(2, "0")}</span>
                <p>{regra}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="projeto-bloco">
          <h3 className="subtitulo">Classes do escopo inicial</h3>
          <ul className="classes-grid">
            {projeto.classes.map((c) => (
              <li className="classe-caixa" key={c.nome}>
                <p className="classe-nome">{c.nome}</p>
                <p className="classe-descricao">{c.descricao}</p>
              </li>
            ))}
          </ul>
        </div>

        {avaliacao.etapas.map((etapa, i) => (
          <article className="etapa" id={`etapa-${i + 1}`} key={etapa.titulo}>
            <header>
              <span className="atividade-numero">Etapa {i + 1}</span>
              <h3>{etapa.titulo}</h3>
              <p className="paragrafo">{etapa.descricao}</p>
            </header>
            <ListaCodigos codigos={etapa.codigos} />
          </article>
        ))}

        <article className="etapa" id="versao-final">
          <header>
            <span className="atividade-numero">Avaliação II</span>
            <h3>Versão final</h3>
            <p className="paragrafo">{avaliacao.versaoFinal}</p>
            <ul className="contatos">
              <li><a href={avaliacao.repositorio} target="_blank" rel="noreferrer">Código no GitHub</a></li>
              {avaliacao.video && (
                <li><a href={avaliacao.video} target="_blank" rel="noreferrer">Vídeo do projeto</a></li>
              )}
            </ul>
          </header>
          <div>
            <h4 className="subtitulo">Resultado no console</h4>
            <CaixaCodigo arquivo="Saída do main.py" codigo={avaliacao.saida} />
          </div>
        </article>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape-conteudo">
        <p>{discente.nome}, RA {discente.ra}</p>
        <p>{instituicao.nome}, {instituicao.disciplina}, {instituicao.semestre}</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Topo />
      <main id="conteudo" tabIndex={-1}>
        <Apresentacao />
        <Diario />
        <Atividades />
        <Projeto />
      </main>
      <Rodape />
    </>
  );
}

