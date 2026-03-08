const Sentiment = require('sentiment');

const sentiment = new Sentiment();

/**
 * Analyze sentiment of text
 * @param {string} text - Text to analyze
 * @returns {Object} Sentiment analysis result
 */
const analyzeSentiment = (text) => {
  try {
    const result = sentiment.analyze(text);
    
    
    let label = 'neutral';
    if (result.score > 1) {
      label = 'positive';
    } else if (result.score < -1) {
      label = 'negative';
    }

    return {
      score: result.score,
      comparative: result.comparative,
      label: label,
      tokens: result.tokens,
      positive: result.positive,
      negative: result.negative
    };
  } catch (error) {
    console.error('Sentiment analysis error:', error);
   
    return {
      score: 0,
      comparative: 0,
      label: 'neutral',
      tokens: [],
      positive: [],
      negative: []
    };
  }
};


const hasNegation = (text) => {
  const negationWords = ['not', 'no', 'never', 'neither', 'nobody', 'nothing', 'nowhere', 'hardly', 'barely', 'scarcely'];
  const lowerText = text.toLowerCase();
  return negationWords.some(word => lowerText.includes(word));
};

const enhancedSentimentAnalysis = (text, rating) => {
  let textSentiment = analyzeSentiment(text);
  
 
  if (hasNegation(text) && textSentiment.score > 0) {
    textSentiment.score = -Math.abs(textSentiment.score);
  }
  
 
  const ratingScore = (rating - 3) * 2; // Convert 1-5 scale to -4 to 4
  const enhancedScore = (textSentiment.score * 0.4) + (ratingScore * 0.6);
  
 
  let finalLabel = 'neutral';
  if (enhancedScore > 0.3) {
    finalLabel = 'positive';
  } else if (enhancedScore < -0.3) {
    finalLabel = 'negative';
  }
  
  return {
    ...textSentiment,
    score: enhancedScore,
    label: finalLabel,
    rating: rating
  };
};

module.exports = { analyzeSentiment, enhancedSentimentAnalysis };
