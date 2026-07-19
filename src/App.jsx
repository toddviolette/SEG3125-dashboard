import "./App.css";
import { useTranslation } from "react-i18next";

import LanguageToggler from "./components/LanguageToggler";
import ComparisonChart from "./components/ComparisonChart";
import TrendChart from "./components/TrendChart";

function App() {
  const { t } = useTranslation();

  return (
    <>
      <nav className="dashboard-navbar fixed-top">
        <div className="navbar-left"></div>

        <div className="navbar-logo">
          <img src="/logo.png"/>
        </div>

        <div className="navbar-right">
          <LanguageToggler />
        </div>
      </nav>

      <main>
        <section className="hero-section">
          <div className="container">
            <h1 className="page-title">
              {t("hero.title")}
            </h1>

            <div className="row g-4">
              <div className="col-12 col-lg-6">
                <div className="dashboard-card overview-card">
                  <h2>{t("hero.overviewTitle")}</h2>

                  <p>{t("hero.overviewParagraphOne")}</p>

                  <p>{t("hero.overviewParagraphTwo")}</p>

                  <div className="overview-logo">
                    <img src="/overview-logo.png"/>
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-6">
                <div className="dashboard-card featured-players-card">
                  <h2>{t("hero.featuredPlayers")}</h2>

                  <div className="featured-players-list">
                    <div className="featured-player">
                      <img src="/mcdavid.png" className="player-headshot"/>
                      <span className="player-name">Connor McDavid</span>
                      <span>#97</span>
                    </div>

                    <div className="featured-player">
                      <img src="/mackinnon.png" className="player-headshot"/>
                      <span className="player-name">Nathan MacKinnon</span>
                      <span>#29</span>
                    </div>

                    <div className="featured-player">
                      <img src="/kucherov.png" className="player-headshot"/>
                      <span className="player-name">Nikita Kucherov</span>
                      <span>#86</span>
                    </div>

                    <div className="featured-player">
                      <img src="/suzuki.png" className="player-headshot"/>
                      <span className="player-name">Nick Suzuki</span>
                      <span>#14</span>
                    </div>

                    <div className="featured-player">
                      <img src="/marner.png" className="player-headshot"/>
                      <span className="player-name">Mitch Marner</span>
                      <span>#93</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ComparisonChart />

        <TrendChart />
        
        <footer className="dashboard-footer">
          <div className="container">
            <p>
              <strong>{t("footer.developedBy")}</strong> Todd Violette
            </p>

            <p>
              <strong>{t("footer.email")}</strong>{" "}
              <a href="mailto:tviol075@uottawa.ca">
                tviol075@uottawa.ca
              </a>
            </p>

            <p>
              <strong>{t("footer.dataSource")}</strong>{" "}
              <a
                href="https://www.nhl.com/stats/skaters"
                target="_blank"
                rel="noopener noreferrer"
              >
                NHL Official Statistics
              </a>
            </p>

            <p className="footer-copyright">
              © 2026 NHL Insights
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;