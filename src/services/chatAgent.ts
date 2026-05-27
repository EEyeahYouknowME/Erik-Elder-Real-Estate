interface QualificationData {
  budget?: string;
  timeline?: string;
  neighborhoods?: string[];
  bedrooms?: number;
  propertyType?: string;
  lifestyle?: string[];
  hasChildren?: boolean;
  schoolImportance?: string;
}

interface AgentContext {
  conversationHistory: Array<{ sender: 'user' | 'agent'; message: string }>;
  qualificationData: QualificationData;
  leadStatus: 'browsing' | 'interested' | 'qualified' | 'contacted';
}

const SF_KNOWLEDGE = {
  neighborhoods: {
    luxury: ['Pacific Heights', 'Presidio Heights', 'Russian Hill', 'Marina'],
    family: ['Noe Valley', 'Cole Valley', 'Glen Park', 'Bernal Heights'],
    value: ['Outer Sunset', 'Outer Richmond', 'Excelsior', 'Bayview'],
    warm: ['Mission', 'Potrero Hill', 'Dogpatch', 'SOMA'],
    foggy: ['Sunset', 'Richmond', 'Parkside'],
    walkable: ['North Beach', 'Hayes Valley', 'Mission', 'Castro'],
  },
  schools: {
    topPublic: ['Clarendon', 'Rooftop', 'Alvarado', 'Grattan', 'West Portal'],
    topPrivate: ['Town School', 'Hamlin', 'Cathedral', 'Stuart Hall', 'Urban School', 'Sacred Heart'],
    highSchools: ['Lowell (top public)', 'SOTA (arts focus)', 'Ruth Asawa SOTA'],
  },
  microclimates: {
    fogBelt: 'Sunset and Richmond see the most fog, cooler temps, but great value',
    warmBelt: 'Mission, Potrero, Dogpatch are warmest and sunniest',
    moderate: 'Noe Valley, Cole Valley get morning fog but afternoon sun',
  },
  pricing: {
    highest: 'Pacific Heights ($1,500-2,000+/sqft), Russian Hill, Marina',
    value: 'Outer Sunset/Richmond ($800-1,100/sqft), Excelsior, Bayview',
    trending: 'Dogpatch, Potrero Hill seeing fastest appreciation',
  },
};

export class SFRealEstateAgent {
  private context: AgentContext;

  constructor(context: AgentContext) {
    this.context = context;
  }

  async generateResponse(userMessage: string): Promise<{
    response: string;
    updatedQualificationData: QualificationData;
    updatedLeadStatus: 'browsing' | 'interested' | 'qualified' | 'contacted';
    metadata: Record<string, any>;
  }> {
    const lowercaseMessage = userMessage.toLowerCase();

    const intent = this.detectIntent(lowercaseMessage);
    const qualification = this.extractQualificationData(lowercaseMessage);

    const updatedQualificationData = {
      ...this.context.qualificationData,
      ...qualification,
    };

    const updatedLeadStatus = this.assessLeadStatus(intent, updatedQualificationData);

    let response = '';

    switch (intent) {
      case 'schools':
        response = this.handleSchoolsQuery(lowercaseMessage, updatedQualificationData);
        break;
      case 'neighborhoods':
        response = this.handleNeighborhoodsQuery(lowercaseMessage, updatedQualificationData);
        break;
      case 'pricing':
        response = this.handlePricingQuery(lowercaseMessage, updatedQualificationData);
        break;
      case 'microclimate':
        response = this.handleMicroclimateQuery(lowercaseMessage);
        break;
      case 'family':
        response = this.handleFamilyQuery(lowercaseMessage);
        break;
      case 'buying':
        response = this.handleBuyingIntent(lowercaseMessage, updatedQualificationData);
        break;
      case 'greeting':
        response = this.handleGreeting();
        break;
      default:
        response = this.handleGeneralQuery(lowercaseMessage, updatedQualificationData);
    }

    return {
      response,
      updatedQualificationData,
      updatedLeadStatus,
      metadata: { intent, extractedData: qualification },
    };
  }

  private detectIntent(message: string): string {
    if (/(hello|hi|hey|good morning|good afternoon)/i.test(message)) return 'greeting';
    if (/(school|education|elementary|kindergarten|lowell)/i.test(message)) return 'schools';
    if (/(neighborhood|area|district|where should|best place)/i.test(message)) return 'neighborhoods';
    if (/(price|cost|expensive|affordable|budget|sqft|square foot)/i.test(message)) return 'pricing';
    if (/(weather|fog|sunny|warm|cold|climate)/i.test(message)) return 'microclimate';
    if (/(family|kids|children|playground|park)/i.test(message)) return 'family';
    if (/(buy|purchase|looking for|interested in|market|home)/i.test(message)) return 'buying';
    return 'general';
  }

