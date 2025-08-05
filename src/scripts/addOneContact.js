import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

export const addOneContact = async () => {
  const contacts = await readContacts();
  const newContact = createFakeContact();
  contacts.push(newContact);
  await writeContacts(contacts);
};

// Komut satırından çalıştırma kontrolü
if (__filename === process.argv[1]) {
  addOneContact()
    .then(() => console.log('1 kişi eklendi.'))
    .catch(console.error);
}
