// Mock OpenAI service for testing
class MockAIService {
  async generateContent(prompt, businessData) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // Mock content generation with placeholder replacement
    let content = prompt;
    Object.keys(businessData).forEach(key => {
      const placeholder = `{{${key.toUpperCase()}}}`;
      content = content.replace(
        new RegExp(placeholder, 'g'),
        businessData[key]
      );
    });

    // Add some AI-generated flavor
    content += `\n\nThis content was generated using AI technology to help ${businessData.BUSINESS_NAME} reach more customers in ${businessData.CITY}, ${businessData.STATE}.`;

    return {
      content,
      wordCount: content.split(' ').length,
      seoScore: Math.floor(Math.random() * 40) + 60, // 60-100
    };
  }
}

module.exports = new MockAIService();
