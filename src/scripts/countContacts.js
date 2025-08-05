import { readContacts } from '../utils/readContacts.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

export const countContacts = async () => {
  const contacts = await readContacts();
  console.log(`Toplam kişi sayısı: ${contacts.length}`);
  return contacts.length;
};

if (__filename === process.argv[1]) {
  countContacts()
    .catch(console.error);
}
