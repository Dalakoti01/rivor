import { Readable } from 'stream';

export function toNodeReadable(req) {
  const reader = req.body.getReader();

  return new Readable({
    async read() {
      const { done, value } = await reader.read();
      if (done) return this.push(null);
      this.push(value);
    },
  });
}
