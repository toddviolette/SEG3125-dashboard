import { useTranslation } from "react-i18next";
import { useState } from "react";
import playerStats from "../data/playerStats";
import {
  BarChart,
  Bar,
  LabelList,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ComparisonChart() {
  const [selectedSeason, setSelectedSeason] = useState("2025-26");
  const [selectedStatistic, setSelectedStatistic] = useState("points");

  const { t } = useTranslation();

  const statisticLabel = t(`comparison.${selectedStatistic}`);

  const chartData = playerStats.map((player) => ({
    name: player.name,
    value: player.seasons[selectedSeason][selectedStatistic],
  }));

  const yAxisMaximums = {
    goals: 65,
    assists: 110,
    points: 160,
  };

  return (
    <section className="charts-section">
        <div className="container">
            <h2 className="section-title">
                {t("comparison.sectionTitle")}
            </h2>

            <p className="section-description">
                {t("comparison.description")}
            </p>

            <div className="comparison-card">
                <div className="row g-4">
                    <div className="col-12 col-lg-4">
                        <div className="comparison-controls">
                            <fieldset className="filter-group">
                                <legend>{t("comparison.season")}</legend>

                                <div className="radio-options">
                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-season"
                                            value="2021-22"
                                            checked={selectedSeason === "2021-22"}
                                            onChange={(event) => setSelectedSeason(event.target.value)}
                                        />
                                        <span>2021–22</span>
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-season"
                                            value="2022-23"
                                            checked={selectedSeason === "2022-23"}
                                            onChange={(event) => setSelectedSeason(event.target.value)}
                                        />
                                        <span>2022–23</span>
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-season"
                                            value="2023-24"
                                            checked={selectedSeason === "2023-24"}
                                            onChange={(event) => setSelectedSeason(event.target.value)}
                                        />
                                        <span>2023–24</span>
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-season"
                                            value="2024-25"
                                            checked={selectedSeason === "2024-25"}
                                            onChange={(event) => setSelectedSeason(event.target.value)}
                                        />
                                        <span>2024–25</span>
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-season"
                                            value="2025-26"
                                            checked={selectedSeason === "2025-26"}
                                            onChange={(event) => setSelectedSeason(event.target.value)}
                                        />
                                        <span>2025–26</span>
                                    </label>
                                </div>
                            </fieldset>

                            <fieldset className="filter-group">
                                <legend>{t("comparison.statistic")}</legend>

                                <div className="radio-options">
                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-statistic"
                                            value="goals"
                                            checked={selectedStatistic === "goals"}
                                            onChange={(event) => setSelectedStatistic(event.target.value)}
                                        />
                                        <span>{t("comparison.goals")}</span>
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-statistic"
                                            value="assists"
                                            checked={selectedStatistic === "assists"}
                                            onChange={(event) => setSelectedStatistic(event.target.value)}
                                        />
                                        <span>{t("comparison.assists")}</span>
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="comparison-statistic"
                                            value="points"
                                            checked={selectedStatistic === "points"}
                                            onChange={(event) => setSelectedStatistic(event.target.value)}
                                        />
                                        <span>{t("comparison.points")}</span>
                                    </label>
                                </div>
                            </fieldset>
                        </div>
                    </div>

                    <div className="col-12 col-lg-8">
                        <div className="comparison-chart-area">
                            <h3>
                                {t("comparison.title", {
                                    statistic: statisticLabel,
                                    season: selectedSeason.replace("-", "–"),
                                })}
                            </h3>
                            <div className="comparison-chart">
                                <ResponsiveContainer width="100%" height={440}>
                                    <BarChart
                                        data={chartData}
                                        margin={{
                                            top: 20,
                                            right: 20,
                                            left: 0,
                                            bottom: 50,
                                        }}
                                        >
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="name"
                                            tick={false}
                                            axisLine={true}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            allowDecimals={false}
                                            domain={[0, yAxisMaximums[selectedStatistic]]}
                                        />
                                        <Tooltip />
                                        <Bar
                                            dataKey="value"
                                            name={statisticLabel}
                                            fill="#9c891c"
                                            radius={[6, 6, 0, 0]}
                                            barSize={80}
                                        >
                                            <LabelList
                                                dataKey="value"
                                                position="top"
                                            />
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                                
                                <div className="player-row">
                                    <div className="player-card">
                                        <img src="/mcdavid.png"/>
                                        <span>Connor McDavid</span>
                                    </div>

                                    <div className="player-card">
                                        <img src="/mackinnon.png"/>
                                        <span>Nathan MacKinnon</span>
                                    </div>

                                    <div className="player-card">
                                        <img src="/kucherov.png"/>
                                        <span>Nikita Kucherov</span>
                                    </div>

                                    <div className="player-card">
                                        <img src="/suzuki.png"/>
                                        <span>Nick Suzuki</span>
                                    </div>

                                    <div className="player-card">
                                        <img src="/marner.png"/>
                                        <span>Mitch Marner</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
}

export default ComparisonChart;