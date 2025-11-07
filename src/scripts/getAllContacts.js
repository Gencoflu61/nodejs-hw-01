import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  try {
    const contacts = await readContacts();
    return contacts;
  } catch (error) {
    console.error('Error getting contacts:', error);
    return [];
  }
};

const contacts = await getAllContacts();
console.log('All contacts:', contacts);