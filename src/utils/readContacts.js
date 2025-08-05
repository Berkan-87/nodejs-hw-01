import fs from 'fs/promises';
import { PATH_DB } from '../constants/contacts.js';
import path from 'path';
import { fileURLToPath } from 'url';

export const readContacts = async () => {
  const data = await fs.readFile(PATH_DB, 'utf-8');
  return JSON.parse(data);
};

// Test için çalıştırıldıysa:
const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] === __filename) {
  readContacts()
    .then(data => console.log('Contacts:', data))
    .catch(err => console.error('Error:', err));
}
