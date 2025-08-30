const spamKeywords = {
  high: [
    'free', 'urgent', 'limited time', 'act now', 'click here', 'buy now',
    'guaranteed', 'no obligation', 'risk free', 'cash', 'money back',
    'winner', 'congratulations', 'selected', 'exclusive', 'special offer',
    'discount', 'save', 'deal', 'promotion', 'sale', 'cheap', 'lowest price',
    'amazing', 'incredible', 'unbelievable', 'miracle', 'breakthrough',
    'secret', 'hidden', 'confidential', 'urgent response', 'immediate',
    'expires', 'deadline', 'hurry', 'last chance', 'final notice'
  ],
  medium: [
    'offer', 'bonus', 'gift', 'reward', 'prize', 'win', 'earn',
    'opportunity', 'chance', 'limited', 'exclusive access', 'member',
    'join', 'subscribe', 'register', 'sign up', 'download',
    'trial', 'demo', 'sample', 'preview', 'new', 'latest',
    'update', 'announcement', 'news', 'alert', 'notification'
  ],
  low: [
    'hello', 'hi', 'greetings', 'welcome', 'thank you', 'thanks',
    'please', 'kindly', 'regarding', 'about', 'concerning',
    'meeting', 'appointment', 'schedule', 'calendar', 'reminder',
    'invoice', 'receipt', 'order', 'confirmation', 'delivery'
  ]
};

const spamPatterns = [
  { pattern: /[!]{2,}/g, weight: 15, description: 'Multiple exclamation marks' },
  { pattern: /[A-Z]{5,}/g, weight: 10, description: 'Excessive capitalization' },
  { pattern: /\$\d+/g, weight: 8, description: 'Dollar amounts' },
  { pattern: /%/g, weight: 5, description: 'Percentage symbols' },
  { pattern: /\b\d+%\s*(off|discount)/gi, weight: 12, description: 'Percentage discounts' },
  { pattern: /\b(re:|fwd:)/gi, weight: -5, description: 'Reply/Forward indicators (good)' }
];

export const analyzeSpamScore = async (subjectLine) => {
  if (!subjectLine || subjectLine.trim() === '') {
    return {
      score: 0,
      risk: 'low',
      triggers: [],
      suggestions: ['Enter a subject line to analyze']
    };
  }

  let score = 0;
  const triggers = [];
  const suggestions = [];
  const lowerSubject = subjectLine.toLowerCase();

  // Check for spam keywords
  spamKeywords.high.forEach(keyword => {
    if (lowerSubject.includes(keyword)) {
      score += 20;
      triggers.push(`High-risk keyword: "${keyword}"`);
    }
  });

  spamKeywords.medium.forEach(keyword => {
    if (lowerSubject.includes(keyword)) {
      score += 10;
      triggers.push(`Medium-risk keyword: "${keyword}"`);
    }
  });

  spamKeywords.low.forEach(keyword => {
    if (lowerSubject.includes(keyword)) {
      score -= 5;
    }
  });

  // Check for spam patterns
  spamPatterns.forEach(({ pattern, weight, description }) => {
    const matches = subjectLine.match(pattern);
    if (matches) {
      score += weight * matches.length;
      if (weight > 0) {
        triggers.push(description);
      }
    }
  });

  // Length penalties
  if (subjectLine.length > 100) {
    score += 15;
    triggers.push('Subject line too long');
  }

  if (subjectLine.length < 10) {
    score += 10;
    triggers.push('Subject line too short');
  }

  // Ensure score is within bounds
  score = Math.max(0, Math.min(100, score));

  // Determine risk level
  let risk;
  if (score <= 30) {
    risk = 'low';
  } else if (score <= 70) {
    risk = 'medium';
  } else {
    risk = 'high';
  }

  // Generate suggestions
  if (score > 50) {
    suggestions.push('Remove promotional language and urgent calls-to-action');
    suggestions.push('Use more natural, conversational tone');
  }
  
  if (triggers.some(t => t.includes('exclamation'))) {
    suggestions.push('Limit exclamation marks to one or remove entirely');
  }
  
  if (triggers.some(t => t.includes('capitalization'))) {
    suggestions.push('Use proper sentence case instead of all caps');
  }
  
  if (subjectLine.length > 60) {
    suggestions.push('Shorten subject line for better mobile display');
  }
  
  if (score <= 30) {
    suggestions.push('Great job! Your subject line has low spam risk');
  }

  // Simulate API delay for realistic feel
  await new Promise(resolve => setTimeout(resolve, 800));

  return {
    score: Math.round(score),
    risk,
    triggers,
    suggestions
  };
};