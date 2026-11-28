"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Instagram, Menu, X, Music2 } from "lucide-react";
import { useState } from "react";
import BackgroundMusic from "./BackgroundMusic";


const RealDombra = dynamic(() => import("./RealDombra"), {
  ssr: false,
  loading: () => <div className="dombra-loading">LOADING 3D DOMBYRA…</div>,
});

const insta = "https://www.instagram.com/amexdzz/";
const dombraPhoto = "https://upload.wikimedia.org/wikipedia/commons/8/84/Dombra._Museum_of_musical_instruments%2C_Almaty.jpg";
const violinPhoto = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Violin_001.jpg/1280px-Violin_001.jpg";

export default function AminaExperience() {
  const [menu, setMenu] = useState(false);

  return (
    <main>
      <BackgroundMusic />
      <header className="header">
        <a href="#home" className="logo"><span className="logo-mark">✦</span> AMINA</a>
        <nav className={menu ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={() => setMenu(false)}>About</a>
          <a href="#instruments" onClick={() => setMenu(false)}>Instruments</a>
          <a href="#gallery" onClick={() => setMenu(false)}>Gallery</a>
          <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
        </nav>
        <a className="listen" href="#instruments"><Music2 size={15} /> <span>Discover</span> <ArrowUpRight size={14} /></a>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="ornament ornament-left">✦</div>
        <div className="ornament ornament-right">✦</div>
        <div className="hero-grain" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> TRADITION · MUSIC · INSPIRATION</div>
          <h1>AMINA<span>✧</span></h1>
          <p className="hero-tagline">Where tradition meets emotion</p>
          <p className="hero-intro">Домбыраның үні, скрипканың әуені — менің музыкалық әлемім.</p>
          <a className="discover" href="#about">Discover my world <span>↓</span></a>
        </div>
        <div className="hero-instrument">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <RealDombra />
        </div>
        <div className="hero-footer">
          <span>KAZAKH MUSIC IN MY HEART ♡</span>
          <a href="#about">SCROLL TO DISCOVER ↓</a>
          <a href={insta} target="_blank" rel="noreferrer">FOLLOW ME <Instagram size={14} /></a>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-photo photo-shell">
          <Image src="/photos/amina-1.png" alt="Амина в концертном образе" fill sizes="(max-width: 760px) 75vw, 300px" style={{ objectFit: "contain" }} priority />
        </div>
        <div className="about-copy">
          <div className="section-label">01 / ABOUT ME</div>
          <h2>About Me</h2>
          <p>Привет! Я Амина — человек, для которого музыка стала особенным способом чувствовать и рассказывать истории.</p>
          <p>Я играю на домбре, открываю для себя скрипку и являюсь частью оркестра. Мне близки казахская музыкальная культура, сцена и моменты, когда разные инструменты звучат как одно целое.</p>
          <a className="under-link" href={insta} target="_blank" rel="noreferrer">More about me <ArrowUpRight size={16} /></a>
        </div>

        <div className="instrument-side" id="instruments">
          <div className="section-label">02 / MY INSTRUMENTS</div>
          <h3>My Instruments</h3>
          <div className="instrument-cards">
            <article className="instrument-card">
              <div className="instrument-photo">
                <img src={dombraPhoto} alt="Настоящая казахская домбра" loading="lazy" />
              </div>
              <span>Домбра</span>
              <small>MY ROOTS</small>
              <a className="photo-credit" href="https://commons.wikimedia.org/wiki/File:Dombra._Museum_of_musical_instruments,_Almaty.jpg" target="_blank" rel="noreferrer">Фото: Fotografka123 · CC0</a>
            </article>
            <article className="instrument-card">
              <div className="instrument-photo">
                <img src={violinPhoto} alt="Настоящая скрипка" loading="lazy" />
              </div>
              <span>Скрипка</span>
              <small>A NEW CHAPTER</small>
              <a className="photo-credit" href="https://commons.wikimedia.org/wiki/File:Violin_001.jpg" target="_blank" rel="noreferrer">Фото: mark.drummer · CC BY 2.0</a>
            </article>
          </div>
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="gallery-intro">
          <div className="section-label">03 / GALLERY</div>
          <h2>Little pieces<br />of my world.</h2>
          <p>Моменты из жизни, путешествий<br />и музыкального пути.</p>
          <a className="under-link" href={insta} target="_blank" rel="noreferrer">View Instagram <ArrowUpRight size={16} /></a>
        </div>
        <div className="gallery-grid">
          <figure className="gallery-item"><div className="gallery-image"><Image src="/photos/amina-4.png" alt="Амина — фотография 4" fill sizes="(max-width: 760px) 90vw, 24vw" style={{ objectFit: "contain" }} /></div><figcaption>01 / PORTRAIT</figcaption></figure>
          <figure className="gallery-item"><div className="gallery-image"><Image src="/photos/amina-2.jpeg" alt="Амина в путешествии" fill sizes="(max-width: 760px) 90vw, 24vw" style={{ objectFit: "contain" }} /></div><figcaption>02 / JOURNEY</figcaption></figure>
          <figure className="gallery-item"><div className="gallery-image"><Image src="/photos/amina-3.jpeg" alt="Амина — момент из жизни" fill sizes="(max-width: 760px) 90vw, 24vw" style={{ objectFit: "contain" }} /></div><figcaption>03 / A MOMENT</figcaption></figure>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-ornament">✦</div>
        <div className="section-label">04 / KEEP IN TOUCH</div>
        <h2>Every melody<br />has a <i>story.</i></h2>
        <p>И моя история продолжается.</p>
        <a className="contact-button" href={insta} target="_blank" rel="noreferrer"><Instagram size={17} /> Find me on Instagram <ArrowUpRight size={16} /></a>
      </section>

      <footer>
        <a className="logo" href="#home">✦ AMINA</a>
        <span>TRADITION · MUSIC · INSPIRATION</span>
        <a href="#home">BACK TO TOP </a>
      </footer>
    </main>
  );
}
