import test from 'node:test'
import assert from 'node:assert/strict'
import { analyzeMessage } from './rules.js'

test('detects English KYC and account block threat with suspicious URL', () => {
  const res = analyzeMessage('Dear customer, your bank KYC is expired. Account will be blocked within 24 hours. Click http://bit.ly/kyc-now')
  assert.equal(res.verdict, 'likely_scam')
  assert.ok(res.findings.some((f) => f.id === 'kyc_account_block'))
  assert.ok(res.findings.some((f) => f.id === 'suspicious_urls_contacts'))
  assert.ok(res.highlights.length >= 2)
})

test('detects Hindi OTP/PIN and collect request scams', () => {
  const res = analyzeMessage('पैसे पाने के लिए अपना UPI PIN डालें और कलेक्ट रिक्वेस्ट स्वीकार करें, OTP किसी को न बताएं।')
  assert.equal(res.verdict, 'likely_scam')
  assert.ok(res.findings.some((f) => f.id === 'otp_pin_password'))
  assert.ok(res.findings.some((f) => f.id === 'collect_or_send_to_receive'))
})

test('detects electricity disconnection threat in Hindi and English', () => {
  const enRes = analyzeMessage('Your electricity bill is unpaid. Power will be disconnected tonight at 9:30 PM. Call officer 9876543210.')
  assert.equal(enRes.verdict, 'likely_scam')
  assert.ok(enRes.findings.some((f) => f.id === 'electricity_disconnection'))

  const hiRes = analyzeMessage('आपका बिजली बिल बकाया है। आज रात बिजली काट दी जाएगी। इस नंबर पर कॉल करें 9876543210।')
  assert.equal(hiRes.verdict, 'likely_scam')
  assert.ok(hiRes.findings.some((f) => f.id === 'electricity_disconnection'))
})

test('detects fake cashback/lottery and family emergency requests', () => {
  const lottery = analyzeMessage('Congratulations! You won a KBC lottery cashback of Rs 50000. Claim your reward now!')
  assert.equal(lottery.verdict, 'likely_scam')
  assert.ok(lottery.findings.some((f) => f.id === 'fake_cashback_lottery'))

  const family = analyzeMessage('पापा मेरा फोन टूट गया है, नए नंबर से मैसेज कर रहा हूँ। अस्पताल में हूँ तुरंत पैसे भेज दो।')
  assert.equal(family.verdict, 'likely_scam')
  assert.ok(family.findings.some((f) => f.id === 'family_emergency'))
})

test('returns be_careful for moderate standalone suspicion', () => {
  const res = analyzeMessage('Please check this link http://example.com/offer')
  assert.equal(res.verdict, 'be_careful')
})

test('returns no_obvious_red_flags for benign messages in EN and HI', () => {
  const enSafe = analyzeMessage('Hello! Are we meeting tomorrow evening at 5 PM for tea?')
  assert.equal(enSafe.verdict, 'no_obvious_red_flags')
  assert.equal(enSafe.findings.length, 0)

  const hiSafe = analyzeMessage('नमस्ते! आप घर सुरक्षित पहुँच गए न? कल शाम को मिलते हैं।')
  assert.equal(hiSafe.verdict, 'no_obvious_red_flags')
  assert.equal(hiSafe.findings.length, 0)
})

test('produces sorted non-overlapping highlight spans', () => {
  const text = 'Urgent: Your KYC is expired and account will be blocked today. Share OTP at http://bit.ly/abc immediately!'
  const res = analyzeMessage(text)
  for (let i = 1; i < res.highlights.length; i += 1) {
    assert.ok(res.highlights[i].start >= res.highlights[i - 1].end)
  }
})
