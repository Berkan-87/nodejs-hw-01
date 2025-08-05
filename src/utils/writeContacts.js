import fs from 'fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const writeContacts = async (contacts) => {
  console.log('writeContacts çalıştı, yazılacak kişi sayısı:', contacts.length);
  await fs.writeFile(PATH_DB, JSON.stringify(contacts, null, 2));
  console.log('Dosyaya yazma tamamlandı.');
};


// Test için (isteğe bağlı):
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] === __filename) {
  writeContacts([
    {
      id: '1234',
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '123-456-7890',
      job: 'Developer',
    },
  ])
    .then(() => console.log('Yazma işlemi başarılı!'))
    .catch(console.error);
}
