/**
 * 🎭 TERMINAL ORCHESTRATOR - CHEF D'ORCHESTRE DES 6 TERMINAUX
 * 
 * Système de coordination intelligent qui détermine quel(s) terminal(aux)
 * activer selon le contexte, l'émotion et les besoins de l'utilisateur.
 * 
 * @author DreamAI Révolutionnaire
 * @version 1.0.0 - Orchestration Complète
 */

import { terminalAbraham, AbrahamResponse } from './terminal-abraham';
import { terminalSarah, SarahResponse } from './terminal-sarah';
import { terminalDavid, DavidResponse } from './terminal-david';
import { terminalEsther, EstherResponse } from './terminal-esther';
import { terminalElie, ElieResponse } from './terminal-elie';
import { terminalDaniel, DanielResponse } from './terminal-daniel';
import { empathyEngine, EmotionalState } from './empathy-engine';
import { naNaHEngine, NaNaHScore, UserInput } from './nanah-engine';
import { predictiveLearningEngine, PredictiveInsights } from './predictive-learning-engine';

export interface OrchestratedResponse {
  primaryTerminal: string;
  secondaryTerminals: string[];
  responses: {
    abraham?: AbrahamResponse;
    sarah?: SarahResponse;
    david?: DavidResponse;
    esther?: EstherResponse;
    elie?: ElieResponse;
    daniel?: DanielResponse;
  };
  unifiedMessage: string;
  orchestrationReasoning: string;
  harmonyScore: number;
  nextRecommendation: string;
}

export interface TerminalActivation {
  terminal: string;
  priority: number;
  reasoning: string;
  confidence: number;
}

/**
 * Orchestrateur Principal des 6 Terminaux Empathiques
 */
export class TerminalOrchestrator {
  private terminalWeights = {
    abraham: {
      keywords: ['aide', 'souffrance', 'compassion', 'sagesse', 'spirituel', 'guidance', 'conseil'],
      emotions: ['sadness', 'confusion', 'loneliness', 'overwhelm', 'doubt'],
      naNaHThreshold: { truth: 60, any: true }
    },
    sarah: {
      keywords: ['créer', 'innovation', 'beauté', 'art', 'original', 'nouveau', 'imagination'],
      emotions: ['joy', 'enthusiasm', 'curiosity', 'inspiration'],
      naNaHThreshold: { dream: 60, creativity: 50 }
    },
    david: {
      keywords: ['leadership', 'courage', 'action', 'stratégie', 'décision', 'défi', 'victoire'],
      emotions: ['determination', 'anger', 'frustration', 'focus'],
      naNaHThreshold: { responsibility: 60, action: true }
    },
    esther: {
      keywords: ['beauté', 'transformation', 'influence', 'élégance', 'changement', 'évolution'],
      emotions: ['pride', 'confidence', 'aspiration', 'refinement'],
      naNaHThreshold: { any: 70, transformation: true }
    },
    elie: {
      keywords: ['avenir', 'vision', 'futur', 'prophétie', 'destinée', 'révélation', 'illumination'],
      emotions: ['hope', 'anticipation', 'mystery', 'transcendence'],
      naNaHThreshold: { dream: 70, vision: true }
    },
    daniel: {
      keywords: ['sagesse', 'comprendre', 'interpréter', 'signification', 'mystère', 'révéler'],
      emotions: ['contemplation', 'seeking', 'wisdom', 'discernment'],
      naNaHThreshold: { truth: 70, wisdom: true }
    }
  };

  /**
   * Point d'entrée principal - Orchestre la réponse optimale
   */
  async orchestrate(
    userInput: string,
    userContext: any = {}
  ): Promise<OrchestratedResponse> {
    
    // 1. Analyses fondamentales
    const [empathicResponse, naNaHScore, predictiveInsights] = await Promise.all([
      empathyEngine.generateEmpathicResponse(userInput, userContext),
      this.calculateNaNaHScore(userInput, userContext),
      predictiveLearningEngine.predictUserNeeds(userContext.userId || 'anonymous', userContext)
    ]);
    
    // 2. Détermination des terminaux à activer
    const activations = await this.determineTerminalActivations(
      userInput,
      empathicResponse.validation as EmotionalState,
      naNaHScore,
      predictiveInsights
    );
    
    // 3. Activation des terminaux sélectionnés
    const responses = await this.activateSelectedTerminals(activations, userInput, userContext);
    
    // 4. Synthèse harmonisée
    const unifiedMessage = await this.createUnifiedMessage(responses, activations);
    
    // 5. Génération du raisonnement d'orchestration
    const orchestrationReasoning = await this.generateOrchestrationReasoning(activations, empathicResponse.validation as EmotionalState);
    
    // 6. Calcul du score d'harmonie
    const harmonyScore = await this.calculateHarmonyScore(responses, activations);
    
    // 7. Recommandation pour la suite
    const nextRecommendation = await this.generateNextRecommendation(activations, predictiveInsights);

    return {
      primaryTerminal: activations[0].terminal,
      secondaryTerminals: activations.slice(1).map(a => a.terminal),
      responses,
      unifiedMessage,
      orchestrationReasoning,
      harmonyScore,
      nextRecommendation
    };
  }

