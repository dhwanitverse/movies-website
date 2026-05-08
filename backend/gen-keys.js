const crypto = require('crypto');
const fs = require('fs');
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
});
const envContent = `JWT_ACCESS_PRIVATE_KEY="${privateKey.replace(/\n/g, '\\n')}"
JWT_ACCESS_PUBLIC_KEY="${publicKey.replace(/\n/g, '\\n')}"
JWT_REFRESH_PRIVATE_KEY="${privateKey.replace(/\n/g, '\\n')}"
JWT_REFRESH_PUBLIC_KEY="${publicKey.replace(/\n/g, '\\n')}"
`;
fs.writeFileSync('.env', envContent);
console.log('Keys generated successfully');
