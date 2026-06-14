import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function readArticles() {
  const data = fs.readFileSync(path.join(__dirname, '../db/data.json'), 'utf8');
  return JSON.parse(data);
} 