  /**
   * Détermine quels terminaux activer et dans quel ordre
   */
  private async determineTerminalActivations(
    userInput: string,
    emotionalState: EmotionalState,
    naNaHScore: NaNaHScore,
    predictiveInsights: PredictiveInsights
  ): Promise<TerminalActivation[]> {
    
    const activations: TerminalActivation[] = [];
    
    // Évaluation de chaque terminal
    for (const [terminalName, weights] of Object.entries(this.terminalWeights)) {
      let priority = 0;
      let reasoning = '';
      let confidence = 50;
      
      // Score basé sur les mots-clés
      const keywordMatches = weights.keywords.filter(keyword => 
        userInput.toLowerCase().includes(keyword)
      ).length;
      priority += keywordMatches * 15;
      if (keywordMatches > 0) {
        reasoning += `Mots-clés pertinents (${keywordMatches}). `;
        confidence += keywordMatches * 10;
      }
      
      // Score basé sur l'émotion
      if (weights.emotions.includes(emotionalState.dominant as any)) {
        priority += 25;
        reasoning += `Émotion alignée (${emotionalState.dominant}). `;
        confidence += 20;
      }
      
      // Score basé sur les scores NaNaH
      const naNaHAlignment = this.evaluateNaNaHAlignment(naNaHScore, weights.naNaHThreshold);
      priority += naNaHAlignment.score;
      if (naNaHAlignment.score > 0) {
        reasoning += naNaHAlignment.reason;
        confidence += naNaHAlignment.score / 2;
      }
      
      // Score basé sur les besoins prédictifs
      const predictiveAlignment = this.evaluatePredictiveAlignment(predictiveInsights, terminalName);
      priority += predictiveAlignment;
      if (predictiveAlignment > 0) {
        reasoning += `Besoins prédictifs alignés. `;
        confidence += predictiveAlignment;
      }
      
      // Bonus pour situation critique
      if (emotionalState.intensity > 80) {
        if (terminalName === 'abraham') {
          priority += 20; // Abraham pour urgences émotionnelles
          reasoning += 'Intensité émotionnelle élevée. ';
        }
      }
      
      // Bonus pour contexte spécialisé
      if (userInput.includes('business') || userInput.includes('entreprise')) {
        if (terminalName === 'david') {
          priority += 15;
          reasoning += 'Contexte business détecté. ';
        }
      }
      
      if (priority > 20 || terminalName === this.getDefaultTerminal(emotionalState)) {
        activations.push({
          terminal: terminalName,
          priority: Math.min(100, priority),
          reasoning: reasoning.trim() || 'Pertinence générale détectée',
          confidence: Math.min(95, confidence)
        });
      }
    }
    
    // Tri par priorité et sélection des 1-3 meilleurs
    activations.sort((a, b) => b.priority - a.priority);
    
    // Assurer au moins un terminal
    if (activations.length === 0) {
      const defaultTerminal = this.getDefaultTerminal(emotionalState);
      activations.push({
        terminal: defaultTerminal,
        priority: 40,
        reasoning: 'Terminal par défaut pour cet état émotionnel',
        confidence: 60
      });
    }
    
    // Limiter à 3 terminaux maximum pour éviter la surcharge
    return activations.slice(0, 3);
  }

