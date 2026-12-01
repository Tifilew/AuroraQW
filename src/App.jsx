
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CheckCheck,
  LogOut,
  Menu,
  MessageCircle,
  MessageCirclePlus,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from 'lucide-react';

const PORTFOLIO_URL = 'https://tifilew.github.io/Portfolio/';
const USERS_KEY = 'auroramsg_demo_users_v1';
const SESSION_KEY = 'auroramsg_demo_session_v1';

const demoChats = [
  {
    id: 1,
    name: 'Команда Aurora',
    initials: 'A',
    color: 'violet',
    message: 'Новый интерфейс уже выглядит ✨',
    time: '12:42',
    messages: [
      { id: 1, text: 'Привет! Как тебе новый дизайн?', own: false, time: '12:38' },
      { id: 2, text: 'Очень нравится! Особенно цвета 🌌', own: true, time: '12:40' },
      { id: 3, text: 'Новый интерфейс уже выглядит ✨', own: false, time: '12:42' }
    ]
  },
  {
    id: 2,
    name: 'Дизайн-заметки',
    initials: 'D',
    color: 'blue',
    message: 'Добавил пару идей в макет',
    time: '11:18',
    messages: [
      { id: 1, text: 'Привет! Посмотрел новый макет?', own: false, time: '11:12' },
      { id: 2, text: 'Да, выглядит очень аккуратно.', own: true, time: '11:15' },
      { id: 3, text: 'Добавил пару идей в макет', own: false, time: '11:18' }
    ]
  },
  {
    id: 3,
    name: 'Марк',
    initials: 'M',
    color: 'orange',
    message: 'Отлично, до связи!',
    time: 'Вчера',
    messages: [
      { id: 1, text: 'Ты уже видел обновление?', own: false, time: '18:20' },
      { id: 2, text: 'Да, всё работает отлично!', own: true, time: '18:24' },
      { id: 3, text: 'Отлично, до связи!', own: false, time: '18:25' }
    ]
  },
  {
    id: 4,
    name: 'Избранное',
    initials: '★',
    color: 'green',
    message: 'Твои сохранённые заметки',
    time: 'Пн',
    messages: [
      { id: 1, text: 'Идеи для нового проекта', own: true, time: '09:10' },
      { id: 2, text: 'Не забыть обновить портфолио', own: true, time: '09:12' },
      { id: 3, text: 'Твои сохранённые заметки', own: false, time: '09:15' }
    ]
  }
];

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-mark"><span /></span>
      <span>
        Aurora<span className="brand-light">MSG</span>
      </span>
    </div>
  );
}

