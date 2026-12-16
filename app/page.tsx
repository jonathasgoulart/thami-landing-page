import type { Metadata } from "next";
import { Archivo, Archivo_Black, Inter_Tight } from "next/font/google";
import "./midiakit.css";

const disp = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--f-disp", display: "swap" });
const tit = Archivo({ weight: ["500", "600", "800"], subsets: ["latin"], variable: "--f-tit", display: "swap" });
const texto = Inter_Tight({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--f-texto", display: "swap" });

const DESC = "THAMI: voz magnética, potência de palco e a renovação sofisticada da música preta brasileira. Mídia kit, história, RELEVURAS, shows e contatos.";

export const metadata: Metadata = {
  title: "THAMI · Mídia kit · RELEVURAS",
  description: DESC,
  openGraph: { title: "THAMI · RELEVURAS", description: DESC, url: "https://www.thami.app", siteName: "THAMI", locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image", title: "THAMI · RELEVURAS", description: DESC },
};

const SP = "https://open.spotify.com/artist/6fupiyOvfbI12eijANkwZL";
const ALB = "https://open.spotify.com/album/1OEJBUlrbK9kHySgk4w09h";
const YT_SHOW = "https://www.youtube.com/watch?v=T6LbJ_iKIYQ";
const DRV = "https://drive.google.com/drive/folders/1V20efZst7IeYDrkdRrOkVLyJcZ-926QK";
const FOT = "https://drive.google.com/drive/folders/1sAVgW_EQXSSCMtEaxIULtW0MJbeymc7n?usp=sharing";
const RID = "https://drive.google.com/drive/folders/1shKzKIpY4loJc0UrPmodlIyWzmwDyx24?usp=drive_link";
const G1 = "https://g1.globo.com/pop-arte/musica/blog/mauro-ferreira/post/2026/08/05/thami-faz-feats-com-luedji-luna-e-com-rashid-no-segundo-album-relevuras.ghtml";
const BB = "https://billboard.com.br/thami-relevuras-luedji-luna-e-rashid/";
const HB = "https://www.instagram.com/p/DZc9CpfIPbo/";
const IMG = "/midiakit/";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const redes: [string, string, string][] = [
  ["Spotify", SP, "Ouvir"],
  ["YouTube", "https://www.youtube.com/@OFICIALTHAMI", "Clipes e show"],
  ["Instagram", "https://www.instagram.com/oficialthami/", "@oficialthami"],
];

const conquistas = [
  ["Spotify", "Artista Amplifika", "THAMI foi escolhida como artista do programa Amplifika do Spotify."],
  ["Spotify · escolha dos editores", "Ainda é Pouco", "Na playlist dos editores do Spotify com as melhores músicas de 2026."],
];

const numeros = [
  ["+300 mil", "plays na 1ª semana de Relevuras"],
  ["90 mil", "ouvintes mensais"],
  ["+12", "playlists editoriais"],
  ["+25", "grandes palcos"],
];

const playlists = ["Melhores Músicas de 2026", "R&B Brasil · capa Spotify", "R&B Brasil · capa YouTube Music", "EQUAL Brasil", "Divina MPB", "Amor I Love You", "Flow Romance", "suíte.", "flora", "CASA LIMPA"];

const atos = [
  ["I", "O corpo antes da voz", "Nilópolis, Baixada Fluminense", "0086", "Antes do microfone, o instrumento de THAMI era o ritmo. Foram mais de 20 anos de dança clássica, contemporânea e teatro musical, com especialização em sapateado, passagem pela Broadway Center em Nova Iorque e pela Companhia de Dança Deborah Colker. Em 2018 começa a transição para a música, também como backing vocal no coro de grandes artistas."],
  ["II", "A estreia autoral: NUA", "2020 · primeiros singles e EP", "0145", "Com a própria voz no centro, THAMI transforma vivências íntimas em canções de R&B e soul. O EP autobiográfico NUA apresenta sua assinatura vocal e traz \"Chega de Esperar\", com Tássia Reis, além de \"Segue o Baile\", \"Hey Baby\" e \"Pensando em Você\"."],
  ["III", "São Paulo e LABIRINTO", "2022 · a mudança de cidade", "0058", "A mudança para São Paulo abre um ciclo de amadurecimento na cena independente. O álbum de estreia Labirinto, com 10 faixas, atravessa as desorientações e descobertas da troca de cidade e de carreira, entre R&B, soul, pop, afrobeat e ritmos brasileiros: \"Deixa Queimar\", \"Quando Acordar\", \"Caminhando em Ré\"."],
  ["IV", "RELEVURAS", "2026 · o chão feito de marcas", "0129", "O segundo álbum, gravado ao vivo em estúdio, investiga as marcas que a vida grava na pele até que elas virem chão e moradia. Dez faixas, 35 minutos, participações de Luedji Luna e Rashid. Veio a consagração: +300 mil plays na estreia, a entrada no programa Amplifika do Spotify e \"Ainda é Pouco\" entre as Melhores Músicas de 2026."],
];

const faixas: [string, string?][] = [
  ["Folhas de Outono"], ["Ainda é Pouco", "single, clipe · melhores de 2026 no Spotify"], ["Relevuras", "faixa-título"], ["Vazio Imenso"],
  ["Prisioneira de Mim", "part. Luedji Luna"], ["Cais"], ["Sem Medo do Fim"], ["No Mudo"], ["Fiquei Assim", "part. Rashid · 1º single"], ["Degradê"],
];

const disco = [
  ["Álbum · 2026", "Relevuras", "10 faixas gravadas ao vivo. Com Luedji Luna e Rashid.", ALB],
  ["Álbum de estreia · 2022", "Labirinto", "10 faixas. \"Deixa Queimar\", \"Quando Acordar\", \"Caminhando em Ré\".", SP],
  ["EP · 2020", "NUA", "\"Chega de Esperar\" com Tássia Reis, \"Segue o Baile\", \"Hey Baby\".", SP],
];

const formatos = [
  ["Show completo", "6 integrantes: voz, baixo/synth, bateria acústica, teclas (Rhodes/piano) e metais (sax/flauta e trompete)", "Festivais e teatros", "90 min"],
  ["Trio R&B contemporâneo", "3 integrantes: voz, baixo elétrico/synth e bateria com SPD-SX", "Clubes, palcos intimistas, showcases e feiras", "75 min"],
];

const palcos = [["Teatro Rival Petrobras", "Rio de Janeiro"], ["Blue Note", "São Paulo"], ["Bourbon Street", "São Paulo · lançamento de Relevuras"], ["Circuito SESC", ""]];

const premios = [
  ["2022", "SIM São Paulo · vencedora do Pitch Novos Artistas"],
  ["2022", "WME · painel de novos talentos"],
  ["2025", "Baixada In Cena · Melhor Composição com \"Caminhando em Ré\""],
  ["2026", "Rio2C"],
  ["2026", "Spotify · artista Amplifika"],
  ["2026", "\"Ainda é Pouco\" entre as melhores músicas de 2026 · editores do Spotify"],
  ["", "Management internacional · PINUTS"],
];

const tecnico = [["Rider e mapas de palco", RID], ["Fotos em alta resolução", FOT], ["Mídia kit 2026 em PDF", RID]];

const quotes = [
  ["THAMI se estabelece não mais como uma promessa, mas como uma das vozes mais magnéticas e consistentes da renovação do R&B nacional.", "G1 · Mauro Ferreira", G1],
  ["O segundo álbum reafirma sua excelência musical e narrativa autoral.", "Billboard Brasil", BB],
  ["THAMI propõe uma desaceleração corajosa e entrega visceral.", "Hypebeast Brasil", HB],
];

const clipping = [
  ["G1", G1], ["Billboard Brasil", BB],
  ["Revista ISMO", "https://www.ismo.mov/virei-meu-lar-thami-transforma-feridas-em-estrutura-em-relevuras/"],
  ["Alma Preta", "https://almapreta.com.br/sessao/cultura/thami-ainda-e-pouco-single/"],
  ["Rapresentando", "https://rapresentando.com/thami-relevuras-entrevista/"],
  ["Hypebeast Brasil", HB], ["TV Cultura", "https://www.youtube.com/@OFICIALTHAMI"],
];

const kit = [["Mídia kit 2026", "PDF", RID], ["Fotos oficiais em alta", "HD", FOT], ["Rider e mapas de palco", "PDF", RID], ["Marcas oficiais", "PNG", DRV]];

const contatos = [
  ["Management global e shows · internacional", "PINUTS Management", "management@pinuts.pt", "+351 969 468 898", "351969468898"],
  ["Produção executiva e imprensa · Brasil", "Produção & Imprensa", "contato@thami.app", "+55 (21) 97208-6599", "5521972086599"],
];

export default function MidiaKit() {
  return (
    <div className={`mk ${disp.variable} ${tit.variable} ${texto.variable}`}>
      <nav>
        <div className="w">
          <a className="logo" href="#topo">THAMI</a>
          <div className="links">
            <a href="#historia">História</a><a href="#relevuras">Relevuras</a><a href="#discografia">Discografia</a>
            <a href="#ao-vivo">Ao vivo</a><a href="#imprensa">Imprensa</a><a href="#contato">Contato</a>
          </div>
          <a className="btn" href={ALB} {...ext}>Ouvir</a>
        </div>
      </nav>

      <header className="hero" id="topo">
        <div className="hx">
          <div>
            <img className="rel" src={`${IMG}relevuras-bege.png`} alt="RELEVURAS" />
            <h1 className="nome">THAMI</h1>
          </div>
          <div>
            <p>Voz magnética, potência de palco e a renovação sofisticada da música preta brasileira.</p>
            <div className="ctas">
              <a className="btn" href={ALB} {...ext}>Ouvir Relevuras</a>
              <a className="btn o" href="#contato">Contratar show</a>
              <a className="btn o" href="#press-kit">Mídia kit</a>
            </div>
          </div>
        </div>
        <div className="hf" role="img" aria-label="THAMI envolta em tecido cru, key visual de Relevuras" />
      </header>

      <section className="lk" aria-label="Links oficiais">
        <div className="w">
          {redes.map(([n, u, s]) => <a key={n} href={u} {...ext}>{n}<span>{s}</span></a>)}
        </div>
      </section>

      <section className="num">
        <div className="w">
          <h2>Conquistas<br />de 2026</h2>
          <div className="g">{numeros.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
          <div className="conq">{conquistas.map(([a, b, c]) => <div key={b}><small>{a}</small><strong>{b}</strong><p>{c}</p></div>)}</div>
          <div className="pl"><small>Playlists editoriais</small><div>{playlists.map((t) => <span key={t}>{t}</span>)}</div></div>
          <p className="src">Fonte: Mídia kit oficial 2026.</p>
        </div>
      </section>

      <section className="hist" id="historia">
        <div className="w">
          <div className="intro">
            <h2>Partes de uma mulher inteira</h2>
            <p>Tem gente que tenta apagar as cicatrizes. THAMI transformou as dela em estrutura. Cria de Nilópolis, na Baixada Fluminense, e radicada em São Paulo, ela cruza R&amp;B, Neo Soul e MPB com a precisão de quem traz mais de vinte anos de dança no corpo.</p>
          </div>
          <div>
            {atos.map(([n, t, l, f, p]) => (
              <article className="ato" key={n}>
                <div className="ft"><img src={`${IMG}${f}.jpg`} alt="Retrato de THAMI" loading="lazy" /></div>
                <div><div className="n">{n}</div><h3>{t}</h3><div className="lug">{l}</div><p>{p}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="alb" id="relevuras">
        <div className="g">
          <div className="ft" role="img" aria-label="THAMI no ensaio do key visual de Relevuras" />
          <div className="tx">
            <img src={`${IMG}thami-relevuras-bege.png`} alt="THAMI RELEVURAS" style={{ width: "min(100%,420px)" }} />
            <p className="disp frase">A arte de transformar feridas em sustentação</p>
            <p className="conc">Relevuras nasce da fusão entre relevos, os altos e baixos da existência, e fissuras, as marcas que ficam na pele. Gravado ao vivo em São Paulo com banda completa: metais, piano Rhodes, baixo e baterias acústicas.</p>
            <div className="meta"><span>7 ago 2026</span><span>10 faixas</span><span>35 min</span><span>Selo THAMI</span></div>
            <ol>
              {faixas.map(([t, e], i) => <li key={t}><i>{i + 1}</i><span>{t}{e && <em>{e}</em>}</span></li>)}
            </ol>
            <div className="row">
              <a className="btn" href={ALB} {...ext}>Ouvir o álbum</a>
              <a className="btn o" href={YT_SHOW} {...ext}>Assistir ao show</a>
            </div>
          </div>
        </div>
      </section>

      <section className="disc" id="discografia">
        <div className="w">
          <h2>Discografia</h2>
          <div className="g">
            {disco.map(([a, b, c, u]) => <article key={b}><span className="tipo">{a}</span><h3>{b}</h3><p>{c}</p><a href={u} {...ext}>Ouvir</a></article>)}
          </div>
        </div>
      </section>

      <section className="vivo" id="ao-vivo">
        <div className="banner" role="img" aria-label="THAMI em movimento, foto em preto e branco" />
        <div className="w">
          <h2>Ao vivo</h2>
          <p className="lead">Mais de 20 anos de dança e teatro musical viram um show de alta precisão musical e impacto visual. A voz sustenta a narrativa; o corpo expande o arranjo.</p>
          <div className="g">
            {formatos.map(([t, f, i, d]) => (
              <div className="fmt" key={t}><h3>{t}</h3><dl><dt>Formação</dt><dd>{f}</dd><dt>Indicado para</dt><dd>{i}</dd><dt>Duração</dt><dd>{d}</dd></dl></div>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><a className="btn o" href={YT_SHOW} {...ext}>Assistir ao teaser do show</a></p>
          <div className="cols">
            <div><h4>Palcos</h4><ul>{palcos.map(([a, b]) => <li key={a}><b>{a}</b>{b && ` · ${b}`}</li>)}</ul></div>
            <div><h4>Prêmios e seleções</h4><ul>{premios.map(([a, b]) => <li key={b}>{a && <><b>{a}</b> · </>}{b}</li>)}</ul></div>
            <div><h4>Para a produção</h4><ul className="dl">{tecnico.map(([t, u]) => <li key={t}><a href={u} {...ext}>{t}</a></li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="imp" id="imprensa">
        <div className="w">
          <h2>Imprensa</h2>
          <div className="q">
            {quotes.map(([q, c, u]) => <figure key={c}><blockquote>“{q}”</blockquote><figcaption>{c}</figcaption><a href={u} {...ext}>Ler matéria</a></figure>)}
          </div>
          <div className="clip">{clipping.map(([t, u]) => <a key={t} href={u} {...ext}>{t} ↗</a>)}</div>
        </div>
      </section>

      <section className="dlx" id="deluxe">
        <div className="w">
          <h2>Relevuras <span>Deluxe</span></h2>
          <p className="lead">O próximo capítulo: a edição Deluxe expande o universo de Relevuras, aprofundando a sonoridade orgânica e a força cênica do disco. Lançamento previsto para o 2º semestre de 2027, com turnê pensada para teatros, unidades do SESC e festivais pelo Brasil.</p>
          <div className="g">
            <div><h4>Lançamento</h4>Previsão para o 2º semestre de 2027.</div>
            <div><h4>Circulação 2027</h4>Teatros, SESC e festivais. Pauta aberta para estreias e temporadas.</div>
            <div><h4>Formatos de palco</h4>Banda completa (90 min), trio (75 min) ou voz e piano (60 min).</div>
          </div>
          <a className="btn" href="#contato">Consultar agenda 2027</a>
        </div>
      </section>

      <section className="kit" id="contato">
        <div className="w g">
          <div id="press-kit">
            <h2>Mídia kit</h2>
            <div className="dl">{kit.map(([a, b, u]) => <a key={a} href={u} {...ext}>{a}<span>{b}</span></a>)}</div>
          </div>
          <div>
            <h2>Contato</h2>
            <p style={{ margin: "-12px 0 20px", fontSize: 18 }}>Disponível para temporadas teatrais, festivais, circuitos culturais e colaborações de marca no Brasil e no exterior.</p>
            <div className="ct">
              {contatos.map(([t, n, e, f, w]) => (
                <div key={t}><b>{t}</b>{n}<a href={`mailto:${e}`}>{e}</a><a href={`https://wa.me/${w}`} {...ext}>WhatsApp {f}</a></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="w">
          <div className="sig">
            <img src={`${IMG}cruz-bege.png`} alt="Cruz" />
            <img src={`${IMG}thami-relevuras-bege.png`} alt="THAMI RELEVURAS" />
            <img src={`${IMG}rlvs-bege.png`} alt="RLVS" />
          </div>
          <div className="red">
            {redes.map(([n, u]) => <a key={n} href={u} {...ext}>{n}</a>)}
            <a href="/comunidade">Comunidade</a>
          </div>
          <small>THAMI · Nilópolis, RJ · São Paulo, SP · thami.app</small>
        </div>
      </footer>
    </div>
  );
}
