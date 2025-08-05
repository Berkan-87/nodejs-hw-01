import { readContacts } from '../utils/readContacts.js';

const getAllContacts = async () => {
  try {
    const contacts = await readContacts();
    console.log('Contacts:', contacts);
  } catch (error) {
    console.error('Error:', error);
  }
};

getAllContacts();