function IconButton({ label, children, onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`icon-button ${className}`}
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function AuroraBackdrop({ subtle = false }) {
  return (
    <div
      className={`aurora-backdrop ${subtle ? 'aurora-subtle' : ''}`}
      aria-hidden="true"
    >
      <div className="aurora-orb orb-one" />
      <div className="aurora-orb orb-two" />
      <div className="aurora-orb orb-three" />
      <div className="aurora-grid" />
    </div>
  );
}

function DemoConversation({ chat, className = '' }) {
  return (
    <div className={`demo-conversation ${className}`}>
      {chat.messages.map(message => (
        <div
          key={message.id}
          className={`message-bubble ${message.own ? 'bubble-out' : 'bubble-in'}`}
        >
          {message.text}
          <small>
            {message.time}
            {message.own && <CheckCheck size={13} />}
          </small>
        </div>
      ))}
    </div>
  );
}

function Landing({ onAuth, onOpenApp, onOpenExamples }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-page">
      <AuroraBackdrop />

      <header className="site-header shell">
        <a className="brand-link" href="#top">
          <Brand />
        </a>

        <nav className={`site-nav ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>О проекте</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Возможности</a>
          <a href="#demo" onClick={() => setMenuOpen(false)}>Демо</a>

          <button
            type="button"
            className="nav-link"
            onClick={() => {
              setMenuOpen(false);
              onOpenExamples();
            }}
          >
            Примеры чатов
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="button button-ghost header-login"
            onClick={() => onAuth('login')}
          >
            Войти
          </button>

          <button
            className="button button-primary header-signup"
            onClick={() => onAuth('register')}
          >
            Создать аккаунт <ArrowUpRight size={16} />
          </button>
        </div>

        <IconButton
          label="Меню"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(value => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </IconButton>
      </header>

      <main id="top">
        <section className="hero-section shell">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-pulse" />
              НЕ ПРОСТО СООБЩЕНИЯ. НОВОЕ ОЩУЩЕНИЕ.
            </div>

            <h1>
              Твои разговоры.
              <br />
              <span className="gradient-text">В новом свете.</span>
            </h1>

            <p className="hero-description">
              AuroraMSG — концепт мессенджера с чистым интерфейсом,
              спокойной атмосферой и вниманием к деталям.
              Загляни внутрь демоверсии.
            </p>

            <div className="hero-actions">
              <button
                className="button button-primary button-large"
                onClick={onOpenApp}
              >
                Открыть демо <ArrowUpRight size={18} />
              </button>

              <button
                className="button button-outline button-large"
                onClick={() => onAuth('register')}
              >
                Создать аккаунт <ArrowRight size={17} />
              </button>
            </div>

            <div className="hero-note">
              <span className="note-icon"><ShieldCheck size={15} /></span>
              Концепт для портфолио · Без реальных сообщений
            </div>
          </div>

          <div className="hero-visual" id="demo">
            <div className="visual-glow" />

            <div className="floating-chip chip-top">
              <span className="chip-dot" />
              Aurora is glowing
            </div>

            <div className="preview-window">
              <div className="preview-topbar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>auroramsg.app</span>
                <MoreHorizontal size={17} />
              </div>

              <div className="preview-content">
                <aside className="preview-sidebar">
                  <Brand compact />
                  <div className="preview-side-icons">
                    <span className="active"><MessageCircle size={16} /></span>
                    <span><Users size={16} /></span>
                    <span><Settings size={16} /></span>
                  </div>
                  <div className="preview-avatar">A</div>
                </aside>

                <div className="preview-main">
                  <div className="preview-heading">
                    <div>
                      <small>ТВОИ ДИАЛОГИ</small>
                      <h3>Сообщения</h3>
                    </div>
                    <span className="preview-add"><Plus size={15} /></span>
                  </div>

                  {demoChats.slice(0, 3).map((chat, index) => (
                    <div
                      className={`preview-chat ${index === 0 ? 'selected' : ''}`}
                      key={chat.id}
                    >
                      <div className={`avatar avatar-${chat.color}`}>
                        {chat.initials}
                      </div>
                      <div className="preview-chat-copy">
                        <b>{chat.name}</b>
                        <span>{chat.message}</span>
                      </div>
                      <time>{chat.time}</time>
                    </div>
                  ))}

                  <div className="preview-conversation">
                    <div className="conversation-title">
                      <div className="avatar avatar-violet">A</div>
                      <div>
                        <b>Команда Aurora</b>
                        <span><i /> В сети</span>
                      </div>
                    </div>

                    <div className="message-bubble bubble-in">
                      Посмотри, как светится новый интерфейс 🌌
                    </div>
                    <div className="message-bubble bubble-out">
                      Выглядит невероятно!
                    </div>

                    <div className="preview-input">
                      Написать сообщение… <Send size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-chip chip-bottom">
              <Sparkles size={14} /> Пространство для идей
            </div>
          </div>
        </section>

        <section className="landing-chat-showcase shell">
          <div className="section-kicker">01 / ПРИМЕР ПЕРЕПИСКИ</div>

          <div className="showcase-heading">
            <div>
              <h2>
                Загляни внутрь
                <br />
                <span className="muted-heading">диалога.</span>
              </h2>
              <p>
                Посмотри, как могут выглядеть переписки
                в AuroraMSG. Все сообщения вымышленные.
              </p>
            </div>

            <button
              className="button button-outline"
              onClick={onOpenExamples}
            >
              Все примеры чатов <ArrowRight size={16} />
            </button>
          </div>

          <div className="landing-chat-card">
            <div className="landing-chat-top">
              <div className="avatar avatar-violet">A</div>
              <div>
                <b>Команда Aurora</b>
                <span>Демонстрационная переписка</span>
              </div>
              <span className="demo-label">DEMO</span>
            </div>

            <div className="landing-chat-messages">
              <div className="message-bubble bubble-in">
                Привет! Как тебе обновлённый интерфейс?
                <small>12:38</small>
              </div>
              <div className="message-bubble bubble-out">
                Очень нравится! Стало намного удобнее ✨
                <small>12:40 <CheckCheck size={13} /></small>
              </div>
              <div className="message-bubble bubble-in">
                Скоро добавим ещё несколько интересных деталей 🌌
                <small>12:42</small>
              </div>
              <div className="message-bubble bubble-out">
                Буду ждать!
                <small>12:43 <CheckCheck size={13} /></small>
              </div>
            </div>

            <div className="landing-chat-bottom">
              <ShieldCheck size={15} />
              Все сообщения вымышленные и используются для демонстрации интерфейса.
            </div>
          </div>
        </section>

        <section className="trust-strip shell">
          <div className="trust-line" />
          <span>ОДИН ПРОЕКТ. МНОГО ВНИМАНИЯ К ДЕТАЛЯМ.</span>
          <div className="trust-line" />
        </section>

        <section className="about-section shell" id="about">
          <div className="section-kicker">02 / О ПРОЕКТЕ</div>

          <div className="about-grid">
            <h2>
              Знакомься.
              <br />
              <span className="muted-heading">Это AuroraMSG.</span>
            </h2>

            <div className="about-copy">
              <p>
                AuroraMSG — экспериментальный интерфейс мессенджера,
                созданный как часть моего портфолио. Это демонстрация
                идеи, дизайна и пользовательского опыта.
              </p>

              <p>
                Сейчас проект работает без серверной части:
                нельзя отправлять сообщения настоящим людям
                или подключаться к реальным аккаунтам.
              </p>

              <a
                className="text-link"
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noreferrer"
              >
                Портфолио автора <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="features-section shell" id="features">
          <div className="section-kicker">03 / ЧТО ВНУТРИ</div>

          <div className="features-heading">
            <h2>
              Всё на своём месте.
              <br />
              <span className="muted-heading">Ничего лишнего.</span>
            </h2>
            <p>
              Продуманный концепт интерфейса — от первого экрана
              до списка диалогов.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card feature-wide">
              <div className="feature-icon violet-icon">
                <MessageCircle size={20} />
              </div>
              <div>
                <h3>Пространство диалогов</h3>
                <p>Удобная структура чатов и быстрый доступ к разделам.</p>
              </div>
              <div className="feature-art art-chat">
                <div className="art-line" />
                <div className="art-line short" />
                <div className="art-bubble" />
              </div>
            </article>

            <article className="feature-card">
              <div className="feature-icon blue-icon">
                <Search size={20} />
              </div>
              <h3>Быстрый поиск</h3>
              <p>Поиск по списку демонстрационных диалогов.</p>
              <div className="mini-search">
                <Search size={13} /> Найти диалог
              </div>
            </article>

            <article className="feature-card">
              <div className="feature-icon pink-icon">
                <Sparkles size={20} />
              </div>
              <h3>Aurora-атмосфера</h3>
              <p>Мягкие переливы и спокойная тёмная тема.</p>
              <div className="mini-aurora" />
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer shell">
        <Brand />
        <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
          Портфолио автора <ArrowUpRight size={15} />
        </a>
        <span>© AuroraMSG · Демо-проект</span>
      </footer>
    </div>
  );
}

function ExamplesPage({ onBack }) {
  const [activeChatId, setActiveChatId] = useState(1);
  const [search, setSearch] = useState('');

  const filteredChats = useMemo(() => {
    return demoChats.filter(chat =>
      chat.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const activeChat =
    demoChats.find(chat => chat.id === activeChatId) || demoChats[0];

  return (
    <div className="examples-page">
      <AuroraBackdrop subtle />

      <header className="examples-header shell">
        <button className="brand-link" onClick={onBack}>
          <Brand />
        </button>

        <button className="button button-outline" onClick={onBack}>
          <ArrowRight className="back-arrow" size={16} />
          На главную
        </button>
      </header>

      <main className="examples-content shell">
        <div className="section-kicker">DEMO / ПРИМЕРЫ ПЕРЕПИСОК</div>

        <div className="examples-intro">
          <h1>
            Истории в
            <br />
            <span className="gradient-text">диалогах.</span>
          </h1>
          <p>
            Посмотри, как могут выглядеть разговоры
            в AuroraMSG. Выбирай диалог и изучай интерфейс.
          </p>
        </div>

        <div className="examples-workspace">
          <aside className="examples-list">
            <div className="examples-list-heading">
              <div>
                <span>ТВОИ ДИАЛОГИ</span>
                <h2>Примеры чатов</h2>
              </div>
              <MessageCircle size={20} />
            </div>

            <div className="chat-search">
              <Search size={16} />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Найти диалог"
              />
            </div>

            <div className="examples-chat-list">
              {filteredChats.map(chat => (
                <button
                  type="button"
                  key={chat.id}
                  className={`chat-item ${activeChatId === chat.id ? 'selected' : ''}`}
                  onClick={() => setActiveChatId(chat.id)}
                >
                  <div className={`avatar avatar-${chat.color}`}>
                    {chat.initials}
                  </div>
                  <div>
                    <b>{chat.name}</b>
                    <span>{chat.message}</span>
                  </div>
                  <time>{chat.time}</time>
                </button>
              ))}

              {filteredChats.length === 0 && (
                <p className="empty-search">Диалоги не найдены.</p>
              )}
            </div>
          </aside>

          <section className="examples-conversation">
            <header className="conversation-header">
              <div className={`avatar avatar-${activeChat.color}`}>
                {activeChat.initials}
              </div>
              <div>
                <b>{activeChat.name}</b>
                <span>Демонстрационный диалог</span>
              </div>
              <span className="demo-label">DEMO</span>
            </header>

            <div className="examples-messages">
              <div className="demo-notice">
                <ShieldCheck size={19} />
                <p>
                  Это вымышленная переписка.
                  Реальные сообщения здесь не используются.
                </p>
              </div>

              <DemoConversation chat={activeChat} />
            </div>

            <div className="message-compose">
              <input
                disabled
                placeholder="Это демонстрация — отправка отключена"
              />
              <button disabled aria-label="Отправить">
                <Send size={18} />
              </button>
            </div>
          </section>
        </div>

        <p className="examples-footnote">
          AuroraMSG — концепт для портфолио. Все представленные
          пользователи и сообщения вымышленные.
        </p>
      </main>
    </div>
  );
}

function AuthModal({ mode, onClose, onSuccess }) {
  const [isRegister, setIsRegister] = useState(mode === 'register');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();

    const users = getUsers();
    const cleanUsername = username.trim().toLowerCase();

    if (!cleanUsername || !password) {
      setError('Заполни имя пользователя и пароль.');
      return;
    }

    if (isRegister) {
      if (!name.trim()) {
        setError('Введи своё имя.');
        return;
      }

      if (users.some(user => user.username === cleanUsername)) {
        setError('Это имя пользователя уже занято.');
        return;
      }

      const newUser = {
        name: name.trim(),
        username: cleanUsername
      };

      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
      localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      onSuccess(newUser);
      return;
    }

    const existingUser = users.find(
      user => user.username === cleanUsername
    );

    if (!existingUser) {
      setError('Пользователь не найден. Сначала зарегистрируйся.');
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(existingUser));
    onSuccess(existingUser);
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="auth-modal"
        onMouseDown={event => event.stopPropagation()}
      >
        <IconButton label="Закрыть" onClick={onClose}>
          <X />
        </IconButton>

        <Brand />

        <h2>{isRegister ? 'Создать аккаунт' : 'С возвращением!'}</h2>
        <p>Добро пожаловать в демонстрацию AuroraMSG.</p>

        <form onSubmit={submit}>
          {isRegister && (
            <label>
              Имя
              <input
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Твоё имя"
              />
            </label>
          )}

          <label>
            Username
            <input
              value={username}
              onChange={event => setUsername(event.target.value)}
              placeholder="username"
            />
          </label>

          <label>
            Пароль
            <input
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Пароль"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button
            className={`button ${isRegister ? 'button-primary' : 'button-outline'}`}
            type="submit"
          >
            {isRegister ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </form>

        <button
          className="text-link"
          type="button"
          onClick={() => {
            setIsRegister(value => !value);
            setError('');
          }}
        >
          {isRegister
            ? 'Уже есть аккаунт? Войти'
            : 'Нет аккаунта? Зарегистрироваться'}
        </button>

        <p className="auth-demo-note">
          Демо-аккаунты хранятся только в этом браузере.
          Это не настоящая серверная авторизация.
        </p>
      </div>
    </div>
  );
}

function Messenger({ user, onLogout }) {
  const NOTES_KEY = `auroramsg_notes_${user.username}`;

  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes, NOTES_KEY]);

  function handleSend(event) {
    event.preventDefault();

    const text = message.trim();

    if (!text) return;

    const newNote = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      time: new Date().toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      date: new Date().toLocaleDateString('ru-RU')
    };

    setNotes(previous => [...previous, newNote]);
    setMessage('');
  }

  function deleteNote(id) {
    setNotes(previous => previous.filter(note => note.id !== id));
  }

  return (
    <div className="messenger-page">
      <AuroraBackdrop subtle />

      <aside className="messenger-sidebar">
        <Brand />

        <div className="messenger-user">
          <div className="avatar avatar-violet">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <b>{user.name}</b>
            <span>@{user.username}</span>
          </div>
        </div>

        <div className="examples-list-heading">
          <div>
            <span>ЛИЧНОЕ ПРОСТРАНСТВО</span>
            <h2>Мои чаты</h2>
          </div>
          <MessageCircle size={20} />
        </div>

        <div className="chat-list">
          <button
            type="button"
            className="chat-item selected"
          >
            <div className="avatar avatar-green">★</div>
            <div>
              <b>Избранное</b>
              <span>
                {notes.length > 0
                  ? notes[notes.length - 1].text
                  : 'Твои личные заметки'}
              </span>
            </div>
            <time>{notes.length}</time>
          </button>
        </div>

        <div className="messenger-sidebar-bottom">
          <button
            className="button button-ghost"
            onClick={onLogout}
          >
            <LogOut size={17} />
            Выйти
          </button>
        </div>
      </aside>

      <main className="messenger-main">
        <header className="conversation-header">
          <div className="avatar avatar-green">★</div>
          <div>
            <b>Избранное</b>
            <span>Твои личные заметки</span>
          </div>
          <div className="conversation-actions">
            <IconButton
              label="Информация"
              onClick={() =>
                setNotice('Здесь ты можешь хранить личные заметки и идеи.')
              }
            >
              <MoreHorizontal />
            </IconButton>
          </div>
        </header>

        <div className="conversation-body notes-body">
          <div className="demo-notice">
            <ShieldCheck size={20} />
            <p>
              Это твоё личное пространство.
              Пиши сюда заметки, идеи и напоминания.
              Они сохраняются в этом браузере.
            </p>
          </div>

          {notes.length === 0 ? (
            <div className="empty-chat">
              <div className="empty-chat-icon">
                <MessageCircle size={26} />
              </div>
              <h3>Пока здесь пусто</h3>
              <p>
                Напиши первую заметку.
                Всё, что ты сохранишь здесь,
                будет доступно тебе в любой момент.
              </p>
            </div>
          ) : (
            <div className="notes-list">
              {notes.map(note => (
                <div className="note-item" key={note.id}>
                  <p>{note.text}</p>
                  <div className="note-meta">
                    <span>{note.date} · {note.time}</span>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      aria-label="Удалить заметку"
                      title="Удалить заметку"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form className="message-compose" onSubmit={handleSend}>
          <input
            value={message}
            onChange={event => setMessage(event.target.value)}
            placeholder="Напиши заметку..."
            aria-label="Текст заметки"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            aria-label="Сохранить заметку"
          >
            <Send size={18} />
          </button>
        </form>

        {notice && (
          <div className="demo-notice">
            <span>{notice}</span>
            <button
              onClick={() => setNotice('')}
              aria-label="Закрыть"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState(null);
  const [showMessenger, setShowMessenger] = useState(false);
  const [showExamples, setShowExamples] = useState(false);

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setShowMessenger(false);
  }

  if (showExamples) {
    return <ExamplesPage onBack={() => setShowExamples(false)} />;
  }

  if (user && showMessenger) {
    return <Messenger user={user} onLogout={logout} />;
  }

  return (
    <>
      <Landing
        onAuth={mode => setAuthMode(mode)}
        onOpenExamples={() => setShowExamples(true)}
        onOpenApp={() => {
          if (user) {
            setShowMessenger(true);
          } else {
            setAuthMode('login');
          }
        }}
      />

      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSuccess={account => {
            setUser(account);
            setAuthMode(null);
            setShowMessenger(true);
          }}
        />
      )}
    </>
  );
}
