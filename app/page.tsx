import Link from "next/link";
import type { CSSProperties } from "react";

const APP_STORE_LINK = "https://apps.apple.com/us/app/beddr/id6762494224";

const stats = [
  { value: "100+", label: "student surveys" },
  { value: "20+", label: "interviews" },
  { value: "4.8x", label: "more motivation with friends" },
  { value: "∞", label: "focus battles to win" },
];

const features = [
  {
    title: "Competitive focus sessions",
    description:
      "Start a session, stay off your phone, and compete with friends to see who can focus the longest.",
  },
  {
    title: "Community motivation",
    description:
      "Beddr makes focus feel social instead of lonely, helping users build better habits together.",
  },
  {
    title: "Progress that feels alive",
    description:
      "Use streaks, stats, session history, and challenges to turn screen-time reduction into a game.",
  },
  {
    title: "Built for students",
    description:
      "Designed around real student feedback, digital wellness, and the everyday struggle of staying focused.",
  },
];

const communityPhotos = [
  {
    title: "Study groups",
    description: "Show students focusing together.",
    image: "/beddr-community-1.jpg",
  },
  {
    title: "Friends competing",
    description: "Show focus sessions as social.",
    image: "/beddr-community-2.jpg",
  },
  {
    title: "Campus energy",
    description: "Show Beddr in real life.",
    image: "/beddr-community-3.jpg",
  },
];

