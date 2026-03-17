export interface IPLTeam {
  id: string;
  name: string;
  abbr: string;
  primary: string;
  accent: string;
  text: string;
}

export interface JerseyConfig {
  team: IPLTeam;
  playerName: string;
  playerNumber: string;
}