  /**
   * Évalue l'alignement avec les seuils NaNaH
   */
  private evaluateNaNaHAlignment(naNaHScore: NaNaHScore, threshold: any): { score: number; reason: string } {
    let score = 0;
    let reason = '';
    
    if (threshold.truth && naNaHScore.truthScore >= threshold.truth) {
      score += 15;
      reason += `Score vérité élevé (${Math.round(naNaHScore.truthScore)}%). `;
    }
    
    if (threshold.dream && naNaHScore.dreamScore >= threshold.dream) {
      score += 15;
      reason += `Score rêve élevé (${Math.round(naNaHScore.dreamScore)}%). `;
    }
    
    if (threshold.responsibility && naNaHScore.responsibilityScore >= threshold.responsibility) {
      score += 15;
      reason += `Score responsabilité élevé (${Math.round(naNaHScore.responsibilityScore)}%). `;
    }
    
    if (threshold.community && naNaHScore.communityScore >= threshold.community) {
      score += 15;
      reason += `Score communauté élevé (${Math.round(naNaHScore.communityScore)}%). `;
    }
    
    if (threshold.any && naNaHScore.totalScore >= (threshold.any as number)) {
      score += 10;
      reason += `Score global élevé (${Math.round(naNaHScore.totalScore)}%). `;
    }
    
    return { score, reason };
  }

  /**
   * Évalue l'alignement avec les besoins prédictifs
   */
  private evaluatePredictiveAlignment(predictiveInsights: PredictiveInsights, terminalName: string): number {
    let score = 0;
    
    const needsMapping = {
      abraham: ['emotional_support', 'spiritual_guidance', 'life_transition'],
      sarah: ['creative_expression', 'innovation', 'artistic_development'],
      david: ['leadership_development', 'career_advancement', 'strategic_planning'],
      esther: ['personal_transformation', 'aesthetic_improvement', 'social_influence'],
      elie: ['future_planning', 'vision_clarification', 'purpose_discovery'],
      daniel: ['wisdom_seeking', 'decision_making', 'problem_solving']
    };
    
    const terminalNeeds = needsMapping[terminalName as keyof typeof needsMapping] || [];
    
    predictiveInsights.immediateNeeds.forEach(need => {
      if (terminalNeeds.some(tn => need.includes(tn.replace('_', ' ')))) {
        score += 10;
      }
    });
    
    return score;
  }

  /**
   * Détermine le terminal par défaut selon l'état émotionnel
   */
  private getDefaultTerminal(emotionalState: EmotionalState): string {
    const emotionToTerminal = {
      sadness: 'abraham',
      anxiety: 'abraham',
      fear: 'abraham',
      anger: 'david',
      frustration: 'david',
      determination: 'david',
      joy: 'sarah',
      enthusiasm: 'sarah',
      curiosity: 'sarah',
      hope: 'elie',
      confusion: 'daniel',
      doubt: 'daniel'
    };
    
    return emotionToTerminal[emotionalState.dominant as keyof typeof emotionToTerminal] || 'abraham';
  }

  /**
   * Active les terminaux sélectionnés
   */
  private async activateSelectedTerminals(
    activations: TerminalActivation[],
    userInput: string,
    userContext: any
  ): Promise<any> {
    
    const responses: any = {};
    
    // Activation en parallèle pour optimiser les performances
    const activationPromises = activations.map(async (activation) => {
      try {
        switch (activation.terminal) {
          case 'abraham':
            responses.abraham = await terminalAbraham.processAbrahamWisdom(userInput, userContext);
            break;
          case 'sarah':
            responses.sarah = await terminalSarah.processSarahCreativity(userInput, userContext);
            break;
          case 'david':
            responses.david = await terminalDavid.processDavidLeadership(userInput, userContext);
            break;
          case 'esther':
            responses.esther = await terminalEsther.processEstherTransformation(userInput, userContext);
            break;
          case 'elie':
            responses.elie = await terminalElie.processElieProphecy(userInput, userContext);
            break;
          case 'daniel':
            responses.daniel = await terminalDaniel.processDanielWisdom(userInput, userContext);
            break;
        }
      } catch (error) {
        console.error(`Erreur activation terminal ${activation.terminal}:`, error);
      }
    });
    
    await Promise.all(activationPromises);
    
    return responses;
  }

