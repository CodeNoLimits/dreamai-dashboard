/**
 * 🌟 SERVICE DE CALCUL NANAH EN TEMPS RÉEL
 * 
 * Service pour intégrer les scores NaNaH dans l'interface existante
 * avec calculs en temps réel, cache intelligent et API optimisée
 * 
 * @author DreamAI Révolutionnaire  
 * @version 1.0.0 - Calculs Temps Réel
 */

import { naNaHEngine, NaNaHScore, UserInput, UserProfile } from './nanah-engine';

export interface RealtimeNaNaHResult {
  score: NaNaHScore;
  timestamp: Date;
  processingTime: number;
  confidence: number;
  trending: 'up' | 'down' | 'stable';
  historicalComparison: {
    averageScore: number;
    improvementRate: number;
    consistencyScore: number;
  };
}

export interface NaNaHScoreCache {
  userId: string;
  scores: Array<{
    input: string;
    score: NaNaHScore;
    timestamp: Date;
    context: any;
  }>;
  userProfile: UserProfile;
  lastUpdated: Date;
}

/**
 * Service principal pour les calculs NaNaH en temps réel
 */
export class NaNaHScoreService {
  private cache: Map<string, NaNaHScoreCache> = new Map();
  private isProcessing: Map<string, boolean> = new Map();
  private subscribers: Map<string, Array<(result: RealtimeNaNaHResult) => void>> = new Map();

  /**
   * Calcule le score NaNaH avec optimisations temps réel
   */
  async calculateRealtimeScore(
    userInput: string, 
    userId: string, 
    context: any = {}
  ): Promise<RealtimeNaNaHResult> {
    const startTime = Date.now();

    // Évite les calculs simultanés pour le même utilisateur
    if (this.isProcessing.get(userId)) {
      throw new Error('Calcul en cours, veuillez patienter...');
    }

    this.isProcessing.set(userId, true);

    try {
      // Préparation de l'input pour le moteur NaNaH
      const input: UserInput = {
        content: userInput,
        context: {
          userId,
          sessionId: context.sessionId || `session_${Date.now()}`,
          timestamp: new Date(),
          userProfile: this.getUserProfile(userId)
        },
        dreamGoal: context.dreamGoal,
        currentSituation: context.currentSituation
      };

      // Calcul du score via le moteur NaNaH
      const score = await naNaHEngine.calculateNaNaHScore(input);

      // Mise à jour du cache
      await this.updateCache(userId, userInput, score, context);

      // Analyse historique
      const historicalComparison = await this.calculateHistoricalComparison(userId, score);

      // Calcul de la tendance
      const trending = await this.calculateTrending(userId, score);

      const processingTime = Date.now() - startTime;

      const result: RealtimeNaNaHResult = {
        score,
        timestamp: new Date(),
        processingTime,
        confidence: await this.calculateConfidence(score),
        trending,
        historicalComparison
      };

      // Notifier les abonnés
      await this.notifySubscribers(userId, result);

      return result;

    } finally {
      this.isProcessing.set(userId, false);
    }
  }

  /**
   * Analyse en temps réel pendant la saisie
   */
  async analyzeInputLive(
    partialInput: string,
    userId: string,
    context: any = {}
  ): Promise<{
    currentScore: Partial<NaNaHScore>;
    suggestions: string[];
    missingElements: string[];
    completionPercentage: number;
  }> {
    if (partialInput.length < 10) {
      return {
        currentScore: {},
        suggestions: ["Continuez à écrire pour obtenir une analyse..."],
        missingElements: ['Plus de contenu nécessaire'],
        completionPercentage: 0
      };
    }

    // Mini-analyse rapide pour feedback immédiat
    const quickAnalysis = await this.performQuickAnalysis(partialInput, userId);

    return {
      currentScore: quickAnalysis.score,
      suggestions: quickAnalysis.suggestions,
      missingElements: quickAnalysis.missingElements,
      completionPercentage: quickAnalysis.completionPercentage
    };
  }

