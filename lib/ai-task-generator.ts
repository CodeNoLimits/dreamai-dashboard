// AI-Powered Task Generation System
// Inspired by the provided component's task generation capabilities

export interface GeneratedTask {
  id: string;
  title: string;
  team: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Done';
  day: string | number;
  description?: string;
  estimatedHours?: number;
}

export interface TaskGenerationRequest {
  mainObjective: string;
  context?: string;
  teamConstraints?: string[];
  priorityFocus?: 'speed' | 'quality' | 'innovation';
  timeframe?: string;
}

export interface TaskGenerationResult {
  success: boolean;
  tasks: GeneratedTask[];
  totalTasks: number;
  estimatedDuration: string;
  error?: string;
}

// Available teams (matching our existing system)
export const AVAILABLE_TEAMS = [
  'DevOps',
  'Backend', 
  'Frontend',
  'AI',
  'Product',
  'Marketing',
  'Business Development',
  'Technical Development',
  'Monitoring & Analytics'
];

export class AITaskGenerator {
  private webhookEndpoints = {
    coordinator: 'http://localhost:3333/api/task-generation',
    n8n: 'http://localhost:5678/webhook/tasks',
    analytics: 'http://localhost:3334/task-tracking'
  };

  // Generate tasks using AI (placeholder for integration with AI service)
  async generateTasks(request: TaskGenerationRequest): Promise<TaskGenerationResult> {
    try {
      console.log('🎯 Generating AI-powered task breakdown for:', request.mainObjective);

      // Simulate AI task generation (in real implementation, this would call an AI service)
      const generatedTasks = await this.simulateTaskGeneration(request);

      // Send webhook notifications
      await this.notifyTaskGeneration(request, generatedTasks);

      return {
        success: true,
        tasks: generatedTasks,
        totalTasks: generatedTasks.length,
        estimatedDuration: this.calculateEstimatedDuration(generatedTasks),
        error: undefined
      };

    } catch (error) {
      return {
        success: false,
        tasks: [],
        totalTasks: 0,
        estimatedDuration: '0 days',
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  private async simulateTaskGeneration(request: TaskGenerationRequest): Promise<GeneratedTask[]> {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const baseTaskTemplates = [
      {
        title: 'Research and analysis phase',
        team: 'Product',
        priority: 'High' as const,
        estimatedHours: 8
      },
      {
        title: 'Design system architecture',
        team: 'Backend',
        priority: 'High' as const,
        estimatedHours: 16
      },
      {
        title: 'Create UI/UX mockups',
        team: 'Frontend',
        priority: 'Medium' as const,
        estimatedHours: 12
      },
      {
        title: 'Implement core algorithms',
        team: 'AI',
        priority: 'High' as const,
        estimatedHours: 24
      },
      {
        title: 'Setup deployment pipeline',
        team: 'DevOps',
        priority: 'Medium' as const,
        estimatedHours: 6
      },
      {
        title: 'Create marketing strategy',
        team: 'Marketing',
        priority: 'Low' as const,
        estimatedHours: 4
      }
    ];

    // Generate contextual tasks based on the main objective
    const contextualTasks = this.generateContextualTasks(request.mainObjective);
    
    // Combine templates with contextual tasks
    const allTasks = [...baseTaskTemplates, ...contextualTasks];

    // Apply filters based on request parameters
    let filteredTasks = allTasks;
    
    if (request.teamConstraints && request.teamConstraints.length > 0) {
      filteredTasks = allTasks.filter(task => 
        request.teamConstraints!.includes(task.team)
      );
    }

    if (request.priorityFocus) {
      filteredTasks = this.adjustPrioritiesBasedOnFocus(filteredTasks, request.priorityFocus);
    }

    // Convert to GeneratedTask format
    return filteredTasks.map((task, index) => ({
      id: `AI-TASK-${Date.now()}-${index}`,
      title: `${request.mainObjective}: ${task.title}`,
      team: task.team,
      priority: task.priority,
      status: 'To Do' as const,
      day: 'TBD',
      description: `Generated task for ${request.mainObjective}`,
      estimatedHours: task.estimatedHours
    }));
  }

  private generateContextualTasks(objective: string): Array<{
    title: string;
    team: string;
    priority: 'High' | 'Medium' | 'Low';
    estimatedHours: number;
  }> {
    const objectiveLower = objective.toLowerCase();
    const contextualTasks = [];

    // AI/ML related tasks
    if (objectiveLower.includes('ai') || objectiveLower.includes('algorithm') || objectiveLower.includes('ml')) {
      contextualTasks.push(
        {
          title: 'Train and validate ML models',
          team: 'AI',
          priority: 'High' as const,
          estimatedHours: 20
        },
        {
          title: 'Optimize algorithm performance',
          team: 'AI',
          priority: 'Medium' as const,
          estimatedHours: 12
        },
        {
          title: 'Implement AI monitoring dashboard',
          team: 'Monitoring & Analytics',
          priority: 'Medium' as const,
          estimatedHours: 8
        }
      );
    }

    // Platform/SaaS related tasks
    if (objectiveLower.includes('platform') || objectiveLower.includes('saas') || objectiveLower.includes('service')) {
      contextualTasks.push(
        {
          title: 'Design scalable platform architecture',
          team: 'Technical Development',
          priority: 'High' as const,
          estimatedHours: 16
        },
        {
          title: 'Implement user authentication system',
          team: 'Backend',
          priority: 'High' as const,
          estimatedHours: 10
        },
        {
          title: 'Create subscription management',
          team: 'Business Development',
          priority: 'Medium' as const,
          estimatedHours: 12
        }
      );
    }

    // Revenue/business related tasks
    if (objectiveLower.includes('revenue') || objectiveLower.includes('monetiz') || objectiveLower.includes('business')) {
      contextualTasks.push(
        {
          title: 'Develop pricing strategy',
          team: 'Business Development',
          priority: 'High' as const,
          estimatedHours: 6
        },
        {
          title: 'Setup payment processing',
          team: 'Backend',
          priority: 'High' as const,
          estimatedHours: 8
        },
        {
          title: 'Create revenue analytics dashboard',
          team: 'Monitoring & Analytics',
          priority: 'Medium' as const,
          estimatedHours: 10
        }
      );
    }

    return contextualTasks;
  }

  private adjustPrioritiesBasedOnFocus(
    tasks: Array<{title: string; team: string; priority: 'High' | 'Medium' | 'Low'; estimatedHours: number}>,
    focus: 'speed' | 'quality' | 'innovation'
  ) {
    return tasks.map(task => {
      let adjustedPriority = task.priority;

      switch (focus) {
        case 'speed':
          // Prioritize DevOps, simple implementations
          if (task.team === 'DevOps' || task.estimatedHours <= 8) {
            adjustedPriority = 'High';
          }
          break;
        case 'quality':
          // Prioritize testing, documentation, review processes
          if (task.title.includes('test') || task.title.includes('review') || task.title.includes('documentation')) {
            adjustedPriority = 'High';
          }
          break;
        case 'innovation':
          // Prioritize AI, research, experimentation
          if (task.team === 'AI' || task.title.includes('research') || task.title.includes('experiment')) {
            adjustedPriority = 'High';
          }
          break;
      }

      return { ...task, priority: adjustedPriority };
    });
  }

  private calculateEstimatedDuration(tasks: GeneratedTask[]): string {
    const totalHours = tasks.reduce((sum, task) => sum + (task.estimatedHours || 8), 0);
    const days = Math.ceil(totalHours / 8); // Assuming 8-hour work days
    
    if (days === 1) return '1 day';
    if (days < 7) return `${days} days`;
    if (days < 30) return `${Math.ceil(days / 7)} weeks`;
    return `${Math.ceil(days / 30)} months`;
  }

  private async notifyTaskGeneration(request: TaskGenerationRequest, tasks: GeneratedTask[]): Promise<void> {
    const webhookPayload = {
      action: 'tasks_generated',
      objective: request.mainObjective,
      task_count: tasks.length,
      estimated_duration: this.calculateEstimatedDuration(tasks),
      timestamp: new Date().toISOString(),
      source: 'ai_task_generator'
    };

    await Promise.allSettled(
      Object.values(this.webhookEndpoints).map(async (endpoint) => {
        try {
          await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(webhookPayload)
          });
        } catch (error) {
          console.log(`Task generation webhook failed for ${endpoint}:`, error);
        }
      })
    );
  }

  // Quick task generation for common objectives
  async generateQuickTasks(objective: string): Promise<GeneratedTask[]> {
    const result = await this.generateTasks({
      mainObjective: objective,
      priorityFocus: 'speed'
    });
    
    return result.tasks;
  }

  // Get task generation templates
  getTaskTemplates(): Record<string, TaskGenerationRequest> {
    return {
      'ai_platform_development': {
        mainObjective: 'Develop AI-powered platform',
        context: 'DreamAI platform development with focus on proprietary algorithms',
        teamConstraints: ['AI', 'Backend', 'Frontend', 'DevOps'],
        priorityFocus: 'innovation',
        timeframe: '3 months'
      },
      'revenue_optimization': {
        mainObjective: 'Optimize revenue streams for €10K MRR target',
        context: 'Multiple revenue streams including SaaS, consulting, and commissions',
        teamConstraints: ['Business Development', 'Marketing', 'Backend'],
        priorityFocus: 'speed',
        timeframe: '6 weeks'
      },
      'algorithm_deployment': {
        mainObjective: 'Deploy and optimize 13 proprietary algorithms',
        context: 'DCS, VELA, HEART, and 10 additional algorithms for competitive advantage',
        teamConstraints: ['AI', 'Technical Development', 'Monitoring & Analytics'],
        priorityFocus: 'quality',
        timeframe: '8 weeks'
      },
      'international_expansion': {
        mainObjective: 'Expand to France-Israel business corridor',
        context: 'Cross-border business development and cultural adaptation',
        teamConstraints: ['Business Development', 'Marketing', 'Product'],
        priorityFocus: 'innovation',
        timeframe: '4 months'
      }
    };
  }
}

// Global AI task generator instance
export const aiTaskGenerator = new AITaskGenerator();

// Convenient functions for external use
export async function generateAITasks(request: TaskGenerationRequest): Promise<TaskGenerationResult> {
  return aiTaskGenerator.generateTasks(request);
}

export async function generateQuickTasks(objective: string): Promise<GeneratedTask[]> {
  return aiTaskGenerator.generateQuickTasks(objective);
}

export function getTaskTemplates(): Record<string, TaskGenerationRequest> {
  return aiTaskGenerator.getTaskTemplates();
}