export default function BeddrPage() {
  return (
    <main style={styles.main}>

      <section className="heroSection">
        <div className="glow glowOne" />
        <div className="glow glowTwo" />
        <div className="glow glowThree" />

        <div className="heroGrid">
          <div className="heroText">
            <div className="eyebrow">screen time down · focus up · together</div>

            <img
              src="/beddrLogo.png"
              alt="Beddr logo"
              className="logo"
            />

            <h1 className="heroTitle">
              Focus with friends. <br />
              Sleep <span>Beddr.</span>
            </h1>

            <p className="heroSubtitle">
              Beddr turns staying off your phone into a social, competitive,
              and fun experience. Start focus sessions, compete with friends,
              build streaks, and reclaim your time.
            </p>

            <div className="buttonRow">
              <a
                href={APP_STORE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="primaryButton"
              >
                Download on App Store
              </a>

              <a href="#community" className="secondaryButton">
                See community
              </a>
            </div>

            <div className="miniStats">
              <div>
                <strong>100+</strong>
                <span>students surveyed</span>
              </div>
              <div>
                <strong>20+</strong>
                <span>interviews</span>
              </div>
              <div>
                <strong>social</strong>
                <span>focus experience</span>
              </div>
            </div>
          </div>

          <div className="phoneArea">
            <div className="floatingCard floatingCardOne">
              🔥 12-day focus streak
            </div>

            <div className="floatingCard floatingCardTwo">
              🏆 You beat 83% of friends
            </div>

            <div className="phoneMockup">
              <div className="phoneTop">
                <span>Beddr</span>
                <span>9:41</span>
              </div>

              <div className="timerCard">
                <p>Current Focus Battle</p>
                <h2>42:18</h2>
                <span>3 friends focusing with you</span>
              </div>

              <div className="rankCard">
                <div>
                  <p>Your rank</p>
                  <h3>#2</h3>
                </div>
                <div>
                  <p>Streak</p>
                  <h3>12</h3>
                </div>
              </div>

              <div className="friendList">
                <div>
                  <span className="avatar">M</span>
                  <p>Mao is locked in</p>
                  <strong>51 min</strong>
                </div>
                <div>
                  <span className="avatar">A</span>
                  <p>Alex is focusing</p>
                  <strong>39 min</strong>
                </div>
                <div>
                  <span className="avatar">J</span>
                  <p>Jamie just joined</p>
                  <strong>8 min</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="statsSection">
        <div className="sectionHeading">
          <p>impact</p>
          <h2>Built from real student behavior.</h2>
        </div>

        <div className="statsGrid">
          {stats.map((stat) => (
            <div className="statCard" key={stat.label}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="community" className="communitySection">
        <div className="communityText">
          <p className="sectionLabel">community</p>
          <h2>Make focus feel less lonely.</h2>
          <p>
            This is where you can add real photos: students studying together,
            friends using Beddr, app launch moments, school communities, or
            behind-the-scenes product photos.
          </p>
        </div>

        <div className="photoGrid">
          {communityPhotos.map((photo, index) => (
            <div
              key={photo.title}
              className={`photoCard ${index === 0 ? "photoTall" : ""}`}
              style={{
                backgroundImage: `
                  linear-gradient(to top, rgba(5, 6, 20, 0.88), rgba(5, 6, 20, 0.1)),
                  url(${photo.image})
                `,
              }}
            >
              <h3>{photo.title}</h3>
              <p>{photo.description}</p>
            </div>
          ))}

          <div className="quoteCard">
            <h3>“I want focus to feel like a game I can win with my friends.”</h3>
            <p>Use this space for a user quote, founder story, or mission statement.</p>
          </div>
        </div>
      </section>

      <section className="experienceSection">
        <div className="sectionHeading centered">
          <p>experience</p>
          <h2>A tech-y scroll that feels like the app.</h2>
        </div>

        <div className="experienceGrid">
          <div className="experienceCard">
            <span>01</span>
            <h3>Start a session</h3>
            <p>Choose a focus goal and begin a timed session.</p>
          </div>

          <div className="experienceCard raised">
            <span>02</span>
            <h3>Compete socially</h3>
            <p>See friends, ranks, streaks, and live progress.</p>
          </div>

          <div className="experienceCard">
            <span>03</span>
            <h3>Build better habits</h3>
            <p>Turn repeated focus into a visible identity.</p>
          </div>
        </div>
      </section>

      <section className="featuresSection">
        <div className="sectionHeading">
          <p>features</p>
          <h2>Not another boring productivity app.</h2>
        </div>

        <div className="featuresGrid">
          {features.map((feature) => (
            <div className="featureCard" key={feature.title}>
              <div className="featureIcon">✦</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="finalCTA">
        <div>
          <h2>Ready to focus Beddr?</h2>
          <p>
            Download Beddr and turn screen-time reduction into something social,
            competitive, and actually fun.
          </p>

          <a
            href={APP_STORE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="primaryButton"
          >
            Download on App Store
          </a>
        </div>
      </section>

      <footer className="footer">
        <strong>Beddr</strong>

        <div>
          <a href={APP_STORE_LINK} target="_blank" rel="noopener noreferrer">
            App Store
          </a>
          <Link href="/beddr/privacy">Privacy Policy</Link>
          <Link href="/beddr/terms">Terms of Service</Link>
          <Link href="/beddr/support">Support</Link>
        </div>
      </footer>

      <style>
        {`
          * {
            box-sizing: border-box;
          }

          html {
            scroll-behavior: smooth;
          }

          .heroSection {
            position: relative;
            min-height: calc(100vh);
            display: flex;
            align-items: center;
            overflow: hidden;
            padding: 96px 7vw 80px;
          }

          .heroGrid {
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 1220px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: 72px;
            align-items: center;
          }

          .heroText {
            animation: fadeIn 1.1s ease forwards;
          }

          .eyebrow {
            display: inline-flex;
            padding: 10px 16px;
            border-radius: 999px;
            color: rgba(255,255,255,0.82);
            background: rgba(255,255,255,0.13);
            border: 1px solid rgba(255,255,255,0.22);
            backdrop-filter: blur(14px);
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-bottom: 24px;
          }

          .logo {
            width: 112px;
            height: 112px;
            object-fit: contain;
            border-radius: 28px;
            margin-bottom: 22px;
            box-shadow:
              0 18px 48px rgba(17, 13, 72, 0.38),
              0 0 38px rgba(255,255,255,0.25);
          }

          .heroTitle {
            color: white;
            font-size: clamp(62px, 8vw, 128px);
            line-height: 0.88;
            font-weight: 900;
            letter-spacing: -0.075em;
            margin: 0;
            text-shadow:
              0 0 12px rgba(255,255,255,0.42),
              0 0 38px rgba(192,132,252,0.62),
              0 0 90px rgba(109,40,217,0.5);
          }

          .heroTitle span {
            background: linear-gradient(90deg, #ffffff, #bdf2ff, #ffd1fb, #ffe2a8);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          }

          .heroSubtitle {
            max-width: 610px;
            margin: 28px 0 0;
            color: rgba(255,255,255,0.78);
            font-size: 20px;
            line-height: 1.7;
            font-weight: 500;
          }

          .buttonRow {
            display: flex;
            flex-wrap: wrap;
            gap: 14px;
            margin-top: 34px;
          }

          .primaryButton,
          .secondaryButton {
            text-decoration: none;
            font-size: 16px;
            font-weight: 800;
            padding: 15px 22px;
            border-radius: 999px;
            transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
          }

          .primaryButton {
            color: #151449;
            background: linear-gradient(135deg, #ffffff, #dffaff 45%, #ffd6fa);
            box-shadow:
              0 18px 44px rgba(0,0,0,0.22),
              0 0 35px rgba(255,255,255,0.32);
          }

          .secondaryButton {
            color: white;
            background: rgba(255,255,255,0.14);
            border: 1px solid rgba(255,255,255,0.27);
            backdrop-filter: blur(14px);
          }

          .primaryButton:hover,
          .secondaryButton:hover {
            transform: translateY(-3px);
          }

          .miniStats {
            display: flex;
            flex-wrap: wrap;
            gap: 14px;
            margin-top: 34px;
          }

          .miniStats div {
            min-width: 135px;
            padding: 16px;
            border-radius: 22px;
            background: rgba(255,255,255,0.11);
            border: 1px solid rgba(255,255,255,0.16);
            backdrop-filter: blur(14px);
          }

          .miniStats strong {
            display: block;
            color: white;
            font-size: 23px;
            line-height: 1;
          }

          .miniStats span {
            display: block;
            margin-top: 7px;
            color: rgba(255,255,255,0.63);
            font-size: 13px;
            font-weight: 700;
          }

          .phoneArea {
            position: relative;
            min-height: 620px;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 1.2s ease forwards;
          }

          .phoneMockup {
            position: relative;
            width: min(360px, 84vw);
            min-height: 610px;
            border-radius: 52px;
            padding: 22px;
            background:
              linear-gradient(145deg, rgba(255,255,255,0.24), rgba(255,255,255,0.07)),
              linear-gradient(135deg, rgba(19,22,106,0.92), rgba(89,65,189,0.9), rgba(204,123,219,0.85));
            border: 1px solid rgba(255,255,255,0.3);
            box-shadow:
              0 40px 100px rgba(0,0,0,0.38),
              inset 0 0 0 1px rgba(255,255,255,0.16);
            backdrop-filter: blur(24px);
          }

          .phoneMockup::before {
            content: "";
            position: absolute;
            top: 12px;
            left: 50%;
            transform: translateX(-50%);
            width: 118px;
            height: 26px;
            border-radius: 999px;
            background: rgba(0,0,0,0.42);
          }

          .phoneTop {
            display: flex;
            justify-content: space-between;
            margin-top: 32px;
            color: rgba(255,255,255,0.82);
            font-weight: 800;
          }

          .timerCard {
            margin-top: 28px;
            padding: 24px;
            border-radius: 34px;
            background:
              radial-gradient(circle at 20% 20%, rgba(255,255,255,0.55), transparent 28%),
              linear-gradient(135deg, #7cf4ff, #d890ff 48%, #ffbd73);
            color: #141348;
            box-shadow: 0 20px 42px rgba(0,0,0,0.22);
          }

          .timerCard p {
            margin: 0;
            font-weight: 900;
            opacity: 0.72;
          }

          .timerCard h2 {
            margin: 10px 0;
            font-size: 64px;
            letter-spacing: -0.07em;
            line-height: 1;
          }

          .timerCard span {
            font-weight: 800;
          }

          .rankCard {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 14px;
          }

          .rankCard div {
            border-radius: 26px;
            padding: 18px;
            background: rgba(255,255,255,0.13);
            border: 1px solid rgba(255,255,255,0.17);
          }

          .rankCard p {
            margin: 0;
            color: rgba(255,255,255,0.58);
            font-size: 13px;
            font-weight: 800;
          }

          .rankCard h3 {
            margin: 8px 0 0;
            color: white;
            font-size: 34px;
          }

          .friendList {
            margin-top: 16px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .friendList div {
            display: grid;
            grid-template-columns: 42px 1fr auto;
            gap: 12px;
            align-items: center;
            padding: 13px;
            border-radius: 22px;
            background: rgba(5, 6, 30, 0.34);
            border: 1px solid rgba(255,255,255,0.12);
          }

          .avatar {
            width: 42px;
            height: 42px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: rgba(255,255,255,0.2);
            color: white;
            font-weight: 900;
          }

          .friendList p {
            margin: 0;
            color: rgba(255,255,255,0.82);
            font-weight: 700;
            font-size: 14px;
          }

          .friendList strong {
            color: #dffaff;
            font-size: 13px;
          }

          .floatingCard {
            position: absolute;
            z-index: 4;
            padding: 14px 18px;
            border-radius: 999px;
            color: white;
            font-weight: 900;
            background: rgba(255,255,255,0.16);
            border: 1px solid rgba(255,255,255,0.24);
            backdrop-filter: blur(18px);
            box-shadow: 0 16px 42px rgba(0,0,0,0.24);
            animation: float 4.4s ease-in-out infinite;
          }

          .floatingCardOne {
            top: 70px;
            left: 4px;
          }

          .floatingCardTwo {
            right: 0;
            bottom: 120px;
            animation-delay: 1.2s;
          }

          .glow {
            position: absolute;
            border-radius: 999px;
            filter: blur(92px);
            opacity: 0.72;
            animation: pulseGlow 7s ease-in-out infinite;
          }

          .glowOne {
            width: 420px;
            height: 420px;
            left: -120px;
            top: 120px;
            background: rgba(69, 229, 255, 0.35);
          }

          .glowTwo {
            width: 520px;
            height: 520px;
            right: -150px;
            top: 100px;
            background: rgba(242, 112, 255, 0.38);
          }

          .glowThree {
            width: 440px;
            height: 440px;
            left: 36%;
            bottom: -180px;
            background: rgba(255, 185, 93, 0.25);
          }

          .statsSection,
          .communitySection,
          .experienceSection,
          .featuresSection,
          .finalCTA {
            position: relative;
            z-index: 2;
            max-width: 1220px;
            margin: 0 auto;
            padding: 96px 7vw;
          }

          .sectionHeading {
            max-width: 740px;
            margin-bottom: 36px;
          }

          .sectionHeading.centered {
            margin-left: auto;
            margin-right: auto;
            text-align: center;
          }

          .sectionHeading p,
          .sectionLabel {
            margin: 0 0 14px;
            color: #bdf2ff;
            font-size: 13px;
            font-weight: 900;
            letter-spacing: 0.22em;
            text-transform: uppercase;
          }

          .sectionHeading h2,
          .communityText h2,
          .finalCTA h2 {
            margin: 0;
            color: white;
            font-size: clamp(38px, 5vw, 72px);
            line-height: 0.95;
            letter-spacing: -0.055em;
          }

          .statsGrid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
          }

          .statCard,
          .featureCard,
          .experienceCard,
          .quoteCard {
            background: rgba(255,255,255,0.105);
            border: 1px solid rgba(255,255,255,0.18);
            backdrop-filter: blur(18px);
            box-shadow: 0 24px 54px rgba(0,0,0,0.18);
          }

          .statCard {
            padding: 28px;
            border-radius: 32px;
          }

          .statCard h3 {
            margin: 0;
            font-size: 48px;
            letter-spacing: -0.06em;
            background: linear-gradient(90deg, #ffffff, #bdf2ff, #ffd1fb);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          }

          .statCard p {
            margin: 10px 0 0;
            color: rgba(255,255,255,0.67);
            font-weight: 800;
          }

          .communitySection {
            display: grid;
            grid-template-columns: 0.82fr 1.18fr;
            gap: 42px;
            align-items: center;
          }

          .communityText p:not(.sectionLabel) {
            color: rgba(255,255,255,0.72);
            font-size: 18px;
            line-height: 1.75;
            font-weight: 500;
          }

          .photoGrid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }

          .photoCard {
            min-height: 230px;
            border-radius: 34px;
            padding: 24px;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            background-size: cover;
            background-position: center;
            border: 1px solid rgba(255,255,255,0.18);
            overflow: hidden;
            box-shadow: 0 28px 60px rgba(0,0,0,0.25);
          }

          .photoTall {
            grid-row: span 2;
            min-height: 476px;
          }

          .photoCard h3,
          .quoteCard h3 {
            margin: 0;
            color: white;
            font-size: 28px;
            letter-spacing: -0.035em;
          }

          .photoCard p,
          .quoteCard p {
            margin: 8px 0 0;
            color: rgba(255,255,255,0.68);
            line-height: 1.5;
            font-weight: 600;
          }

          .quoteCard {
            border-radius: 34px;
            padding: 28px;
            background:
              radial-gradient(circle at top left, rgba(124,244,255,0.26), transparent 32%),
              radial-gradient(circle at bottom right, rgba(255,209,251,0.26), transparent 32%),
              rgba(255,255,255,0.1);
          }

          .experienceGrid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
            margin-top: 44px;
          }

          .experienceCard {
            position: relative;
            min-height: 260px;
            padding: 30px;
            border-radius: 36px;
            overflow: hidden;
          }

          .experienceCard::after {
            content: "";
            position: absolute;
            width: 160px;
            height: 160px;
            right: -50px;
            bottom: -50px;
            border-radius: 50%;
            background: rgba(255,255,255,0.12);
          }

          .experienceCard.raised {
            transform: translateY(-28px);
            background:
              linear-gradient(135deg, rgba(124,244,255,0.25), rgba(255,209,251,0.22)),
              rgba(255,255,255,0.1);
          }

          .experienceCard span {
            color: #bdf2ff;
            font-weight: 900;
            letter-spacing: 0.16em;
          }

          .experienceCard h3 {
            margin: 42px 0 12px;
            color: white;
            font-size: 30px;
            letter-spacing: -0.04em;
          }

          .experienceCard p {
            margin: 0;
            color: rgba(255,255,255,0.68);
            line-height: 1.6;
            font-weight: 600;
          }

          .featuresGrid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }

          .featureCard {
            padding: 30px;
            border-radius: 34px;
            transition: transform 0.22s ease, background 0.22s ease;
          }

          .featureCard:hover {
            transform: translateY(-5px);
            background: rgba(255,255,255,0.14);
          }

          .featureIcon {
            width: 48px;
            height: 48px;
            display: grid;
            place-items: center;
            border-radius: 17px;
            margin-bottom: 24px;
            color: #151449;
            font-weight: 900;
            background: linear-gradient(135deg, #bdf2ff, #ffd1fb, #ffe2a8);
          }

          .featureCard h3 {
            margin: 0;
            color: white;
            font-size: 25px;
            letter-spacing: -0.035em;
          }

          .featureCard p {
            margin: 12px 0 0;
            color: rgba(255,255,255,0.66);
            line-height: 1.65;
            font-weight: 600;
          }

          .finalCTA {
            text-align: center;
          }

          .finalCTA div {
            border-radius: 48px;
            padding: 64px 34px;
            background:
              radial-gradient(circle at top left, rgba(124,244,255,0.28), transparent 34%),
              radial-gradient(circle at bottom right, rgba(255,209,251,0.28), transparent 34%),
              rgba(255,255,255,0.12);
            border: 1px solid rgba(255,255,255,0.2);
            backdrop-filter: blur(20px);
            box-shadow: 0 28px 80px rgba(0,0,0,0.22);
          }

          .finalCTA p {
            max-width: 680px;
            margin: 20px auto 32px;
            color: rgba(255,255,255,0.72);
            font-size: 18px;
            line-height: 1.7;
            font-weight: 600;
          }

          .footer {
            max-width: 1220px;
            margin: 0 auto;
            padding: 34px 7vw 54px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 24px;
            color: rgba(255,255,255,0.74);
          }

          .footer strong {
            color: white;
            font-size: 24px;
          }

          .footer div {
            display: flex;
            flex-wrap: wrap;
            gap: 18px;
          }

          .footer a {
            color: rgba(255,255,255,0.68);
            text-decoration: none;
            font-weight: 700;
          }

          .footer a:hover {
            color: white;
          }

          @keyframes gradientShift {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(18px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-13px);
            }
          }

          @keyframes pulseGlow {
            0%, 100% {
              transform: scale(1);
              opacity: 0.65;
            }
            50% {
              transform: scale(1.13);
              opacity: 0.88;
            }
          }

          @media (max-width: 980px) {
            .heroSection {
              padding-top: 80px;
            }

            .heroGrid,
            .communitySection {
              grid-template-columns: 1fr;
              gap: 42px;
            }

            .heroText {
              text-align: center;
            }

            .logo {
              margin-left: auto;
              margin-right: auto;
            }

            .buttonRow,
            .miniStats {
              justify-content: center;
            }

            .phoneArea {
              min-height: 560px;
            }

            .statsGrid,
            .experienceGrid {
              grid-template-columns: 1fr;
            }

            .experienceCard.raised {
              transform: none;
            }

            .featuresGrid {
              grid-template-columns: 1fr;
            }

            .footer {
              flex-direction: column;
              text-align: center;
            }

            .footer div {
              justify-content: center;
            }
          }

          @media (max-width: 640px) {
            .heroSection {
              padding-left: 20px;
              padding-right: 20px;
            }

            .heroTitle {
              font-size: clamp(54px, 18vw, 84px);
            }

            .heroSubtitle {
              font-size: 17px;
            }

            .photoGrid {
              grid-template-columns: 1fr;
            }

            .photoTall {
              min-height: 330px;
            }

            .statsSection,
            .communitySection,
            .experienceSection,
            .featuresSection,
            .finalCTA {
              padding-left: 20px;
              padding-right: 20px;
            }

            .floatingCard {
              display: none;
            }
          }
        `}
      </style>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  main: {
    minHeight: "100vh",
    margin: 0,
    padding: 0,
    backgroundImage:
      "radial-gradient(circle at 12% 18%, rgba(126, 249, 255, 0.22), transparent 28%), radial-gradient(circle at 88% 10%, rgba(255, 176, 248, 0.24), transparent 30%), linear-gradient(135deg, #13166a 0%, #4e3dbd 45%, #cc7bdb 100%)",
    backgroundSize: "160% 160%",
    animation: "gradientShift 12s ease infinite",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    overflowX: "hidden",
  },
};