  /**
   * Optimise un texte pour maximiser le score NaNaH
   */
  async optimizeForMaxScore(
    originalText: string,
    userId: string,
    targetImprovement: number = 20
  ): Promise<{
    optimizedSuggestions: string[];
    potentialScore: number;
    improvementAreas: Array<{
      component: string;
      currentScore: number;
      targetScore: number;
      strategy: string;
    }>;
  }> {
    // Calcul du score actuel
    const currentResult = await this.calculateRealtimeScore(originalText, userId);
    const currentScore = currentResult.score;

    // Génération des optimisations
    const optimizations = await naNaHEngine.optimizeForNaNaH(originalText, currentScore);

    const improvementAreas = [
      {
        component: 'Vérité',
        currentScore: currentScore.truthScore,
        targetScore: Math.min(100, currentScore.truthScore + targetImprovement),
        strategy: optimizations.truthEnhancement.join('; ')
      },
      {
        component: 'Rêve Authentique',
        currentScore: currentScore.dreamScore,
        targetScore: Math.min(100, currentScore.dreamScore + targetImprovement),
        strategy: optimizations.dreamRefinement.join('; ')
      },
      {
        component: 'Responsabilité',
        currentScore: currentScore.responsibilityScore,
        targetScore: Math.min(100, currentScore.responsibilityScore + targetImprovement),
        strategy: optimizations.responsibilityBoost.join('; ')
      },
      {
        component: 'Impact Communautaire',
        currentScore: currentScore.communityScore,
        targetScore: Math.min(100, currentScore.communityScore + targetImprovement),
        strategy: optimizations.communityAlignment.join('; ')
      }
    ];

    // Calcul du score potentiel
    const averageImprovement = improvementAreas.reduce((sum, area) => 
      sum + (area.targetScore - area.currentScore), 0) / 4;
    
    const potentialScore = Math.min(100, currentScore.totalScore + averageImprovement);

    return {
      optimizedSuggestions: [
        ...optimizations.truthEnhancement,
        ...optimizations.dreamRefinement,
        ...optimizations.responsibilityBoost,
        ...optimizations.communityAlignment
      ],
      potentialScore,
      improvementAreas
    };
  }

  /**
   * Abonnement aux mises à jour temps réel
   */
  subscribeToUpdates(userId: string, callback: (result: RealtimeNaNaHResult) => void): () => void {
    if (!this.subscribers.has(userId)) {
      this.subscribers.set(userId, []);
    }
    
    const userSubscribers = this.subscribers.get(userId)!;
    userSubscribers.push(callback);

    // Retourne une fonction de désabonnement
    return () => {
      const index = userSubscribers.indexOf(callback);
      if (index > -1) {
        userSubscribers.splice(index, 1);
      }
    };
  }

