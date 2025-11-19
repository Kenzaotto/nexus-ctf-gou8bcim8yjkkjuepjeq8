import type { Challenge } from './types';
export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'base64-basics',
    title: 'Base64 Basics',
    description: 'This string seems to be encoded. Can you decode it?\n\nbmV4dXN7YjQ1MzY0X2lzX2MwMGx9',
    category: 'Cryptography',
    points: 50,
    flag: 'nexus{b45364_is_c00l}',
  },
  {
    id: 'address-inspector',
    title: 'Address Inspector',
    description: 'An operative intercepted a transaction to this address: `0x742d35Cc6634C0532925a3b844Bc454e4438f44e`. What type of blockchain is this address most commonly associated with?',
    category: 'Forensics',
    points: 100,
    flag: 'nexus{ethereum}',
  },
];