/**
 * Logger — structured console logging for API requests and responses.
 *
 * In production, this would write to a log file or ship to Splunk / CloudWatch.
 * The pattern here makes it easy to swap the destination without changing callers.
 */
export class Logger {
  private readonly context: string;

  constructor(context: string) {
    this.context = context;
  }

  private ts(): string {
    return new Date().toISOString();
  }

  request(method: string, url: string, body?: unknown, params?: unknown): void {
    console.log(`[${this.ts()}] [${this.context}] ➜  ${method} ${url}`);
    if (params) console.log(`  params: ${JSON.stringify(params)}`);
    if (body)   console.log(`  body:   ${JSON.stringify(body).slice(0, 300)}`);
  }

  response(status: number, url: string): void {
    const icon = status < 300 ? '✅' : status < 500 ? '⚠️ ' : '❌';
    console.log(`[${this.ts()}] [${this.context}] ${icon} ${status} ← ${url}`);
  }

  info(msg: string): void {
    console.log(`[${this.ts()}] [${this.context}] ℹ️  ${msg}`);
  }

  warn(msg: string): void {
    console.warn(`[${this.ts()}] [${this.context}] ⚠️  ${msg}`);
  }

  error(msg: string, err?: unknown): void {
    console.error(`[${this.ts()}] [${this.context}] ❌ ${msg}`, err ?? '');
  }
}
