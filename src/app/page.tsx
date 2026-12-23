"use client";

import { ArrowRight, Bell, Bookmark, Camera, Heart, MessageCircle, MessageSquare, Moon, ShieldCheck, Users, Globe2 } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: <Users size={19} />, title: "Your people, your space", text: "Follow friends, discover creators and build meaningful connections in one place." },
  { icon: <Camera size={19} />, title: "Share your moments", text: "A home for photo updates, stories and short-form video experiences." },
  { icon: <MessageSquare size={19} />, title: "Conversations that flow", text: "A focused space for direct messages and group conversations." },
  { icon: <Bell size={19} />, title: "Stay in the loop", text: "Keep up with replies, reactions and the people you care about." },
  { icon: <Globe2 size={19} />, title: "Communities", text: "Find people around shared interests, ideas and projects." },
  { icon: <ShieldCheck size={19} />, title: "Privacy matters", text: "Privacy-first foundations and clear account controls are part of the plan." },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <main className={dark ? "app-shell dark-mode" : "app-shell"}>
      <style jsx global>{`
        .dark-mode{--bg:#11121a;--surface:#1a1b26;--surface-2:#242535;--text:#f3f2fa;--muted:#a3a5b5;--line:#303142;--soft:#302b4c;--shadow:0 14px 40px rgba(0,0,0,.2)}
        .dark-mode .topbar{background:rgba(26,27,38,.9);border-color:var(--line)}
        .dark-mode .preview{border-color:var(--line)}
        .dark-mode .story-inner{border-color:#1a1b26}
        .dark-mode .post-art{background:linear-gradient(130deg,#393253,#493342 55%,#293b50)}
        .dark-mode .art-card{background:#242535cc;color:#fff}
        .dark-mode .cta-panel{box-shadow:0 15px 45px #0004}
      `}</style>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Socialverse home"><span className="brand-mark">S</span> SOCIALVERSE</a>
        <nav className="nav-links" aria-label="Main navigation"><a href="#features">Explore</a><a href="#features">Features</a><a href="#about">About</a></nav>
        <div className="top-actions">
          <button className="btn btn-ghost" onClick={() => setDark(!dark)} aria-label="Toggle theme"><Moon size={16} /></button>
          <a className="btn btn-ghost" href="#get-started">Log in</a>
          <a className="btn btn-primary" href="#get-started">Join free <ArrowRight size={14} style={{display:"inline",verticalAlign:"middle",marginLeft:4}} /></a>
        </div>
      </header>
      <section className="hero" id="home">
        <div>
          <div className="eyebrow"><span className="pulse" /> A NEW WAY TO CONNECT</div>
          <h1>Your world.<br /><span className="gradient-text">One social space.</span></h1>
          <p className="hero-copy">Meet your people, share what matters and keep every conversation close. SOCIALVERSE is being built as one welcoming home for your digital social life.</p>
          <div className="hero-buttons"><a className="btn btn-primary" href="#get-started">Explore SOCIALVERSE <ArrowRight size={15} style={{display:"inline",verticalAlign:"middle",marginLeft:6}} /></a><a className="btn btn-ghost" href="#features">Discover features</a></div>
          <p className="hero-note">A fresh start for sharing, connecting and discovering.</p>
        </div>
        <div className="preview-wrap" aria-label="Illustrative social feed preview">
          <div className="preview-glow" />
          <div className="preview">
            <div className="preview-head"><span className="preview-brand">Your daily circle</span><span className="preview-pill">PREVIEW</span></div>
            <div className="story-row">{["You","Maya","Arun","Riya","Dev"].map((name,i)=><div className="story" key={name}><div className="story-ring"><div className="story-inner">{["＋","🌿","🎧","📷","☀️"][i]}</div></div>{name}</div>)}</div>
            <article className="post">
              <div className="post-head"><div className="avatar">🌼</div><div><div className="post-name">Maya S.</div><div className="post-handle">@mayacreates · 2h</div></div><span className="post-more">•••</span></div>
              <div className="post-art"><div className="art-card"><strong>Make room<br/>for wonder.</strong><span>little moments, big memories</span></div></div>
              <div className="post-actions">
                <button className="btn btn-ghost" onClick={()=>setLiked(!liked)} aria-label="Like preview post"><Heart size={16} fill={liked ? "#e45c87" : "none"} color={liked ? "#e45c87" : "currentColor"}/><span>{liked ? " 129" : " 128"}</span></button>
                <span><MessageCircle size={16} style={{display:"inline",verticalAlign:"middle"}}/>  18</span><span style={{marginLeft:"auto"}}><Bookmark size={16}/></span>
              </div>
              <p className="post-caption"><strong>mayacreates</strong> Finding beauty in the little things ✨</p>
            </article>
          </div>
        </div>
      </section>
      <section className="features" id="features"><div className="section-inner"><div className="section-heading"><h2>Everything starts with connection.</h2><p>A thoughtfully designed foundation for the ways people share, talk and find their community.</p></div><div className="feature-grid">{features.map((feature)=><article className="feature-card" key={feature.title}><div className="feature-icon">{feature.icon}</div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></div></section>
      <section className="cta" id="get-started"><div className="cta-panel"><div><h2>Be part of what comes next.</h2><p>The SOCIALVERSE foundation is taking shape. Account creation will be enabled after secure sign-in is connected.</p></div><a className="btn btn-white" href="https://github.com/karthikeyang2373/SOCIALVERSE" target="_blank" rel="noreferrer">View project <ArrowRight size={14} style={{display:"inline",verticalAlign:"middle",marginLeft:5}} /></a></div></section>
      <footer className="footer" id="about"><span><strong>SOCIALVERSE</strong> · Your world, together.</span><span>Built with care · Website foundation preview</span></footer>
    </main>
  );
}