  /**
   * Obtient l'historique des scores pour analytics
   */
  async getScoreHistory(
    userId: string, 
    limit: number = 50
  ): Promise<Array<{
    timestamp: Date;
    score: NaNaHScore;
    input: string;
    context: any;
  }>> {
    const userCache = this.cache.get(userId);
    if (!userCache) return [];

    return userCache.scores
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  /**
   * Analyse des patterns d'amélioration
   */
  async analyzeProgressionPatterns(userId: string): Promise<{
    overallTrend: 'improving' | 'stable' | 'declining';
    strongestComponent: string;
    weakestComponent: string;
    recommendedFocus: string;
    progressionRate: number;
    consistencyScore: number;
  }> {
    const history = await this.getScoreHistory(userId, 20);
    if (history.length < 5) {
      return {
        overallTrend: 'stable',
        strongestComponent: 'Données insuffisantes',
        weakestComponent: 'Données insuffisantes', 
        recommendedFocus: 'Continuez à utiliser DreamAI pour obtenir une analyse',
        progressionRate: 0,
        consistencyScore: 0
      };
    }

    // Calcul de la tendance générale
    const recentScores = history.slice(0, 5);
    const olderScores = history.slice(-5);
    
    const recentAverage = recentScores.reduce((sum, h) => sum + h.score.totalScore, 0) / recentScores.length;
    const olderAverage = olderScores.reduce((sum, h) => sum + h.score.totalScore, 0) / olderScores.length;
    
    let overallTrend: 'improving' | 'stable' | 'declining';
    if (recentAverage > olderAverage + 5) overallTrend = 'improving';
    else if (recentAverage < olderAverage - 5) overallTrend = 'declining';
    else overallTrend = 'stable';

    // Analyse des composantes
    const componentAverages = {
      truth: history.reduce((sum, h) => sum + h.score.truthScore, 0) / history.length,
      dream: history.reduce((sum, h) => sum + h.score.dreamScore, 0) / history.length,
      responsibility: history.reduce((sum, h) => sum + h.score.responsibilityScore, 0) / history.length,
      community: history.reduce((sum, h) => sum + h.score.communityScore, 0) / history.length
    };

    const componentNames = {
      truth: 'Vérité',
      dream: 'Rêve Authentique',
      responsibility: 'Responsabilité', 
      community: 'Impact Communautaire'
    };

    const strongest = Object.entries(componentAverages).reduce((max, [key, value]) => 
      value > max.value ? { key, value } : max, { key: 'truth', value: 0 });
    
    const weakest = Object.entries(componentAverages).reduce((min, [key, value]) => 
      value < min.value ? { key, value } : min, { key: 'truth', value: 100 });

    return {
      overallTrend,
      strongestComponent: componentNames[strongest.key as keyof typeof componentNames],
      weakestComponent: componentNames[weakest.key as keyof typeof componentNames],
      recommendedFocus: `Concentrez-vous sur ${componentNames[weakest.key as keyof typeof componentNames]}`,
      progressionRate: recentAverage - olderAverage,
      consistencyScore: await this.calculateConsistencyScore(history)
    };
  }

  /**
   * Méthodes privées pour l'optimisation
   */

  private async performQuickAnalysis(partialInput: string, userId: string): Promise<{
    score: Partial<NaNaHScore>;
    suggestions: string[];
    missingElements: string[];
    completionPercentage: number;
  }> {
    const words = partialInput.split(/\s+/);
    const hasPersonalPronouns = /\b(je|j'|mon|ma|mes)\b/i.test(partialInput);
    const hasActionWords = /\b(vais|veux|dois|peux|ferai)\b/i.test(partialInput);
    const hasEmotionWords = /\b(amour|passion|rêve|inspire|excite)\b/i.test(partialInput);

    let completionPercentage = Math.min(90, (words.length / 20) * 100);
    
    const suggestions: string[] = [];
    const missingElements: string[] = [];

    if (!hasPersonalPronouns) {
      suggestions.push("Utilisez 'je' pour rendre votre message plus authentique");
      missingElements.push("Expression personnelle");
    }
    
    if (!hasActionWords) {
      suggestions.push("Ajoutez des verbes d'action pour exprimer votre engagement");
      missingElements.push("Engagement concret");
    }
    
    if (!hasEmotionWords) {
      suggestions.push("Exprimez vos émotions et votre passion");
      missingElements.push("Dimension émotionnelle");
    }

    return {
      score: {
        totalScore: completionPercentage * 0.6 // Estimation rapide
      },
      suggestions,
      missingElements,
      completionPercentage
    };
  }

  private getUserProfile(userId: string): UserProfile {
    const userCache = this.cache.get(userId);
    return userCache?.userProfile || {
      personalityTraits: {},
      valueSystem: [],
      dreamHistory: [],
      behaviorPatterns: [],
      empathyPreferences: []
    };
  }

  private async updateCache(userId: string, input: string, score: NaNaHScore, context: any): Promise<void> {
    let userCache = this.cache.get(userId);
    
    if (!userCache) {
      userCache = {
        userId,
        scores: [],
        userProfile: {
          personalityTraits: {},
          valueSystem: [],
          dreamHistory: [],
          behaviorPatterns: [],
          empathyPreferences: []
        },
        lastUpdated: new Date()
      };
    }

    // Ajouter le nouveau score
    userCache.scores.push({
      input,
      score,
      timestamp: new Date(),
      context
    });

    // Garder seulement les 100 derniers scores
    if (userCache.scores.length > 100) {
      userCache.scores = userCache.scores.slice(-100);
    }

    userCache.lastUpdated = new Date();
    this.cache.set(userId, userCache);

    // Mise à jour du profil utilisateur basé sur les patterns
    await this.updateUserProfile(userId, input, score, context);
  }

  private async updateUserProfile(userId: string, input: string, score: NaNaHScore, context: any): Promise<void> {
    const userCache = this.cache.get(userId);
    if (!userCache) return;

    // Mise à jour des traits de personnalité basée sur les scores
    userCache.userProfile.personalityTraits = {
      ...userCache.userProfile.personalityTraits,
      authenticité: score.truthScore,
      créativité: score.dreamScore,
      proactivité: score.responsibilityScore,
      altruisme: score.communityScore
    };

    // Extraction des valeurs du texte
    const detectedValues = this.extractValuesFromText(input);
    userCache.userProfile.valueSystem = [
      ...new Set([...userCache.userProfile.valueSystem, ...detectedValues])
    ];
  }

  private extractValuesFromText(text: string): string[] {
    const valueKeywords = [
      'famille', 'liberté', 'créativité', 'innovation', 'justice', 'paix',
      'beauté', 'vérité', 'amour', 'croissance', 'apprentissage', 'service'
    ];
    
    const lowerText = text.toLowerCase();
    return valueKeywords.filter(value => lowerText.includes(value));
  }

  private async calculateHistoricalComparison(userId: string, currentScore: NaNaHScore): Promise<{
    averageScore: number;
    improvementRate: number;
    consistencyScore: number;
  }> {
    const history = await this.getScoreHistory(userId, 20);
    
    if (history.length < 2) {
      return {
        averageScore: currentScore.totalScore,
        improvementRate: 0,
        consistencyScore: 100
      };
    }

    const averageScore = history.reduce((sum, h) => sum + h.score.totalScore, 0) / history.length;
    
    // Calcul du taux d'amélioration (pente de régression linéaire)
    const improvementRate = this.calculateLinearTrend(
      history.map(h => h.score.totalScore)
    );

    const consistencyScore = await this.calculateConsistencyScore(history);

    return {
      averageScore,
      improvementRate,
      consistencyScore
    };
  }

  private calculateLinearTrend(scores: number[]): number {
    if (scores.length < 2) return 0;
    
    const n = scores.length;
    const sumX = (n * (n - 1)) / 2; // 0 + 1 + 2 + ... + (n-1)
    const sumY = scores.reduce((a, b) => a + b, 0);
    const sumXY = scores.reduce((sum, score, index) => sum + score * index, 0);
    const sumX2 = (n * (n - 1) * (2 * n - 1)) / 6;

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    return slope;
  }

  private async calculateConsistencyScore(history: Array<{ score: NaNaHScore }>): Promise<number> {
    if (history.length < 2) return 100;

    const scores = history.map(h => h.score.totalScore);
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance = scores.reduce((acc, score) => acc + Math.pow(score - mean, 2), 0) / scores.length;
    
    // Plus la variance est faible, plus c'est consistant
    return Math.max(0, 100 - Math.sqrt(variance));
  }

  private async calculateTrending(userId: string, currentScore: NaNaHScore): Promise<'up' | 'down' | 'stable'> {
    const history = await this.getScoreHistory(userId, 5);
    
    if (history.length < 3) return 'stable';

    const recent = history.slice(0, 2).map(h => h.score.totalScore);
    const older = history.slice(-2).map(h => h.score.totalScore);
    
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
    
    if (recentAvg > olderAvg + 5) return 'up';
    if (recentAvg < olderAvg - 5) return 'down';
    return 'stable';
  }

  private async calculateConfidence(score: NaNaHScore): Promise<number> {
    // Calcul de confiance basé sur l'équilibre des scores
    const scores = [score.truthScore, score.dreamScore, score.responsibilityScore, score.communityScore];
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance = scores.reduce((acc, s) => acc + Math.pow(s - mean, 2), 0) / scores.length;
    
    // Plus les scores sont équilibrés, plus la confiance est haute
    const balance = Math.max(0, 100 - Math.sqrt(variance));
    
    // Plus les scores sont hauts, plus la confiance est haute
    const magnitude = mean;
    
    return (balance * 0.4 + magnitude * 0.6);
  }

  private async notifySubscribers(userId: string, result: RealtimeNaNaHResult): Promise<void> {
    const userSubscribers = this.subscribers.get(userId);
    if (!userSubscribers) return;

    // Notification asynchrone pour ne pas bloquer
    setTimeout(() => {
      userSubscribers.forEach(callback => {
        try {
          callback(result);
        } catch (error) {
          console.error('Erreur lors de la notification du subscriber:', error);
        }
      });
    }, 0);
  }

  /**
   * Nettoie le cache (à appeler périodiquement)
   */
  async cleanupCache(): Promise<void> {
    const now = new Date();
    const maxAge = 24 * 60 * 60 * 1000; // 24 heures

    for (const [userId, cache] of this.cache.entries()) {
      if (now.getTime() - cache.lastUpdated.getTime() > maxAge) {
        this.cache.delete(userId);
        this.subscribers.delete(userId);
      }
    }
  }
}

// Instance singleton du service
export const naNaHScoreService = new NaNaHScoreService();

// Nettoyage automatique du cache toutes les heures
setInterval(() => {
  naNaHScoreService.cleanupCache().catch(console.error);
}, 60 * 60 * 1000);

// Types d'export pour l'intégration
export type { RealtimeNaNaHResult, NaNaHScoreCache };