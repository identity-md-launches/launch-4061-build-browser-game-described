// Nerve: what the player earns by cutting it fine. Close passes, blows nobody
// saw coming and a run along the top of the gas fill the charge and grow the
// chain. The charge is spent on the pulse or on jump-starting a generator, and
// one hit breaks the chain.

/** What a pulse or a jump-start takes out of the charge. */
export const PULSE_COST = 0.5;
const CHAIN_SECONDS = 8;
const CHAIN_TOP = 5;

export class Nerve {
  /** 0 to 1. */
  charge = 0;
  /** Points are multiplied by this, 1 to 5. */
  chain = 1;
  best = 1;
  private left = 0;

  reset(charge: number): void {
    this.charge = charge;
    this.chain = 1;
    this.best = 1;
    this.left = 0;
  }

  /** Charge alone, for things that come in a stream. Keeps the chain alive. */
  trickle(amount: number): void {
    this.charge = Math.min(1, this.charge + amount);
    if (this.chain > 1) this.left = Math.max(this.left, 2);
  }

  /** One bold thing done. */
  earn(amount: number): void {
    this.charge = Math.min(1, this.charge + amount);
    this.chain = Math.min(CHAIN_TOP, this.chain + 1);
    this.best = Math.max(this.best, this.chain);
    this.left = CHAIN_SECONDS;
  }

  spend(): boolean {
    if (this.charge < PULSE_COST) return false;
    this.charge -= PULSE_COST;
    return true;
  }

  broken(): void { this.chain = 1; this.left = 0; }

  /** Share of the chain's time that is left. */
  get fuse(): number { return this.chain > 1 ? this.left / CHAIN_SECONDS : 0; }

  update(dt: number): void {
    if (this.chain <= 1) return;
    this.left -= dt;
    if (this.left <= 0) this.chain = 1;
  }
}
