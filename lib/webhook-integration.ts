// DreamAI Webhook Integration System
// Integrates DCS, VELA, HEART algorithms with the webhook coordination system

import { algorithmEngine, executeAlgorithm, getAlgorithmMetrics, AlgorithmExecution, AlgorithmConfig } from './algorithm-pipeline';

export interface WebhookPayload {
  trigger: string;
  algorithm?: string;
  input?: Record<string, unknown>;
  timestamp: string;
  source: string;
  terminalId?: string;
}

export interface AlgorithmWebhookResponse {
  success: boolean;
  algorithmId: string;
  execution: {
    timestamp: string;
    executionTime: number;
    output: Record<string, unknown>;
  };
  error?: string;
  webhookUrls: string[];
}

// Core algorithm webhook integration class
class AlgorithmWebhookIntegrator {
  private webhookEndpoints = {
    coordinator: 'http://localhost:3333/api/algorithm-execution',
    n8n: 'http://localhost:5678/webhook/algorithm',
    websocket: 'ws://localhost:3334/algorithms'
  };

  // Execute DCS algorithm via webhook
  async executeDCS(input: {
    dreamDescription: string;
    dreamerProfile: Record<string, unknown>;
    businessContext: Record<string, unknown>;
  }): Promise<AlgorithmWebhookResponse> {
    console.log('🧠 Executing DCS Algorithm via Webhook');
    
    try {
      const execution = await executeAlgorithm('dcs', {
        dream_input: input.dreamDescription,
        dreamer_profile: input.dreamerProfile,
        business_context: input.businessContext,
        france_israel_optimization: true,
        cognitive_analysis: true,
        neuroscience_integration: true
      });

      // Send to all webhook endpoints
      const webhookPromises = [
        this.sendToCoordinator('dcs', execution),
        this.sendToN8N('dcs', execution),
        this.sendToWebSocket('dcs', execution)
      ];

      await Promise.allSettled(webhookPromises);

      return {
        success: execution.success,
        algorithmId: 'dcs',
        execution: {
          timestamp: execution.timestamp,
          executionTime: execution.executionTime,
          output: execution.output
        },
        webhookUrls: Object.values(this.webhookEndpoints)
      };

    } catch (error) {
      return {
        success: false,
        algorithmId: 'dcs',
        execution: {
          timestamp: new Date().toISOString(),
          executionTime: 0,
          output: {}
        },
        error: error instanceof Error ? error.message : 'Unknown error',
        webhookUrls: Object.values(this.webhookEndpoints)
      };
    }
  }

  // Execute VELA algorithm via webhook
  async executeVELA(input: {
    visionStatement: string;
    leaderProfile: Record<string, unknown>;
    teamContext: Record<string, unknown>;
  }): Promise<AlgorithmWebhookResponse> {
    console.log('⚡ Executing VELA Algorithm via Webhook');
    
    try {
      const execution = await executeAlgorithm('vela', {
        vision_input: input.visionStatement,
        leader_profile: input.leaderProfile,
        team_context: input.teamContext,
        emotional_intelligence: true,
        cultural_adaptation: true,
        france_israel_coordination: true
      });

      // Send to all webhook endpoints
      const webhookPromises = [
        this.sendToCoordinator('vela', execution),
        this.sendToN8N('vela', execution),
        this.sendToWebSocket('vela', execution)
      ];

      await Promise.allSettled(webhookPromises);

      return {
        success: execution.success,
        algorithmId: 'vela',
        execution: {
          timestamp: execution.timestamp,
          executionTime: execution.executionTime,
          output: execution.output
        },
        webhookUrls: Object.values(this.webhookEndpoints)
      };

    } catch (error) {
      return {
        success: false,
        algorithmId: 'vela',
        execution: {
          timestamp: new Date().toISOString(),
          executionTime: 0,
          output: {}
        },
        error: error instanceof Error ? error.message : 'Unknown error',
        webhookUrls: Object.values(this.webhookEndpoints)
      };
    }
  }

  // Execute HEART algorithm via webhook
  async executeHEART(input: {
    decisionContext: string;
    achievementGoals: Record<string, unknown>;
    stakeholderAnalysis: Record<string, unknown>;
  }): Promise<AlgorithmWebhookResponse> {
    console.log('❤️ Executing HEART Algorithm via Webhook');
    
    try {
      const execution = await executeAlgorithm('heart', {
        decision_context: input.decisionContext,
        achievement_goals: input.achievementGoals,
        stakeholder_analysis: input.stakeholderAnalysis,
        ethical_decision_engine: true,
        flow_theory_integration: true,
        sustainable_excellence: true
      });

      // Send to all webhook endpoints
      const webhookPromises = [
        this.sendToCoordinator('heart', execution),
        this.sendToN8N('heart', execution),
        this.sendToWebSocket('heart', execution)
      ];

      await Promise.allSettled(webhookPromises);

      return {
        success: execution.success,
        algorithmId: 'heart',
        execution: {
          timestamp: execution.timestamp,
          executionTime: execution.executionTime,
          output: execution.output
        },
        webhookUrls: Object.values(this.webhookEndpoints)
      };

    } catch (error) {
      return {
        success: false,
        algorithmId: 'heart',
        execution: {
          timestamp: new Date().toISOString(),
          executionTime: 0,
          output: {}
        },
        error: error instanceof Error ? error.message : 'Unknown error',
        webhookUrls: Object.values(this.webhookEndpoints)
      };
    }
  }

