import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// Bu fonksiyon belirli sayıda sahte kişi üretip veritabanına ekler
export const generateContacts = async (count = 5) => {
  const existingContacts = await readContacts();

  const newContacts = Array.from({ length: count }, () => createFakeContact());

  const updatedContacts = [...existingContacts, ...newContacts];

  await writeContacts(updatedContacts);
};

// Komut satırından çalıştırma kontrolü
if (__filename === process.argv[1]) {
  const count = parseInt(process.argv[2]) || 5;
  generateContacts(count)
    .then(() => console.log(`${count} kişi eklendi.`))
    .catch(console.error);
}