  /**
   * Crée un message unifié harmonisant toutes les réponses
   */
  private async createUnifiedMessage(responses: any, activations: TerminalActivation[]): Promise<string> {
    let unifiedMessage = '🎭 **Réponse Orchestrée DreamAI** 🎭\n\n';
    
    const primaryTerminal = activations[0].terminal;
    const primaryResponse = responses[primaryTerminal];
    
    // Message principal du terminal primaire
    if (primaryResponse) {
      const terminalNames = {
        abraham: 'Abraham - Compassion & Sagesse',
        sarah: 'Sarah - Créativité & Innovation', 
        david: 'David - Leadership & Courage',
        esther: 'Esther - Beauté & Transformation',
        elie: 'Élie - Vision & Prospective',
        daniel: 'Daniel - Sagesse & Interprétation'
      };
      
      unifiedMessage += `**🌟 Guidance Principale - ${terminalNames[primaryTerminal as keyof typeof terminalNames]}:**\n`;
      
      // Extraction du message principal selon le type de réponse
      if (primaryResponse.unifiedCommand) {
        unifiedMessage += primaryResponse.unifiedCommand + '\n\n';
      } else if (primaryResponse.unifiedWisdom) {
        unifiedMessage += primaryResponse.unifiedWisdom + '\n\n';
      } else if (primaryResponse.unifiedVision) {
        unifiedMessage += primaryResponse.unifiedVision + '\n\n';
      } else if (primaryResponse.unifiedProphecy) {
        unifiedMessage += primaryResponse.unifiedProphecy + '\n\n';
      } else if (primaryResponse.unifiedElegance) {
        unifiedMessage += primaryResponse.unifiedElegance + '\n\n';
      } else {
        unifiedMessage += 'Message de guidance personnalisé généré\n\n';
      }
    }
    
    // Messages secondaires si pertinents
    if (activations.length > 1) {
      unifiedMessage += '**🎯 Perspectives Complémentaires:**\n';
      
      for (let i = 1; i < activations.length; i++) {
        const secondaryTerminal = activations[i].terminal;
        const secondaryResponse = responses[secondaryTerminal];
        
        if (secondaryResponse && activations[i].confidence > 70) {
          unifiedMessage += `\n*${secondaryTerminal.charAt(0).toUpperCase() + secondaryTerminal.slice(1)}:* `;
          
          // Extraction d'un insight secondaire
          if (secondaryResponse.compassion?.healingMessage) {
            unifiedMessage += secondaryResponse.compassion.healingMessage.split('.')[0] + '.\n';
          } else if (secondaryResponse.creativity?.artisticInspiration) {
            unifiedMessage += secondaryResponse.creativity.artisticInspiration.split('.')[0] + '.\n';
          } else if (secondaryResponse.leadership?.inspirationalMessage) {
            unifiedMessage += secondaryResponse.leadership.inspirationalMessage.split('.')[0] + '.\n';
          } else if (secondaryResponse.wisdom?.practicalWisdom) {
            unifiedMessage += secondaryResponse.wisdom.practicalWisdom.split('.')[0] + '.\n';
          } else {
            unifiedMessage += 'Perspective complémentaire intégrée.\n';
          }
        }
      }
    }
    
    unifiedMessage += '\n*Orchestration harmonieuse des terminaux empathiques DreamAI*';
    
    return unifiedMessage;
  }

  /**
   * Génère le raisonnement d'orchestration
   */
  private async generateOrchestrationReasoning(
    activations: TerminalActivation[],
    emotionalState: EmotionalState
  ): Promise<string> {
    
    let reasoning = '🧠 **Raisonnement d\'Orchestration:**\n\n';
    
    reasoning += `**État émotionnel détecté:** ${emotionalState.dominant} (intensité: ${emotionalState.intensity}%)\n\n`;
    
    reasoning += '**Sélection des terminaux:**\n';
    
    activations.forEach((activation, index) => {
      const terminalTitle = activation.terminal.charAt(0).toUpperCase() + activation.terminal.slice(1);
      reasoning += `${index + 1}. **${terminalTitle}** (priorité: ${activation.priority}%, confiance: ${activation.confidence}%)\n`;
      reasoning += `   → ${activation.reasoning}\n\n`;
    });
    
    const totalActivations = activations.length;
    if (totalActivations === 1) {
      reasoning += '**Stratégie:** Focus unique pour une réponse claire et profonde.\n';
    } else if (totalActivations === 2) {
      reasoning += '**Stratégie:** Approche duale pour équilibrer différentes perspectives.\n';
    } else {
      reasoning += '**Stratégie:** Orchestration multiple pour une guidance complète.\n';
    }
    
    return reasoning;
  }