  private extractQualificationData(message: string): Partial<QualificationData> {
    const data: Partial<QualificationData> = {};

    if (/\$?\d+[km]|\$\d{1,3}(,\d{3})*/.test(message)) {
      const match = message.match(/\$?(\d+)[km]|\$(\d{1,3}(?:,\d{3})*)/);
      if (match) data.budget = match[0];
    }

    if (/(bedroom|bed|br)/i.test(message)) {
      const match = message.match(/(\d+)\s*(?:bedroom|bed|br)/i);
      if (match) data.bedrooms = parseInt(match[1]);
    }

    if (/(children|kids|family)/i.test(message)) {
      data.hasChildren = true;
    }

    const neighborhoods = Object.values(SF_KNOWLEDGE.neighborhoods).flat();
    const mentionedNeighborhoods = neighborhoods.filter(n =>
      message.toLowerCase().includes(n.toLowerCase())
    );
    if (mentionedNeighborhoods.length > 0) {
      data.neighborhoods = mentionedNeighborhoods;
    }

    return data;
  }

  private assessLeadStatus(
    intent: string,
    qualData: QualificationData
  ): 'browsing' | 'interested' | 'qualified' | 'contacted' {
    const hasBasicInfo = !!(qualData.budget || qualData.neighborhoods?.length);
    const hasDetailedInfo = !!(qualData.budget && qualData.bedrooms && qualData.neighborhoods?.length);

    if (intent === 'buying' && hasDetailedInfo) return 'qualified';
    if (intent === 'buying' && hasBasicInfo) return 'interested';
    if (hasBasicInfo) return 'interested';
    return 'browsing';
  }

  private handleSchoolsQuery(message: string, qualData: QualificationData): string {
    let response = '**Top SF Schools:**\n\n';

    response += '**Public Elementary (SFUSD):**\n';
    SF_KNOWLEDGE.schools.topPublic.forEach(school => {
      response += `• ${school}\n`;
    });

    response += '\n**Private Schools:**\n';
    SF_KNOWLEDGE.schools.topPrivate.slice(0, 4).forEach(school => {
      response += `• ${school}\n`;
    });

    response += '\n**High Schools:**\n';
    SF_KNOWLEDGE.schools.highSchools.forEach(school => {
      response += `• ${school}\n`;
    });

    response += '\n*School-focused neighborhoods: Noe Valley, Cole Valley, and Glen Park are popular with families.*\n';

    if (!qualData.neighborhoods?.length && !qualData.hasChildren) {
      response += '\n**Are you looking for a home near specific schools, or exploring family-friendly areas?**';
    }

    return response;
  }

  private handleNeighborhoodsQuery(message: string, qualData: QualificationData): string {
    let response = '';

    if (/(family|kids|children)/i.test(message)) {
      response = '**Best Family Neighborhoods:**\n\n';
      SF_KNOWLEDGE.neighborhoods.family.forEach(n => {
        response += `• **${n}** - Great schools, parks, safe streets\n`;
      });
      response += '\n*These areas have top schools, playgrounds, and strong community vibes.*';
    } else if (/(warm|sunny|weather)/i.test(message)) {
      response = '**Warmest & Sunniest Neighborhoods:**\n\n';
      SF_KNOWLEDGE.neighborhoods.warm.forEach(n => {
        response += `• ${n}\n`;
      });
      response += '\n*These escape the fog and get 10-15°F warmer than western neighborhoods.*';
    } else if (/(budget|affordable|value)/i.test(message)) {
      response = '**Best Value Neighborhoods:**\n\n';
      SF_KNOWLEDGE.neighborhoods.value.forEach(n => {
        response += `• ${n}\n`;
      });
      response += '\n*Great for first-time buyers or those stretching their budget.*';
    } else {
      response = '**Popular SF Neighborhoods by Type:**\n\n';
      response += '**Luxury:** ' + SF_KNOWLEDGE.neighborhoods.luxury.join(', ') + '\n';
      response += '**Family-Friendly:** ' + SF_KNOWLEDGE.neighborhoods.family.join(', ') + '\n';
      response += '**Warm & Sunny:** ' + SF_KNOWLEDGE.neighborhoods.warm.join(', ') + '\n';
      response += '**Value-Oriented:** ' + SF_KNOWLEDGE.neighborhoods.value.join(', ') + '\n';

      if (!qualData.budget && !qualData.bedrooms) {
        response += '\n**What matters most to you: weather, schools, walkability, or budget?**';
      }
    }

    return response;
  }