  // Execute all 13 algorithms in coordinated sequence
  async executeFullAlgorithmSuite(input: {
    businessContext: Record<string, unknown>;
    userProfile: Record<string, unknown>;
    goals: Record<string, unknown>;
  }): Promise<{
    totalExecutions: number;
    successfulExecutions: number;
    failedExecutions: number;
    algorithmResults: AlgorithmWebhookResponse[];
    overallSuccessRate: number;
    totalExecutionTime: number;
  }> {
    console.log('🚀 Executing Full 13-Algorithm Suite');
    
    const startTime = Date.now();
    const results: AlgorithmWebhookResponse[] = [];
    
    // Get all available algorithms
    const algorithms = getAlgorithmMetrics();
    
    // Execute each algorithm
    for (const algorithm of algorithms) {
      try {
        const execution = await executeAlgorithm(algorithm.id, {
          business_context: input.businessContext,
          user_profile: input.userProfile,
          goals: input.goals,
          timestamp: new Date().toISOString(),
          source: 'webhook_integration'
        });

        // Send to webhooks
        const webhookPromises = [
          this.sendToCoordinator(algorithm.id, execution),
          this.sendToN8N(algorithm.id, execution),
          this.sendToWebSocket(algorithm.id, execution)
        ];

        await Promise.allSettled(webhookPromises);

        results.push({
          success: execution.success,
          algorithmId: algorithm.id,
          execution: {
            timestamp: execution.timestamp,
            executionTime: execution.executionTime,
            output: execution.output
          },
          webhookUrls: Object.values(this.webhookEndpoints)
        });

      } catch (error) {
        results.push({
          success: false,
          algorithmId: algorithm.id,
          execution: {
            timestamp: new Date().toISOString(),
            executionTime: 0,
            output: {}
          },
          error: error instanceof Error ? error.message : 'Unknown error',
          webhookUrls: Object.values(this.webhookEndpoints)
        });
      }
    }

    const totalExecutionTime = Date.now() - startTime;
    const successfulExecutions = results.filter(r => r.success).length;
    const failedExecutions = results.filter(r => !r.success).length;

    return {
      totalExecutions: results.length,
      successfulExecutions,
      failedExecutions,
      algorithmResults: results,
      overallSuccessRate: (successfulExecutions / results.length) * 100,
      totalExecutionTime
    };
  }

