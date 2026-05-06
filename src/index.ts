import express from 'express';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const SECRET = process.env.SIGNATURE_SECRET || 'your_signature_secret';
const ALGORITHM = process.env.SIGNATURE_ALGORITHM || 'sha256';
const PORT = process.env.PORT || 3001;

app.post('/sign', (req, res) => {
  const payload = JSON.stringify(req.body);
  console.log(payload)

  const signature = crypto
    .createHmac(ALGORITHM, SECRET)
    .update(payload)
    .digest('hex');

  res.json({ signature });
});

app.post('/verify', (req, res) => {
  const { payload, signature } = req.body;
  let isValid = false;
  const expectedSignature = crypto
    .createHmac(ALGORITHM, SECRET)
    .update(JSON.stringify(payload))
    .digest('hex');

  const receivedBuffer = Buffer.from(signature, 'hex');
  const expectedBuffer = Buffer.from(expectedSignature, 'hex');


  if (receivedBuffer.length === expectedBuffer.length) {
    isValid = crypto.timingSafeEqual(receivedBuffer, expectedBuffer);
  } 

  res.json({ valid: isValid });
});

app.listen(PORT, () => {
  console.log(`Signature service running on port ${PORT}`);
});