  private handlePricingQuery(message: string, qualData: QualificationData): string {
    let response = '**SF Pricing Landscape ($/sqft):**\n\n';

    response += `**Highest:** ${SF_KNOWLEDGE.pricing.highest}\n\n`;
    response += `**Best Value:** ${SF_KNOWLEDGE.pricing.value}\n\n`;
    response += `**Trending Up:** ${SF_KNOWLEDGE.pricing.trending}\n\n`;

    response += '*Condos average 20-30% less per sqft than single-family homes in the same area.*\n';

    if (!qualData.budget) {
      response += '\n**What\'s your general budget range? This helps me show you the right areas.**';
    } else if (qualData.budget && !qualData.neighborhoods?.length) {
      response += '\n**I can recommend specific neighborhoods that fit your budget. Want suggestions?**';
    }

    return response;
  }

  private handleMicroclimateQuery(message: string): string {
    return `**SF Microclimates Explained:**\n\n` +
      `☁️ **Fog Belt (Sunset, Richmond):** ${SF_KNOWLEDGE.microclimates.fogBelt}\n\n` +
      `☀️ **Warm Belt (Mission, Potrero):** ${SF_KNOWLEDGE.microclimates.warmBelt}\n\n` +
      `🌤️ **Moderate (Noe, Cole Valley):** ${SF_KNOWLEDGE.microclimates.moderate}\n\n` +
      `*Weather can shift dramatically across just a few blocks. Most buyers prioritize sun!*`;
  }

  private handleFamilyQuery(message: string): string {
    return `**Top Family-Friendly Areas:**\n\n` +
      `1. **Noe Valley** - Top schools, parks, stroller-friendly\n` +
      `2. **Cole Valley** - Village feel, excellent elementary schools\n` +
      `3. **Glen Park** - Small-town vibe, canyon trails, strong community\n` +
      `4. **Bernal Heights** - Parks, diversity, family-oriented\n\n` +
      `*All have playgrounds, walkable streets, and high-rated public/private schools.*\n\n` +
      `**Do you have kids in school age, or planning ahead?**`;
  }

  private handleBuyingIntent(message: string, qualData: QualificationData): string {
    const hasDetails = qualData.budget && qualData.neighborhoods?.length;

    let response = 'Great! SF\'s market is competitive but there are always opportunities.\n\n';

    if (!hasDetails) {
      response += '**To help you best, I\'d love to know:**\n';
      if (!qualData.budget) response += '• Your budget range\n';
      if (!qualData.bedrooms) response += '• Bedrooms needed\n';
      if (!qualData.neighborhoods?.length) response += '• Preferred neighborhoods (or I can suggest!)\n';
      response += '\n**What\'s your budget range?**';
    } else {
      response += `Based on your ${qualData.budget} budget`;
      if (qualData.neighborhoods?.length) {
        response += ` in ${qualData.neighborhoods.join(', ')}`;
      }
      response += ', I can:\n\n';
      response += '• **Send you a personalized property list**\n';
      response += '• **Provide a micro-market report** with recent sales\n';
      response += '• **Schedule private showings** of homes matching your criteria\n';
      response += '• **Arrange a neighborhood tour** to see areas in person\n\n';
      response += '**Want me to pull together a custom list for you?**';
    }

    return response;
  }

  private handleGreeting(): string {
    return `Hi there! I'm your SF real estate guide.\n\n` +
      `I can help you with:\n` +
      `• Neighborhood comparisons & recommendations\n` +
      `• School rankings & family-friendly areas\n` +
      `• Pricing trends & value pockets\n` +
      `• Weather microclimates\n` +
      `• Finding your perfect SF home\n\n` +
      `**What brings you here today?**`;
  }

  private handleGeneralQuery(message: string, qualData: QualificationData): string {
    let response = 'I can help you with:\n\n';
    response += '• **Neighborhoods** - Compare areas, find your fit\n';
    response += '• **Schools** - Public, private, and charter options\n';
    response += '• **Pricing** - $/sqft trends, value areas\n';
    response += '• **Weather** - Microclimates explained\n';
    response += '• **Home Search** - Find properties matching your needs\n\n';

    if (this.context.conversationHistory.length > 2) {
      response += '**Are you looking to buy, or just exploring SF neighborhoods?**';
    } else {
      response += '**What would you like to know about?**';
    }

    return response;
  }
}
