import { writeContacts } from '../utils/writeContacts.js';

const testContacts = [
  {
    id: '9999',
    fullName: 'Yeni Test Kullanıcısı',
    email: 'newtest@example.com',
    phone: '555-555-5555',
    job: 'Tester',
  },
];

writeContacts(testContacts)
  .then(() => console.log('Test için yazma işlemi tamamlandı!'))
  .catch(console.error);
