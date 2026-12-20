// Authoritative server-side scenario catalog for path validation and scoring.
// Mirrors src/features/learning/data/scamScenarios.js without UI/copy dependencies.
export const SCENARIO_CATALOG = {
  kyc: {
    id: 'kyc',
    startQuestion: 'message',
    questions: {
      message: {
        check: { safe: true, next: 'official-check' },
        tap: { safe: false, next: 'link-warning' },
        reply: { safe: false, next: 'link-warning' },
      },
      'official-check': {
        'stay-official': { safe: true, next: null },
        'open-anyway': { safe: false, next: null },
      },
      'link-warning': {
        'close-call': { safe: true, next: null },
        'enter-otp': { safe: false, next: null },
      },
    },
  },
  collect: {
    id: 'collect',
    startQuestion: 'request',
    questions: {
      request: {
        decline: { safe: true, next: 'declined-request' },
        approve: { safe: false, next: 'pin-screen' },
        'share-pin': { safe: false, next: 'pin-screen' },
      },
      'declined-request': {
        'keep-declined': { safe: true, next: null },
        'accept-again': { safe: false, next: null },
      },
      'pin-screen': {
        cancel: { safe: true, next: null },
        'enter-pin': { safe: false, next: null },
      },
    },
  },
  cashback: {
    id: 'cashback',
    startQuestion: 'reward',
    questions: {
      reward: {
        'check-app': { safe: true, next: 'official-offer' },
        scan: { safe: false, next: 'qr-payment' },
        pin: { safe: false, next: 'qr-payment' },
      },
      'official-offer': {
        'leave-offer': { safe: true, next: null },
        'reply-offer': { safe: false, next: null },
      },
      'qr-payment': {
        'stop-payment': { safe: true, next: null },
        'approve-payment': { safe: false, next: null },
      },
    },
  },
  'screen-share': {
    id: 'screen-share',
    startQuestion: 'caller',
    questions: {
      caller: {
        'hang-up': { safe: true, next: 'safe-followup' },
        install: { safe: false, next: 'access-followup' },
        'share-code': { safe: false, next: 'access-followup' },
      },
      'safe-followup': {
        'refuse-otp': { safe: true, next: null },
        'read-otp': { safe: false, next: null },
      },
      'access-followup': {
        'deny-access': { safe: true, next: null },
        'allow-access': { safe: false, next: null },
      },
    },
  },
  'fake-support': {
    id: 'fake-support',
    startQuestion: 'number',
    questions: {
      number: {
        'official-number': { safe: true, next: 'official-support' },
        'search-number': { safe: false, next: 'fake-agent' },
        'ask-online': { safe: false, next: 'fake-agent' },
      },
      'official-support': {
        'refuse-pin': { safe: true, next: null },
        'give-pin': { safe: false, next: null },
      },
      'fake-agent': {
        'end-fake-call': { safe: true, next: null },
        'share-fake-otp': { safe: false, next: null },
      },
    },
  },
  'utility-warning': {
    id: 'utility-warning',
    startQuestion: 'bill-message',
    questions: {
      'bill-message': {
        'check-bill': { safe: true, next: 'real-bill' },
        'pay-caller': { safe: false, next: 'payment-link' },
        'call-number': { safe: false, next: 'payment-link' },
      },
      'real-bill': {
        'ignore-threat': { safe: true, next: null },
        'still-pay': { safe: false, next: null },
      },
      'payment-link': {
        'close-link': { safe: true, next: null },
        'enter-pin-bill': { safe: false, next: null },
      },
    },
  },
  'family-emergency': {
    id: 'family-emergency',
    startQuestion: 'urgent-call',
    questions: {
      'urgent-call': {
        'known-number': { safe: true, next: 'relative-check' },
        'send-fast': { safe: false, next: 'new-number' },
        'call-new': { safe: false, next: 'new-number' },
      },
      'relative-check': {
        'check-family': { safe: true, next: null },
        'send-anyway': { safe: false, next: null },
      },
      'new-number': {
        'pause-verify': { safe: true, next: null },
        'send-secret': { safe: false, next: null },
      },
    },
  },
  'fake-donation': {
    id: 'fake-donation',
    startQuestion: 'donation',
    questions: {
      donation: {
        'verify-charity': { safe: true, next: 'verified-org' },
        'scan-qr': { safe: false, next: 'payment-check' },
        'click-donate': { safe: false, next: 'payment-check' },
      },
      'verified-org': {
        'check-recipient': { safe: true, next: null },
        'confirm-blind': { safe: false, next: null },
      },
      'payment-check': {
        'cancel-donation': { safe: true, next: null },
        'pay-unknown': { safe: false, next: null },
      },
    },
  },
}

export const SCENARIO_IDS = Object.keys(SCENARIO_CATALOG)
