import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { JerseyViewer } from "./components/JerseyViewer";
import { IPL_TEAMS } from "./data/teams";
import type { IPLTeam } from "./types/jersey";

const DEFAULT_TEAM = IPL_TEAMS[0];

function TeamButton({
  team,
  isSelected,
  onClick,
}: {
  team: IPLTeam;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      data-ocid={`team.${team.id}.button`}
      className="relative flex flex-col items-center justify-center gap-1 rounded-xl p-2 transition-all duration-200 cursor-pointer"
      style={{
        background: isSelected
          ? `linear-gradient(135deg, ${team.primary}ee, ${team.primary}aa)`
          : "rgba(255,255,255,0.04)",
        border: isSelected
          ? `2px solid ${team.accent}`
          : "2px solid rgba(255,255,255,0.08)",
        boxShadow: isSelected
          ? `0 0 16px ${team.accent}40, inset 0 1px 0 rgba(255,255,255,0.1)`
          : "none",
      }}
    >
      {/* Team color dot */}
      <div
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black tracking-tight"
        style={{
          background: `linear-gradient(135deg, ${team.primary}, ${team.accent})`,
          color: team.text,
          fontSize: "9px",
          border: `1px solid ${team.accent}80`,
        }}
      >
        {team.abbr}
      </div>
      <span
        className="text-center leading-none font-medium"
        style={{
          fontSize: "9px",
          color: isSelected ? team.accent : "rgba(255,255,255,0.5)",
          letterSpacing: "0.02em",
        }}
      >
        {team.abbr}
      </span>
    </motion.button>
  );
}

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState<IPLTeam>(DEFAULT_TEAM);
  const [playerName, setPlayerName] = useState("VIRAT");
  const [playerNumber, setPlayerNumber] = useState("18");

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#0f1114" }}
    >
      {/* Header */}
      <header
        className="w-full px-5 py-3 flex items-center justify-between z-30 relative"
        style={{
          background: "rgba(15,17,20,0.95)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
            style={{
              background: `linear-gradient(135deg, ${selectedTeam.primary}, ${selectedTeam.accent})`,
              color: selectedTeam.text,
              transition: "background 0.4s ease",
            }}
          >
            &#9670;
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest text-white uppercase">
              IPL Jersey Designer 3D
            </h1>
            <p
              className="text-xs"
              style={{
                color: "rgba(166,175,187,0.6)",
                letterSpacing: "0.05em",
              }}
            >
              Interactive Jersey Customizer
            </p>
          </div>
        </div>
        {/* Active team badge */}
        <div
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{
            background: `${selectedTeam.primary}33`,
            border: `1px solid ${selectedTeam.accent}60`,
            color: selectedTeam.accent,
            transition: "all 0.4s ease",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: selectedTeam.accent }}
          />
          {selectedTeam.name}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 lg:p-5 max-w-[1400px] w-full mx-auto">
        {/* Left: Controls */}
        <aside className="w-full lg:w-[340px] flex-shrink-0 flex flex-col gap-4">
          {/* Team Selection */}
          <div
            className="rounded-2xl p-4"
            style={{
              background: "linear-gradient(145deg, #232a33, #1b2129)",
              border: "1px solid #323a44",
              boxShadow:
                "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: "#a6afbb" }}
            >
              Select Your Team
            </p>
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: "repeat(5, 1fr)" }}
              data-ocid="team.list"
            >
              {IPL_TEAMS.map((team) => (
                <TeamButton
                  key={team.id}
                  team={team}
                  isSelected={selectedTeam.id === team.id}
                  onClick={() => setSelectedTeam(team)}
                />
              ))}
            </div>
          </div>

          {/* Player Customization */}
          <div
            className="rounded-2xl p-4 flex flex-col gap-4"
            style={{
              background: "linear-gradient(145deg, #232a33, #1b2129)",
              border: "1px solid #323a44",
              boxShadow:
                "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "#a6afbb" }}
            >
              Customize Player
            </p>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="player-name"
                className="text-xs"
                style={{ color: "#a6afbb", letterSpacing: "0.05em" }}
              >
                Player Name
              </Label>
              <Input
                id="player-name"
                data-ocid="player.name.input"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter player name"
                maxLength={16}
                className="h-9 text-sm bg-transparent border-0 rounded-lg text-white placeholder:text-white/25 focus-visible:ring-1"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  color: "#f2f4f7",
                }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="player-number"
                className="text-xs"
                style={{ color: "#a6afbb", letterSpacing: "0.05em" }}
              >
                Player Number
              </Label>
              <Input
                id="player-number"
                data-ocid="player.number.input"
                value={playerNumber}
                onChange={(e) =>
                  setPlayerNumber(e.target.value.replace(/[^0-9]/g, ""))
                }
                placeholder="0–99"
                maxLength={2}
                type="text"
                inputMode="numeric"
                className="h-9 text-sm bg-transparent border-0 rounded-lg text-white placeholder:text-white/25 focus-visible:ring-1"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  color: "#f2f4f7",
                }}
              />
            </div>

            {/* Color swatches */}
            <div className="flex flex-col gap-2">
              <p
                className="text-xs"
                style={{ color: "#a6afbb", letterSpacing: "0.05em" }}
              >
                Team Colors
              </p>
              <div className="flex gap-2 items-center">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-lg shadow-lg"
                    style={{
                      background: selectedTeam.primary,
                      border: "1px solid rgba(255,255,255,0.15)",
                    }}
                    title="Primary"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs text-white/40">Primary</span>
                    <span className="text-xs font-mono text-white/70">
                      {selectedTeam.primary}
                    </span>
                  </div>
                </div>
                <div className="w-px h-8 bg-white/10 mx-1" />
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-lg shadow-lg"
                    style={{
                      background: selectedTeam.accent,
                      border: "1px solid rgba(255,255,255,0.15)",
                    }}
                    title="Accent"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs text-white/40">Accent</span>
                    <span className="text-xs font-mono text-white/70">
                      {selectedTeam.accent}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customization feature tiles */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: "✏️", label: "Jersey Text", desc: "Name & number" },
              { icon: "🔢", label: "Number Style", desc: "Font & size" },
              { icon: "🔤", label: "Fonts", desc: "Typography" },
              { icon: "🏏", label: "Sleeve Logo", desc: "Team crest" },
            ].map((tile) => (
              <div
                key={tile.label}
                className="rounded-xl p-3 flex items-start gap-2.5 cursor-pointer transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: "linear-gradient(145deg, #232a33, #1b2129)",
                  border: "1px solid #323a44",
                }}
              >
                <span className="text-lg leading-none mt-0.5">{tile.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-white/90">
                    {tile.label}
                  </p>
                  <p className="text-xs text-white/40">{tile.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right: 3D Viewer */}
        <div className="flex-1 min-h-[400px] lg:min-h-0">
          <div
            className="w-full h-full min-h-[400px] lg:min-h-[600px] rounded-2xl relative overflow-hidden"
            style={{
              background: "linear-gradient(145deg, #232a33, #1b2129)",
              border: "1px solid #323a44",
              boxShadow:
                "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
            data-ocid="jersey.canvas_target"
          >
            {/* Team name overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTeam.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 left-5 z-20 pointer-events-none"
              >
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{
                    color: selectedTeam.accent,
                    textShadow: `0 0 20px ${selectedTeam.accent}80`,
                  }}
                >
                  {selectedTeam.name}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "rgba(166,175,187,0.5)" }}
                >
                  {playerName
                    ? `#${playerNumber} ${playerName}`
                    : "Customize your jersey"}
                </p>
              </motion.div>
            </AnimatePresence>

            <JerseyViewer
              team={selectedTeam}
              playerName={playerName}
              playerNumber={playerNumber}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="text-center py-4 px-4 text-xs"
        style={{
          color: "rgba(166,175,187,0.4)",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        &copy; {new Date().getFullYear()} IPL Jersey Designer &middot; Built
        with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white/60 transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
