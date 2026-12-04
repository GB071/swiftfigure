// Minimal types for the Workers runtime module used by worker/index.ts
// (the full set is in @cloudflare/workers-types, not installed).
declare module "cloudflare:email" {
  export class EmailMessage {
    constructor(from: string, to: string, raw: string);
    readonly from: string;
    readonly to: string;
  }
}
