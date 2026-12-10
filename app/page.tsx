import Image from "next/image";
import { AppIcon, DownloadLink, Icon, downloadUrl } from "./_components/site";

const features = [
  {
    icon: "presets",
    title: "Saved timers",
    description: "Keep your go-to countdowns ready to start with a tap.",
    href: "#presets",
  },
  {
    icon: "expand",
    title: "Fullscreen flip clock",
    description: "See the time remaining from across the room.",
    href: "#screenshots",
  },
  {
    icon: "bell",
    title: "Custom alerts",
    description: "Pick a sound, turn on vibration, or finish quietly.",
    href: "#alerts",
  },
] as const;

function HeroScreens() {
  return (
    <div className="hero-art">
      <div aria-hidden="true" className="dial">
        {Array.from({ length: 60 }, (_, tick) => (
          <i key={tick} className={tick % 5 === 0 ? "major-tick" : undefined} style={{ transform: `rotate(${tick * 6}deg)` }} />
        ))}
      </div>
      <div className="phone phone-light">
        <Image src="/tempo/timers-light.avif" width={720} height={1440} alt="Tempo’s timer list in the Porcelain light theme" unoptimized loading="eager" />
      </div>
      <div className="phone phone-dark">
        <Image src="/tempo/timers-dark.avif" width={720} height={1440} alt="Tempo’s Nocturne theme, showing the Deep Dive timer and saved presets" unoptimized loading="eager" fetchPriority="high" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span />Countdown timer for Android</p>
          <h1 id="hero-title">Time, crafted<br /><em>calmly.</em></h1>
          <p className="hero-description">Save your favorite timers and watch them count down on a fullscreen flip clock. For focus, coffee, and everything in between.</p>
          <div className="hero-actions">
            <DownloadLink>Get Tempo for Android</DownloadLink>
            <a className="text-link" href="#features">Explore features <Icon name="down" /></a>
          </div>
          <ul className="hero-facts" aria-label="App details">
            <li>Free</li><li>Ad-free</li><li>Works offline</li>
          </ul>
        </div>
        <HeroScreens />
      </section>

      <section id="features" className="feature-strip shell" aria-label="Features">
        {features.map(({ icon, title, description, href }) => (
          <a key={title} className="feature-link" href={href}>
            <span className="feature-icon"><Icon name={icon} /></span>
            <span className="feature-summary"><strong>{title}</strong><span>{description}</span></span>
            <span className="feature-arrow"><Icon name="diagonal" /></span>
          </a>
        ))}
      </section>

      <section id="screenshots" className="screenshots shell" aria-labelledby="clock-title">
        <div className="showcase-heading">
          <div>
            <p className="eyebrow">Fullscreen flip clock</p>
            <h2 id="clock-title">A clock you can<br />see at a glance.</h2>
          </div>
          <p>Turn your phone sideways for a wide flip clock, or keep it upright. Tap anywhere on the clock to bring the controls back.</p>
        </div>
        <figure className="clock-figure">
          <div className="landscape-phone">
            <Image src="/tempo/flip-clock.avif" width={1440} height={702} alt="Fullscreen landscape flip clock counting down at 24 minutes and 57 seconds" unoptimized />
          </div>
          <figcaption>Tempo in landscape</figcaption>
        </figure>
      </section>

      <div className="detail-grid shell">
        <section id="presets" className="detail-card presets-card" aria-labelledby="presets-title">
          <div className="detail-copy">
            <p className="eyebrow">Saved timers</p>
            <h2 id="presets-title">Set it once.<br />Start it anytime.</h2>
            <p>Give each routine its own duration and alert. Touch and hold a saved timer to tweak it.</p>
          </div>
          <div className="detail-preview presets-preview">
            <Image src="/tempo/saved-timers.avif" width={640} height={537} alt="Saved presets for Coffee Break, Quick Sprint, and Quiet Mind in Tempo" unoptimized />
          </div>
        </section>
        <section id="alerts" className="detail-card alerts-card" aria-labelledby="alerts-title">
          <div className="detail-copy">
            <p className="eyebrow">Completion alerts</p>
            <h2 id="alerts-title">A softer way<br />to say time’s up.</h2>
            <p>Preview sounds like Glass Bells and Calm Waves, or choose vibration or silence for a quieter finish.</p>
          </div>
          <div className="detail-preview sound-preview">
            <Image src="/tempo/choose-sound.avif" width={560} height={858} alt="Tempo’s sound picker, with Simple Beep, Acoustic Pluck, Calm Waves, and other sounds" unoptimized />
          </div>
        </section>
      </div>

      <section id="download" className="download-section shell" aria-labelledby="download-title">
        <AppIcon size={68} />
        <h2 id="download-title">Tempo for Android.</h2>
        <p>Free on Android 10 and later. Your timers stay on your device.</p>
        {downloadUrl ? (
          <DownloadLink>Download Tempo</DownloadLink>
        ) : (
          <p className="download-status">Download link coming soon.</p>
        )}
      </section>
    </main>
  );
}
