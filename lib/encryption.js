import crypto from 'crypto';

const algorithm = 'aes-256-cbc';
const secretKey = process.env.SECRET_KEY || 'my_super_secret_32_characters_key'; // دقیقاً ۳۲ کاراکتر
const iv = crypto.randomBytes(16); // یا ثابت باشه اگر بخوای همیشه قابل رمزگشایی باشه

export function encrypt(text) {
  const cipher = crypto.createCipheriv(algorithm, Buffer.from(secretKey), iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const ivHex = iv.toString('hex');
  return ivHex + ':' + encrypted;
}

export function decrypt(encrypted) {
  const [ivHex, encryptedText] = encrypted.split(':');
  const ivBuffer = Buffer.from(ivHex, 'hex');
  const decipher = crypto.createDecipheriv(algorithm, Buffer.from(secretKey), ivBuffer);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
