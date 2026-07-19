import { useTranslation } from "react-i18next";
import { useState } from "react";
import playerStats from "../data/playerStats";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

function TrendChart() {
  const [selectedPlayer, setSelectedPlayer] = useState("mcdavid");
  const [selectedStatistic, setSelectedStatistic] = useState("points");

  const { t } = useTranslation();
  const statisticLabel = t(`trend.${selectedStatistic}`);

  const player = playerStats.find(
    (currentPlayer) => currentPlayer.id === selectedPlayer
  );

  const chartData = Object.entries(player.seasons).map(
    ([season, statistics]) => ({
      season: season.replace("-", "–"),
      value: statistics[selectedStatistic],
    })
  );

  const yAxisMaximums = {
    goals: 65,
    assists: 110,
    points: 160,
  };

  return (
    <section className="trend-section">
        <div className="container">
            <h2 className="section-title">
                {t("trend.sectionTitle")}
            </h2>

            <p className="section-description">
                {t("trend.description")}
            </p>

                <div className="trend-card">
                    <div className="row g-4">
                        <div className="col-12 col-lg-4">
                            <div className="trend-controls">

                                <fieldset className="filter-group">
                                    <legend>{t("trend.player")}</legend>

                                    <div className="radio-options">
                                        {playerStats.map((currentPlayer) => (
                                        <label key={currentPlayer.id}>
                                            <input
                                                type="radio"
                                                name="trend-player"
                                                value={currentPlayer.id}
                                                checked={selectedPlayer === currentPlayer.id}
                                                onChange={(event) => setSelectedPlayer(event.target.value)}
                                            />
                                            <span>{currentPlayer.name}</span>
                                        </label>
                                        ))}
                                    </div>
                                </fieldset>

                                <fieldset className="filter-group">
                                    <legend>{t("trend.statistic")}</legend>

                                    <div className="radio-options">
                                        <label>
                                            <input
                                                type="radio"
                                                name="trend-statistic"
                                                value="goals"
                                                checked={selectedStatistic === "goals"}
                                                onChange={(event) => setSelectedStatistic(event.target.value)}
                                            />
                                            <span>{t("trend.goals")}</span>
                                        </label>

                                        <label>
                                            <input
                                                type="radio"
                                                name="trend-statistic"
                                                value="assists"
                                                checked={selectedStatistic === "assists"}
                                                onChange={(event) =>setSelectedStatistic(event.target.value)}
                                            />
                                            <span>{t("trend.assists")}</span>
                                        </label>

                                        <label>
                                            <input
                                                type="radio"
                                                name="trend-statistic"
                                                value="points"
                                                checked={selectedStatistic === "points"}
                                                onChange={(event) => setSelectedStatistic(event.target.value)}
                                            />
                                            <span>{t("trend.points")}</span>
                                        </label>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div className="col-12 col-lg-8">
                            <div className="trend-chart-area">
                               <h3>
                                    {t("trend.title", {
                                        player: player.name,
                                        statistic: statisticLabel,
                                    })}
                                </h3>

                                <div className="trend-chart">
                                    <ResponsiveContainer width="100%" height={440}>
                                        <LineChart
                                            data={chartData}
                                            margin={{
                                                top: 0,
                                                right: 30,
                                                left: 0,
                                                bottom: 60,
                                            }}
                                            >
                                            <CartesianGrid strokeDasharray="3 3" />

                                            <XAxis
                                                dataKey="season"
                                                interval={0}
                                                tick={{fontSize: 16}}
                                                tickMargin={15}
                                                height={50}
                                                padding={{ left: 35, right: 35}}
                                            />

                                            <YAxis
                                                allowDecimals={false}
                                                domain={[0, yAxisMaximums[selectedStatistic]]}
                                            />

                                            <Tooltip
                                                formatter={(value) => [value, statisticLabel]}
                                            />

                                            <Line
                                                type="monotone"
                                                dataKey="value"
                                                name={statisticLabel}
                                                stroke="#b38f00"
                                                strokeWidth={5}
                                                dot={{
                                                r: 6,
                                                fill: "#e63946",
                                                stroke: "#ffffff",
                                                strokeWidth: 2,
                                                }}
                                                activeDot={{ r: 8 }}
                                            >
                                                <LabelList
                                                    dataKey="value"
                                                    position="bottom"
                                                    offset={10}
                                                />
                                            </Line>
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="trend-player-display">
                                    <img
                                        src={player.image}
                                        className="trend-player-headshot"
                                    />
                                        <span>{player.name}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
  );
}

export default TrendChart;