import { writeContacts } from '../utils/writeContacts.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

export const removeAllContacts = async () => {
  await writeContacts([]);
  console.log('Tüm kişiler silindi.');
};

if (__filename === process.argv[1]) {
  removeAllContacts()
    .catch(console.error);
}