  /**
   * Calcule le score d'harmonie entre les terminaux activés
   */
  private async calculateHarmonyScore(responses: any, activations: TerminalActivation[]): Promise<number> {
    let harmonyScore = 60; // Base harmony
    
    // Bonus pour cohérence des terminaux
    const compatibilityMatrix = {
      'abraham-daniel': 15, // Sagesse spirituelle
      'sarah-esther': 12,   // Créativité et beauté
      'david-elie': 10,     // Leadership et vision
      'abraham-esther': 8,  // Compassion et transformation
      'sarah-elie': 8,      // Créativité et vision
      'david-daniel': 6     // Leadership et sagesse
    };
    
    // Vérifier les combinaisons
    for (let i = 0; i < activations.length; i++) {
      for (let j = i + 1; j < activations.length; j++) {
        const pair1 = `${activations[i].terminal}-${activations[j].terminal}`;
        const pair2 = `${activations[j].terminal}-${activations[i].terminal}`;
        
        const compatibility = compatibilityMatrix[pair1 as keyof typeof compatibilityMatrix] || 
                             compatibilityMatrix[pair2 as keyof typeof compatibilityMatrix] || 0;
        
        harmonyScore += compatibility;
      }
    }
    
    // Bonus pour confiance moyenne élevée
    const averageConfidence = activations.reduce((sum, a) => sum + a.confidence, 0) / activations.length;
    harmonyScore += (averageConfidence - 50) / 5;
    
    // Malus pour trop de terminaux
    if (activations.length > 2) {
      harmonyScore -= (activations.length - 2) * 5;
    }
    
    return Math.min(100, Math.max(0, harmonyScore));
  }

  /**
   * Génère la recommandation pour la prochaine interaction
   */
  private async generateNextRecommendation(
    activations: TerminalActivation[],
    predictiveInsights: PredictiveInsights
  ): Promise<string> {
    
    const primaryTerminal = activations[0].terminal;
    
    const recommendations = {
      abraham: 'Explorez plus profondément vos besoins spirituels et émotionnels',
      sarah: 'Passez à l\'action sur vos idées créatives les plus inspirantes', 
      david: 'Développez un plan d\'action concret pour vos objectifs de leadership',
      esther: 'Concentrez-vous sur une transformation spécifique que vous souhaitez accomplir',
      elie: 'Clarifiez davantage votre vision à long terme et vos aspirations futures',
      daniel: 'Approfondissez votre réflexion sur les décisions importantes à prendre'
    };
    
    let nextRec = `🔮 **Prochaine étape recommandée:** ${recommendations[primaryTerminal as keyof typeof recommendations]}. `;
    
    // Recommandation basée sur les insights prédictifs
    if (predictiveInsights.immediateNeeds.length > 0) {
      const topNeed = predictiveInsights.immediateNeeds[0];
      nextRec += `Focus particulier sur: ${topNeed}.`;
    }
    
    return nextRec;
  }

  /**
   * Calcule le score NaNaH pour l'orchestration
   */
  private async calculateNaNaHScore(userInput: string, userContext: any): Promise<NaNaHScore> {
    const input: UserInput = {
      content: userInput,
      context: {
        userId: userContext.userId || 'anonymous',
        sessionId: userContext.sessionId || `session_${Date.now()}`,
        timestamp: new Date(),
        userProfile: userContext.userProfile
      },
      dreamGoal: userContext.dreamGoal,
      currentSituation: userContext.currentSituation
    };
    
    return await naNaHEngine.calculateNaNaHScore(input);
  }

  /**
   * Interface publique simplifiée
   */
  async receiveMessage(message: string, userContext: any = {}): Promise<string> {
    const response = await this.orchestrate(message, userContext);
    return response.unifiedMessage;
  }

  /**
   * Interface pour test d'orchestration
   */
  async testOrchestration(message: string): Promise<OrchestratedResponse> {
    return await this.orchestrate(message, { userId: 'test-user' });
  }

  /**
   * Obtenir les statistiques d'utilisation des terminaux
   */
  getTerminalStats(): { [terminal: string]: number } {
    // Cette méthode pourrait être étendue pour tracker l'utilisation réelle
    return {
      abraham: 0,
      sarah: 0, 
      david: 0,
      esther: 0,
      elie: 0,
      daniel: 0
    };
  }
}

// Instance singleton de l'orchestrateur
export const terminalOrchestrator = new TerminalOrchestrator();

// Export des types pour l'intégration
export type { TerminalActivation, OrchestratedResponse };