import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

export const removeLastContact = async () => {
  const contacts = await readContacts();
  if (contacts.length === 0) {
    console.log('Silinecek kişi yok.');
    return;
  }
  contacts.pop();
  await writeContacts(contacts);
  console.log('Son kişi silindi.');
};

if (__filename === process.argv[1]) {
  removeLastContact()
    .catch(console.error);
}
