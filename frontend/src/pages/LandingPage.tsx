import { Link, useNavigate } from 'react-router-dom';
import { CALM_CARDS, CALM_INTRO } from './calmContent';

const STEPS: { title: string; text: string }[] = [
  {
    title: 'Ответьте на несколько вопросов',
    text: 'Узнаете, можно ли обойтись без юриста.',
  },
  {
    title: 'Получите план',
    text: 'Увидите весь путь и то, где вы сейчас.',
  },
  {
    title: 'Пройдёте процедуру по шагам',
    text: 'Документы для суда составим из ваших ответов.',
  },
];

const BANK_SCRIPT = CALM_CARDS.find((card) => card.script)?.script ?? '';

const TRUST: string[] = [
  'Проверка анонимная: без имени и телефона.',
  'Ваше дело хранится только на вашем устройстве. Документы в суд вы подаёте сами.',
  'Решение о списании долгов принимает только суд. Мы не обещаем результат.',
  'Тексты, которые ещё проверяет юрист, помечены прямо в приложении.',
];

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <main className="landing">
      <div className="landing-sky" aria-hidden="true" />
      <Link to="/auth?mode=login" className="landing-login">Войти</Link>
      <h1 className="landing-brand">Рестарт</h1>
      <p className="landing-lead">Начните путь к списанию долгов&nbsp;🚀</p>
      <p className="landing-sub">
        Долги растут, звонят банки? Мы проведём вас через банкротство шаг за шагом — простым
        языком.
      </p>
      <button type="button" className="landing-cta" onClick={() => navigate('/check')}>
        Пройти проверку
      </button>
      <p className="landing-note">2 минуты · анонимно · без регистрации</p>

      <section className="landing-block">
        <h2 className="landing-block-title">Как это работает</h2>
        <ol className="landing-steps">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="landing-step-number">{index + 1}</span>
              <span className="landing-step-body">
                <span className="landing-step-title">{step.title}</span>
                <span className="landing-step-text">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-block">
        <h2 className="landing-block-title">Звонят банки и коллекторы?</h2>
        <p className="landing-block-text">{CALM_INTRO}</p>
        <p className="landing-script-lead">Например, что ответить банку:</p>
        <blockquote className="landing-script">{BANK_SCRIPT}</blockquote>
        <Link to="/calm" className="landing-block-link">Больше готовых ответов →</Link>
      </section>

      <section className="landing-block landing-block-starry">
        <h2 className="landing-block-title">Честно о главном</h2>
        <ul className="landing-trust">
          {TRUST.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </section>

    </main>
  );
}
