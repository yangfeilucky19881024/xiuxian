"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

type Realm = {
  id: string;
  title: string;
  label: string;
  tone: string;
  copy: string;
  insight: string;
  stat: string;
};

const realms: Realm[] = [
  {
    id: "spark",
    title: "灵火炼丹",
    label: "观点淬炼",
    tone: "cinnabar",
    copy: "把零散 AI 新闻炼成可转发的判断，留下结论、风险和下一步。",
    insight: "今日适合拆解模型产品、API 变化和创业信号。",
    stat: "81% 火候",
  },
  {
    id: "jade",
    title: "玉简推演",
    label: "趋势占星",
    tone: "jade",
    copy: "用多条线索推演技术趋势，让读者像进入秘境一样一路点开。",
    insight: "长线程、图解和互动问答会形成更强停留。",
    stat: "6 道线索",
  },
  {
    id: "cloud",
    title: "云海开境",
    label: "世界入口",
    tone: "cloud",
    copy: "让首页像一次入境体验，从能量加载过渡到你的 AI 观察宇宙。",
    insight: "首屏不解释功能，先让用户感到进入了新世界。",
    stat: "3 层云门",
  },
  {
    id: "star",
    title: "星盘问道",
    label: "读者互动",
    tone: "violet",
    copy: "把常见问题变成可点选星宿，读者每次点击都会得到新的回应。",
    insight: "适合承接 Twitter 个人主页、置顶线程和订阅入口。",
    stat: "12 星位",
  },
];

const particles = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: `${(index * 23 + 11) % 100}%`,
  top: `${(index * 37 + 19) % 100}%`,
  delay: `${(index % 9) * -0.42}s`,
  duration: `${5.2 + (index % 7) * 0.46}s`,
  scale: 0.66 + (index % 5) * 0.13,
}));

export default function Home() {
  const [charge, setCharge] = useState(18);
  const [entered, setEntered] = useState(false);
  const [activeId, setActiveId] = useState(realms[0].id);
  const [pulse, setPulse] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeRealm = useMemo(
    () => realms.find((realm) => realm.id === activeId) ?? realms[0],
    [activeId],
  );

  useEffect(() => {
    if (entered) {
      return;
    }

    const timer = window.setInterval(() => {
      setCharge((value) => {
        if (value >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setEntered(true), 420);
          return 100;
        }

        return Math.min(100, value + 2);
      });
    }, 210);

    return () => window.clearInterval(timer);
  }, [entered]);

  function boostCharge() {
    setPulse((value) => value + 1);
    setCharge((value) => {
      const next = Math.min(100, value + 17);
      if (next >= 100) {
        window.setTimeout(() => setEntered(true), 260);
      }
      return next;
    });
  }

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: Number((x * 18).toFixed(2)), y: Number((y * -14).toFixed(2)) });
  }

  function enterRealm(id: string) {
    setActiveId(id);
    setPulse((value) => value + 1);
  }

  return (
    <main
      className={`realm-shell tone-${activeRealm.tone} ${entered ? "is-entered" : "is-loading"}`}
      onPointerMove={handlePointerMove}
      style={
        {
          "--charge": `${charge}%`,
          "--tilt-x": `${tilt.x}deg`,
          "--tilt-y": `${tilt.y}deg`,
        } as CSSProperties
      }
    >
      <div className="ambient-sky" aria-hidden="true">
        <div className="mountain mountain-left" />
        <div className="mountain mountain-center" />
        <div className="mountain mountain-right" />
        <div className="cloud-bank cloud-front" />
        <div className="cloud-bank cloud-back" />
        {particles.map((particle) => (
          <span
            className="spirit-particle"
            key={particle.id}
            style={
              {
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
                transform: `scale(${particle.scale})`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <section className="entry-scene" aria-label="灵力加载入口">
        <nav className="realm-nav" aria-label="主页导航">
          <a href="#world">入境</a>
          <a href="#codex">能力</a>
          <a href="#signals">信号</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">
            X
          </a>
        </nav>

        <div className="entry-grid">
          <div className="hero-copy">
            <p className="seal-text">AI Blogger / Xianxia Interface</p>
            <h1>AI 修真录</h1>
            <p className="hero-lead">
              以灵力加载进入一个新的 AI 世界。这里不是黑色科技感，而是把观点、
              趋势和互动问答，做成一次可探索的修仙玄幻体验。
            </p>
            <div className="hero-actions">
              <button className="primary-action" type="button" onClick={boostCharge}>
                注入灵力
              </button>
              <button
                className="secondary-action"
                type="button"
                onClick={() => setEntered(true)}
              >
                直接入境
              </button>
            </div>
          </div>

          <div className="portal-stage" data-pulse={pulse}>
            <div className="portal-shadow" />
            <div className="portal-ring ring-outer" />
            <div className="portal-ring ring-middle" />
            <div className="portal-ring ring-inner" />
            <div className="portal-core">
              <span className="core-mark">灵</span>
              <span className="core-glow" />
            </div>
            <div className="charge-orbit orbit-one" />
            <div className="charge-orbit orbit-two" />
            <div className="charge-orbit orbit-three" />
          </div>
        </div>

        <div className="charge-panel" aria-live="polite">
          <div>
            <span className="charge-label">灵力加载</span>
            <strong>{charge}%</strong>
          </div>
          <div
            className="charge-track"
            aria-label={`灵力加载 ${charge}%`}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={charge}
          >
            <span />
          </div>
          <p>{entered ? "云门已开，星图展开。" : "点击注入灵力可加速开启云门。"}</p>
        </div>
      </section>

      <section className="world-scene" id="world" aria-label="进入后的互动世界">
        <div className="world-heading">
          <p>入境后</p>
          <h2>选择一颗能力星宿，首页会切换成不同的 AI 博主气场。</h2>
        </div>

        <div className="world-grid">
          <div className="star-map" id="codex">
            {realms.map((realm, index) => (
              <button
                className={`star-node ${realm.id === activeId ? "active" : ""}`}
                key={realm.id}
                onClick={() => enterRealm(realm.id)}
                type="button"
                style={
                  {
                    "--node-x": `${18 + ((index * 29) % 67)}%`,
                    "--node-y": `${18 + ((index * 41) % 64)}%`,
                  } as CSSProperties
                }
              >
                <span>{realm.label}</span>
              </button>
            ))}
            <div className="constellation-line line-one" />
            <div className="constellation-line line-two" />
            <div className="constellation-line line-three" />
          </div>

          <article className="realm-card">
            <p>{activeRealm.label}</p>
            <h3>{activeRealm.title}</h3>
            <span className="realm-stat">{activeRealm.stat}</span>
            <p className="realm-copy">{activeRealm.copy}</p>
            <div className="insight-strip">
              <span>本日签文</span>
              <strong>{activeRealm.insight}</strong>
            </div>
          </article>
        </div>
      </section>

      <section className="signals-section" id="signals" aria-label="互动内容信号">
        <div>
          <p>可延展为 Twitter 主页</p>
          <h2>每条内容都像一枚玉简，点击后展开你的 AI 判断。</h2>
        </div>
        <div className="signal-list">
          <button type="button">模型更新</button>
          <button type="button">产品拆解</button>
          <button type="button">创业信号</button>
          <button type="button">工具清单</button>
        </div>
      </section>
    </main>
  );
}
