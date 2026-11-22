'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from '@/Styles/game.module.css';


const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz";

export default function NeonIDGenerator() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suggestedId, setSuggestedId] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number | null>(null);

  // ---------- ID Generator ----------
  function cleanPart(value: string) {
    return value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function randomChunk(len = 3) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let out = "";
    for (let i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function makeSuggestedId(first: string, last: string) {
    const f = cleanPart(first);
    const l = cleanPart(last);
    if (!f || !l) return "";

    const patterns = [
      `${f}_${l}.${randomChunk(2)}`,
      `${f}.${l}_${randomChunk(3)}`,
      `${f}_${l}${randomChunk(2)}`,
      `${f[0] || "x"}.${l}_${randomChunk(4)}`,
      `${f}_${l[0] || "x"}.${randomChunk(3)}`,
      `${f}${l}_${randomChunk(2)}.${randomChunk(2)}`,
    ];
    return patterns[Math.floor(Math.random() * patterns.length)];
  }

  const handleGenerate = () => {
    const id = makeSuggestedId(firstName, lastName);
    setSuggestedId(id || "Please enter both names in English");
  };

  // ---------- Canvas Animation ----------
  const resizeCanvas = (canvas: HTMLCanvasElement) => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles(canvas);
  };

  const createParticles = (canvas: HTMLCanvasElement) => {
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      char: CHARSET[Math.floor(Math.random() * CHARSET.length)],
      size: 12 + Math.random() * 16,
      speedY: 0.3 + Math.random() * 1.1,
      speedX: -0.25 + Math.random() * 0.5,
      alpha: 0.15 + Math.random() * 0.45,
    }));
  };

  const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particlesRef.current) {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = Math.random() > 0.82 ? "#ff6b8a" : "#ffffff";
      ctx.font = `${p.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.fillText(p.char, p.x, p.y);

      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y > canvas.height + 30) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
        p.char = CHARSET[Math.floor(Math.random() * CHARSET.length)];
      }
      if (p.x < -30) p.x = canvas.width + 10;
      if (p.x > canvas.width + 30) p.x = -10;
    }

    ctx.globalAlpha = 1;
    animationRef.current = requestAnimationFrame(() => draw(canvas, ctx));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    resizeCanvas(canvas);
    draw(canvas, ctx);

    const handleResize = () => resizeCanvas(canvas);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{ position: 'fixed', top: 0, left: 0, zIndex: -1 }}
      />

      <main className={styles.card}>
        <h1>ID Generator</h1>
        <p>Enter your name and get a cool suggested ID</p>
        <div className={styles.field}>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            type="text"
            placeholder="e.g. Aria"
            autoComplete="off"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            type="text"
            placeholder="e.g. Noori"
            autoComplete="off"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <button onClick={handleGenerate} type="button">
          Generate ID
        </button>

        <div className={styles.field}>
          <label htmlFor="suggestedId">Suggested ID</label>
          <input
            id="suggestedId"
            type="text"
            placeholder="Your ID appears here"
            readOnly
            value={suggestedId}
          />
        </div>
      </main>
    </>
  );
}