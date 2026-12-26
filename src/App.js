import React from 'react';
import './App.css';
import MemeGenerator from './components/MemeGenerator';
import { Helmet } from 'react-helmet';

function App() {
  return (
    <div className="App">
      <Helmet>
        <title>Best Meme Generator</title>
        <meta name="description" content="Crie memes personalizados em segundos." />
      </Helmet>

      <nav className="top-nav" aria-label="Navegação principal">
        <a className="brand" href="#top" aria-label="Best Meme Generator — início">
          <span className="brand-mark">BMG</span>
          <span>BEST MEME GENERATOR</span>
        </a>
        <div className="nav-links">
          <a href="#maker">Criador</a>
          <a href="#how-it-works">Como funciona</a>
        </div>
      </nav>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true">LOL</div>
          <div className="hero-orbit hero-orbit-two" aria-hidden="true">+1</div>
          <div className="hero-copy">
            <div className="eyebrow"><span></span> MEMES QUE GANHAM O GRUPO</div>
            <h1 id="hero-title">A SUA IDEIA<br /><em>VIRA MEME</em></h1>
            <p>Escolha uma imagem, escreva o que estiver pensando e transforme em conteúdo compartilhável em segundos.</p>
            <a className="hero-cta" href="#maker">
              Começar agora <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="hero-maker" id="maker">
            <MemeGenerator />
          </div>
        </section>

        <section className="ticker" aria-label="Recursos">
          <div className="ticker-track">
            <span>CARREGUE UMA FOTO</span><b>•</b>
            <span>ADICIONE TEXTO</span><b>•</b>
            <span>ESCOLHA O TAMANHO</span><b>•</b>
            <span>BAIXE E COMPARTILHE</span><b>•</b>
            <span aria-hidden="true">CARREGUE UMA FOTO</span><b aria-hidden="true">•</b>
            <span aria-hidden="true">ADICIONE TEXTO</span><b aria-hidden="true">•</b>
          </div>
        </section>

        <section className="how-it-works" id="how-it-works">
          <div className="section-heading">
            <span>TRÊS PASSOS. ZERO DIFICULDADES.</span>
            <h2>Do pensamento ao meme.</h2>
          </div>
          <div className="steps">
            <article>
              <span className="step-number">01</span>
              <h3>Escolha a imagem</h3>
              <p>Use uma foto local ou cole o endereço de uma imagem.</p>
            </article>
            <article>
              <span className="step-number">02</span>
              <h3>Escreva a piada</h3>
              <p>Coloque suas frases no topo e na parte inferior.</p>
            </article>
            <article>
              <span className="step-number">03</span>
              <h3>Baixe o resultado</h3>
              <p>Ajuste o tamanho do texto e salve sua criação.</p>
            </article>
          </div>
        </section>
      </main>

      <hr />
      <p>Best Meme Generator is an open-source project created to be a fast and easy way to create your own custom memes.</p>
    </div>
  );
}

export default App;
