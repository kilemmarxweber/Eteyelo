/** Erreur métier du live, renvoyée telle quelle au client avec son statut HTTP. */
export class OnlineLiveError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "OnlineLiveError";
    this.status = status;
  }
}