  // Send algorithm result to webhook coordinator
  private async sendToCoordinator(algorithmId: string, execution: AlgorithmExecution): Promise<void> {
    try {
      await fetch(this.webhookEndpoints.coordinator, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'algorithm_execution',
          algorithm: algorithmId,
          execution,
          timestamp: new Date().toISOString(),
          source: 'dreamai_dashboard'
        })
      });
    } catch {
      console.log(`Coordinator webhook offline for ${algorithmId}`);
    }
  }

  // Send algorithm result to n8n workflow
  private async sendToN8N(algorithmId: string, execution: AlgorithmExecution): Promise<void> {
    try {
      await fetch(this.webhookEndpoints.n8n, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trigger: 'algorithm_execution',
          algorithm: algorithmId,
          execution,
          timestamp: new Date().toISOString()
        })
      });
    } catch {
      console.log(`n8n webhook offline for ${algorithmId}`);
    }
  }

  // Send algorithm result to WebSocket server
  private async sendToWebSocket(algorithmId: string, execution: AlgorithmExecution): Promise<void> {
    try {
      // Note: In a real implementation, this would use WebSocket connection
      // For now, we'll use a fallback HTTP endpoint
      await fetch('http://localhost:3334/api/algorithm-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'algorithm_result',
          algorithm: algorithmId,
          execution,
          timestamp: new Date().toISOString()
        })
      });
    } catch {
      console.log(`WebSocket server offline for ${algorithmId}`);
    }
  }

  // Get real-time algorithm status for dashboard
  async getAlgorithmStatus(): Promise<{
    algorithms: Array<Record<string, unknown> | AlgorithmConfig>;
    systemHealth: Record<string, unknown>;
    lastExecutions: Array<Record<string, unknown>>;
    webhookStatus: {
      coordinator: boolean;
      n8n: boolean;
      websocket: boolean;
    };
  }> {
    const algorithms = getAlgorithmMetrics();
    const systemHealth = algorithmEngine.getSystemHealth();
    const lastExecutions = algorithmEngine.getExecutionHistory(undefined, 10);

    // Check webhook endpoint status
    const webhookStatus = {
      coordinator: await this.checkEndpointHealth(this.webhookEndpoints.coordinator),
      n8n: await this.checkEndpointHealth(this.webhookEndpoints.n8n),
      websocket: await this.checkEndpointHealth('http://localhost:3334/health')
    };

    return {
      algorithms: algorithms.map(alg => ({ ...alg } as Record<string, unknown>)),
      systemHealth,
      lastExecutions: lastExecutions.map(exec => ({ ...exec } as Record<string, unknown>)),
      webhookStatus
    };
  }

  // Check if webhook endpoint is healthy
  private async checkEndpointHealth(url: string): Promise<boolean> {
    try {
      const response = await fetch(url, { 
        method: 'HEAD',
        signal: AbortSignal.timeout(2000) // 2 second timeout
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  // Process incoming webhook from external systems
  async processIncomingWebhook(payload: WebhookPayload): Promise<{
    processed: boolean;
    algorithmTriggered?: string;
    result?: Record<string, unknown> | AlgorithmWebhookResponse | AlgorithmExecution | { totalExecutions: number; successfulExecutions: number; failedExecutions: number; algorithmResults: AlgorithmWebhookResponse[]; overallSuccessRate: number; totalExecutionTime: number; };
    error?: string;
  }> {
    console.log('📨 Processing incoming webhook:', payload.trigger);

    try {
      // Route webhook based on trigger type
      switch (payload.trigger) {
        case 'execute_dcs':
          if (payload.input) {
            const result = await this.executeDCS(payload.input as {
              dreamDescription: string;
              dreamerProfile: Record<string, unknown>;
              businessContext: Record<string, unknown>;
            });
            return { processed: true, algorithmTriggered: 'dcs', result };
          }
          break;

        case 'execute_vela':
          if (payload.input) {
            const result = await this.executeVELA(payload.input as {
              visionStatement: string;
              leaderProfile: Record<string, unknown>;
              teamContext: Record<string, unknown>;
            });
            return { processed: true, algorithmTriggered: 'vela', result };
          }
          break;

        case 'execute_heart':
          if (payload.input) {
            const result = await this.executeHEART(payload.input as {
              decisionContext: string;
              achievementGoals: Record<string, unknown>;
              stakeholderAnalysis: Record<string, unknown>;
            });
            return { processed: true, algorithmTriggered: 'heart', result };
          }
          break;

        case 'execute_all_algorithms':
          if (payload.input) {
            const result = await this.executeFullAlgorithmSuite(payload.input as {
              businessContext: Record<string, unknown>;
              userProfile: Record<string, unknown>;
              goals: Record<string, unknown>;
            });
            return { processed: true, algorithmTriggered: 'all', result };
          }
          break;

        case 'get_status':
          const status = await this.getAlgorithmStatus();
          return { processed: true, algorithmTriggered: 'status', result: status };

        default:
          // Try to execute specific algorithm by ID
          if (payload.algorithm) {
            const execution = await executeAlgorithm(payload.algorithm, payload.input || {});
            return { processed: true, algorithmTriggered: payload.algorithm, result: execution };
          }
      }

      return { processed: false, error: 'Unknown webhook trigger' };

    } catch (error) {
      return { 
        processed: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }
}

// Global webhook integrator instance
export const algorithmWebhookIntegrator = new AlgorithmWebhookIntegrator();

// Convenient functions for external use
export async function executeDCSWebhook(input: {
  dreamDescription: string;
  dreamerProfile: Record<string, unknown>;
  businessContext: Record<string, unknown>;
}) {
  return algorithmWebhookIntegrator.executeDCS(input);
}

export async function executeVELAWebhook(input: {
  visionStatement: string;
  leaderProfile: Record<string, unknown>;
  teamContext: Record<string, unknown>;
}) {
  return algorithmWebhookIntegrator.executeVELA(input);
}

export async function executeHEARTWebhook(input: {
  decisionContext: string;
  achievementGoals: Record<string, unknown>;
  stakeholderAnalysis: Record<string, unknown>;
}) {
  return algorithmWebhookIntegrator.executeHEART(input);
}

export async function executeAllAlgorithmsWebhook(input: {
  businessContext: Record<string, unknown>;
  userProfile: Record<string, unknown>;
  goals: Record<string, unknown>;
}) {
  return algorithmWebhookIntegrator.executeFullAlgorithmSuite(input);
}

export async function getAlgorithmStatusWebhook() {
  return algorithmWebhookIntegrator.getAlgorithmStatus();
}

export async function processWebhook(payload: WebhookPayload) {
  return algorithmWebhookIntegrator.processIncomingWebhook(payload);
}