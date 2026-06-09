"use client";

import { useEffect, useState } from "react";

interface Plan {
  id: string;
  name: string;
  price_rub: number;
  duration_days: number;
  traffic_limit_gb: number | null;
  description?: string;
}

const TELEGRAM_BOT = process.env.NEXT_PUBLIC_TELEGRAM_BOT || "ShieldVPNBot";

export default function Home() {
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    fetch("/api/public/plans")
      .then((r) => r.json())
      .then(setPlans)
      .catch(() =>
        setPlans([
          { id: "1", name: "Старт", price_rub: 199, duration_days: 30, traffic_limit_gb: 100 },
          { id: "2", name: "Pro", price_rub: 349, duration_days: 30, traffic_limit_gb: null },
          { id: "3", name: "Год", price_rub: 2990, duration_days: 365, traffic_limit_gb: null },
        ])
      );
  }, []);

  return (
    <>
      <header className="hero">
        <nav className="nav">
          <div className="logo">ShieldVPN</div>
          <div className="nav-links">
            <a href="#features">Возможности</a>
            <a href="#pricing">Тарифы</a>
            <a href={`https://t.me/${TELEGRAM_BOT}`} target="_blank" rel="noreferrer">
              Telegram
            </a>
          </div>
        </nav>
        <div className="hero-content">
          <h1>VPN, который работает в России</h1>
          <p>
            VLESS + Reality маскирует трафик под обычный HTTPS. Автопереключение нод при
            блокировках IP. Поддержка белых списков через SNI-маскировку.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href={`https://t.me/${TELEGRAM_BOT}`} target="_blank" rel="noreferrer">
              Подключиться в Telegram
            </a>
            <a className="btn btn-secondary" href="#pricing">
              Смотреть тарифы
            </a>
          </div>
        </div>
      </header>

      <section id="features">
        <h2>Почему ShieldVPN</h2>
        <div className="features">
          <div className="feature">
            <h3>Anti-DPI</h3>
            <p>
              Протокол Reality имитирует посещение Microsoft, Apple, Yandex — трафик не
              отличить от обычного HTTPS для систем фильтрации.
            </p>
          </div>
          <div className="feature">
            <h3>Failover нод</h3>
            <p>
              Несколько серверов в разных странах. При блокировке IP клиент автоматически
              получает конфиг резервной ноды с лучшим health score.
            </p>
          </div>
          <div className="feature">
            <h3>iOS и Android</h3>
            <p>
              Нативное приложение с одним нажатием. Импорт конфига из Telegram или QR-кода.
              Поддержка Hysteria2 как запасной протокол.
            </p>
          </div>
          <div className="feature">
            <h3>Без логов</h3>
            <p>
              Учитывается только объём трафика для тарифа. Мы не храним историю посещённых
              сайтов и не передаём данные третьим лицам.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing">
        <h2>Тарифы</h2>
        <div className="pricing">
          {plans.map((plan, i) => (
            <div key={plan.id} className={`plan-card${i === 1 ? " popular" : ""}`}>
              <h3>{plan.name}</h3>
              <div className="price">
                {plan.price_rub} ₽<span> / {plan.duration_days} дн.</span>
              </div>
              <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
                {plan.traffic_limit_gb ? `${plan.traffic_limit_gb} GB трафика` : "Безлимитный трафик"}
              </p>
              <a className="btn btn-primary" href={`https://t.me/${TELEGRAM_BOT}`} target="_blank" rel="noreferrer">
                Выбрать
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer>© {new Date().getFullYear()} ShieldVPN. Для личного использования.</footer>
    </>
  );
}
