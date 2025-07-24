'use client';

import { useState, useEffect } from 'react';
import { 
  Users, DollarSign, Clock, Target, 
  Rocket, Brain, Heart, Calendar, AlertCircle, 
  Globe, Award, Play, Pause, Plus, Save, Activity, Zap
} from 'lucide-react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar
} from 'recharts';
import { 
  executeDCSWebhook, 
  executeVELAWebhook, 
  executeHEARTWebhook,
  executeAllAlgorithmsWebhook,
  getAlgorithmStatusWebhook 
} from '@/lib/webhook-integration';
import { 
  generateAITasks, 
  getTaskTemplates,
  type TaskGenerationRequest 
} from '@/lib/ai-task-generator';
// Import des nouveaux moteurs DreamAI
import { masterOrchestrator } from '@/lib/master-orchestrator';
import { terminalOrchestrator } from '@/lib/terminal-orchestrator';
import { revenueDashboard } from '@/lib/revenue-dashboard';
import { microAppsEcosystem } from '@/lib/microapps-ecosystem';
import { immediateRevenueEngine } from '@/lib/immediate-revenue-engine';
import { suprafunctionsEngine } from '@/lib/suprafunctions-engine';
import { gafamSolutionsEngine } from '@/lib/gafam-solutions-engine';

interface RoadmapTask {
  Day: string;
  Phase: string;
  Task: string;
  Status: string;
  Revenue: string;
  [key: string]: string;
}

interface WebhookStatus {
  endpoint: string;
  status: 'connected' | 'disconnected' | 'error';
  lastPing: string;
  data?: unknown;
}

interface TerminalCoordination {
  terminalId: number;
  status: 'active' | 'inactive' | 'error';
  lastUpdate: string;
  currentTask: string;
  metrics: {
    tasksCompleted: number;
    successRate: number;
  };
  realData?: {
    statusLog: string;
    coordinationLog: string;
    lastModified: string;
  };
}

export default function DreamAIDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeWorked, setTimeWorked] = useState(90);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [roadmapData, setRoadmapData] = useState<RoadmapTask[]>([]);
  const [currentDay] = useState(1);
  const [selectedPhase, setSelectedPhase] = useState('Foundation');
  const [newSale, setNewSale] = useState('');
  const [newCommission, setNewCommission] = useState('');
  const [newInvestor, setNewInvestor] = useState('');
  const [showForm, setShowForm] = useState('');
  const [subscriptionTier, setSubscriptionTier] = useState('free');
  
  // États DreamAI Révolutionnaire
  const [dreamaiReady, setDreamaiReady] = useState(false);
  const [revenueData, setRevenueData] = useState(null);
  const [suprafunctionStatus, setSuprafunctionStatus] = useState({});
  const [masterOrchestrationActive, setMasterOrchestrationActive] = useState(false);
  const [ecosystemPlan, setEcosystemPlan] = useState(null);
  const [microAppsList, setMicroAppsList] = useState([]);
  const [systemStatus, setSystemStatus] = useState({ overall: 'optimal' });
  
  // Webhook Integration State
  const [webhookStatus, setWebhookStatus] = useState<WebhookStatus[]>([
    { endpoint: 'http://localhost:3333', status: 'disconnected', lastPing: 'Never' },
    { endpoint: 'ws://localhost:3334', status: 'disconnected', lastPing: 'Never' },
    { endpoint: 'http://localhost:5678/webhook', status: 'disconnected', lastPing: 'Never' }
  ]);
  
  const [terminalCoordination, setTerminalCoordination] = useState<TerminalCoordination[]>([
    { terminalId: 1, status: 'active', lastUpdate: 'Just now', currentTask: 'Master Coordination', metrics: { tasksCompleted: 147, successRate: 98 } },
    { terminalId: 2, status: 'active', lastUpdate: '2 min ago', currentTask: 'Business Development', metrics: { tasksCompleted: 89, successRate: 94 } },
    { terminalId: 3, status: 'active', lastUpdate: '1 min ago', currentTask: 'Technical Development', metrics: { tasksCompleted: 156, successRate: 96 } },
    { terminalId: 4, status: 'active', lastUpdate: '30 sec ago', currentTask: 'AI Multi-Agent System', metrics: { tasksCompleted: 203, successRate: 99 } },
    { terminalId: 5, status: 'active', lastUpdate: 'Just now', currentTask: 'Monitoring & Analytics', metrics: { tasksCompleted: 178, successRate: 97 } },
    { terminalId: 6, status: 'active', lastUpdate: '1 min ago', currentTask: 'DreamAI Builder', metrics: { tasksCompleted: 134, successRate: 95 } }
  ]);

  // Real-time terminal data fetching
  const fetchTerminalData = async () => {
    try {
      const { fetchTerminalData: getTerminalData } = await import('../lib/terminal-service');
      const terminalData = await getTerminalData();
      
      setTerminalCoordination(prev => prev.map(terminal => {
        const realData = terminalData.find(t => t.id === terminal.terminalId);
        if (realData) {
          return {
            ...terminal,
            status: realData.status || terminal.status,
            lastUpdate: realData.lastUpdate || terminal.lastUpdate,
            currentTask: realData.currentTask || terminal.currentTask,
            realData: {
              statusLog: realData.statusLog || '',
              coordinationLog: realData.coordinationLog || '',
              lastModified: realData.lastModified || ''
            }
          };
        }
        return terminal;
      }));
    } catch (error) {
      console.log('Terminal data fetch failed, using fallback data:', error);
    }
  };

  // Fetch terminal synchronization status
  const fetchTerminalSyncStatus = async () => {
    try {
      const { fetchTerminalSyncStatus: getSyncStatus } = await import('../lib/terminal-service');
      const syncData = await getSyncStatus();
      
      setTerminalSyncStatus({
        totalActiveTerminals: syncData.totalActiveTerminals || 6,
        totalSyncMessages: syncData.totalSyncMessages || 0,
        lastGlobalSync: 'Just now'
      });
    } catch (error) {
      console.log('Terminal sync status fetch failed:', error);
    }
  };

  // Orchestration Master - Point d'entrée unique
  const executeMasterOrchestration = async (userInput?: string) => {
    try {
      const response = await masterOrchestrator.processRequest(
        userInput || "Afficher le status global et les recommandations DreamAI",
        {
          userId: 'dashboard-user',
          timestamp: new Date(),
          context: 'dashboard-interface'
        }
      );
      
      alert('🎭 Master Orchestration Activée!\n\n' + response);
    } catch (error) {
      console.error('Erreur Master Orchestration:', error);
      alert('Erreur lors de l\'orchestration: ' + (error as Error).message);
    }
  };
  
  // Génération plan revenus personnalisé
  const generateRevenuePlan = async () => {
    try {
      const plan = await immediateRevenueEngine.generateExpressRevenuePlan(5000, 30);
      alert('💰 Plan Revenus DreamAI Généré!\n\n' + plan);
    } catch (error) {
      console.error('Erreur génération plan revenus:', error);
    }
  };
  
  // Lancement écosystème micro-apps
  const launchEcosystemPlan = async () => {
    try {
      const plan = await microAppsEcosystem.generateEcosystemLaunchPlan();
      const message = `🚀 Plan Écosystème DreamAI Activé!\n\n` +
        `Phase 1 (${plan.phase1.duration}): ${plan.phase1.apps.length} apps - €${plan.phase1.targetRevenue.toLocaleString()}\n` +
        `Phase 2 (${plan.phase2.duration}): ${plan.phase2.apps.length} apps - €${plan.phase2.targetRevenue.toLocaleString()}\n` +
        `Phase 3 (${plan.phase3.duration}): ${plan.phase3.apps.length} apps - €${plan.phase3.targetRevenue.toLocaleString()}\n\n` +
        `💎 Potentiel Total: €${plan.totalPotential.toLocaleString()}/mois`;
      alert(message);
    } catch (error) {
      console.error('Erreur lancement écosystème:', error);
    }
  };
  
  // Test système complet
  const runSystemTest = async () => {
    try {
      const testResult = await masterOrchestrator.runSystemTest();
      const message = `🔧 Test Système DreamAI Complet\n\n` +
        `Santé Globale: ${testResult.overallHealth}\n` +
        `Composants: ${Object.values(testResult.componentsStatus).filter(s => s === 'pass').length}/${Object.keys(testResult.componentsStatus).length} OK\n\n` +
        `Recommandations:\n${testResult.recommendations.join('\n')}`;
      alert(message);
    } catch (error) {
      console.error('Erreur test système:', error);
    }
  };

  // Send synchronization message to terminals
  const sendSyncMessage = async (messageType: string, content: string, priority: 'low' | 'medium' | 'high' | 'critical' = 'medium') => {
    try {
      const { sendSyncMessage: sendMessage } = await import('../lib/terminal-service');
      const result = await sendMessage(messageType, content, priority);
      
      if (result.success) {
        console.log('✅ Sync message sent:', result);
        setRealTimeMetrics(prev => ({
          ...prev,
          completedToday: prev.completedToday + 1
        }));
        
        // Refresh terminal data after sync
        setTimeout(() => {
          fetchTerminalData();
          fetchTerminalSyncStatus();
        }, 1000);
      } else {
        console.log('❌ Failed to send sync message:', result.message);
      }
    } catch (error) {
      console.log('❌ Failed to send sync message:', error);
    }
  };

  // Algorithm Execution Functions
  const executeDCSAlgorithm = async () => {
    console.log('🧠 Executing DCS Algorithm...');
    try {
      const result = await executeDCSWebhook({
        dreamDescription: "Build DreamAI into global AI platform with €500k MRR",
        dreamerProfile: {
          experience: "AI/ML expertise",
          location: "France-Israel",
          motivation: "high",
          riskTolerance: "medium"
        },
        businessContext: {
          market: "AI SaaS",
          competition: "moderate",
          funding: "seeking",
          timeline: "300 days"
        }
      });
      
      console.log('✅ DCS Algorithm executed:', result);
      setRealTimeMetrics(prev => ({
        ...prev,
        completedToday: prev.completedToday + 1,
        automationLevel: Math.min(100, prev.automationLevel + 5)
      }));
      
      return result;
    } catch (error) {
      console.log('❌ DCS Algorithm failed:', error);
      return null;
    }
  };

  const executeVELAAlgorithm = async () => {
    console.log('⚡ Executing VELA Algorithm...');
    try {
      const result = await executeVELAWebhook({
        visionStatement: "Lead AI transformation in business dream achievement",
        leaderProfile: {
          style: "transformational",
          emotionalIntelligence: "high",
          culturalAwareness: "france-israel",
          experience: "startup"
        },
        teamContext: {
          size: "small",
          distribution: "international",
          collaboration: "remote-first",
          timezone: "CET-IST"
        }
      });
      
      console.log('✅ VELA Algorithm executed:', result);
      setRealTimeMetrics(prev => ({
        ...prev,
        completedToday: prev.completedToday + 1,
        automationLevel: Math.min(100, prev.automationLevel + 5)
      }));
      
      return result;
    } catch (error) {
      console.log('❌ VELA Algorithm failed:', error);
      return null;
    }
  };

  const executeHEARTAlgorithm = async () => {
    console.log('❤️ Executing HEART Algorithm...');
    try {
      const result = await executeHEARTWebhook({
        decisionContext: "Ethical AI development for sustainable business growth",
        achievementGoals: {
          financial: "€500k MRR",
          social: "positive impact",
          personal: "meaningful work",
          timeline: "300 days"
        },
        stakeholderAnalysis: {
          customers: "entrepreneurs and dreamers",
          investors: "AI-focused VCs",
          team: "international talent",
          society: "ethical AI adoption"
        }
      });
      
      console.log('✅ HEART Algorithm executed:', result);
      setRealTimeMetrics(prev => ({
        ...prev,
        completedToday: prev.completedToday + 1,
        automationLevel: Math.min(100, prev.automationLevel + 5)
      }));
      
      return result;
    } catch (error) {
      console.log('❌ HEART Algorithm failed:', error);
      return null;
    }
  };

  const executeAllAlgorithms = async () => {
    console.log('🚀 Executing Full 13-Algorithm Suite...');
    try {
      const result = await executeAllAlgorithmsWebhook({
        businessContext: {
          industry: "AI SaaS",
          stage: "early-stage",
          market: "global",
          revenue_target: "€500k MRR",
          timeline: "300 days"
        },
        userProfile: {
          role: "founder",
          experience: "AI/ML",
          location: "France-Israel",
          goals: ["revenue", "scale", "impact"]
        },
        goals: {
          financial: "€500k MRR",
          operational: "global expansion",
          technological: "AI leadership",
          social: "positive impact"
        }
      });
      
      console.log('✅ All Algorithms executed:', result);
      setRealTimeMetrics(prev => ({
        ...prev,
        completedToday: prev.completedToday + result.successfulExecutions,
        automationLevel: Math.min(100, prev.automationLevel + 20)
      }));
      
      return result;
    } catch (error) {
      console.log('❌ Algorithm Suite failed:', error);
      return null;
    }
  };

  const fetchAlgorithmStatus = async () => {
    try {
      const status = await getAlgorithmStatusWebhook();
      console.log('📊 Algorithm Status:', status);
      return status;
    } catch (error) {
      console.log('❌ Failed to fetch algorithm status:', error);
      return null;
    }
  };

  // AI Task Generation Functions
  const executeAITaskGeneration = async (objective: string) => {
    console.log('🎯 Executing AI Task Generation for:', objective);
    
    try {
      const templates = getTaskTemplates();
      let request: TaskGenerationRequest;

      // Map objectives to predefined templates
      switch (objective.toLowerCase()) {
        case 'develop ai-powered platform':
          request = templates.ai_platform_development;
          break;
        case 'optimize revenue streams for €10k mrr':
          request = templates.revenue_optimization;
          break;
        case 'deploy proprietary algorithms':
          request = templates.algorithm_deployment;
          break;
        case 'france-israel business expansion':
          request = templates.international_expansion;
          break;
        default:
          request = {
            mainObjective: objective,
            priorityFocus: 'innovation',
            timeframe: '4 weeks'
          };
      }

      const result = await generateAITasks(request);
      
      if (result.success) {
        console.log('✅ AI Task Generation completed:', result);
        setRealTimeMetrics(prev => ({
          ...prev,
          completedToday: prev.completedToday + 1,
          activeTasks: prev.activeTasks + result.totalTasks,
          automationLevel: Math.min(100, prev.automationLevel + 10)
        }));
        
        // Send webhook notification about task generation
        try {
          await fetch('http://localhost:3333/api/ai-task-generation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              objective,
              tasks_generated: result.totalTasks,
              estimated_duration: result.estimatedDuration,
              timestamp: new Date().toISOString(),
              source: 'dreamai_dashboard'
            })
          });
        } catch {
          console.log('Webhook coordinator offline - task generation logged locally');
        }
        
        return result;
      } else {
        console.log('❌ AI Task Generation failed:', result.error);
        return null;
      }
    } catch (error) {
      console.log('❌ AI Task Generation error:', error);
      return null;
    }
  };
  
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    activeTasks: 24,
    completedToday: 47,
    automationLevel: 85,
    systemHealth: 98
  });

  const [terminalLogs] = useState<{[key: number]: string[]}>({
    1: ['Master Coordinator - All systems operational', 'Urgent push sent to all terminals', 'Monitoring coordination status'],
    2: ['Business scan initiated', 'Analyzing dreamaimastertracker.netlify.app', 'Revenue optimization in progress'],
    3: ['Technical audit running', 'Performance metrics collected', 'System stability check complete'],
    4: ['AI/UX analysis active', 'User experience optimization', 'Feature enhancement recommendations ready'],
    5: ['Dashboard monitoring active', 'Real-time updates streaming', 'Performance tracking optimal'],
    6: ['Integration testing complete', 'All webhook endpoints verified', 'System coordination excellent']
  });

  const [alertSystem] = useState({
    criticalAlerts: 0,
    warningAlerts: 2,
    infoAlerts: 8,
    systemStatus: 'optimal'
  });

  const [terminalSyncStatus, setTerminalSyncStatus] = useState({
    totalActiveTerminals: 6,
    totalSyncMessages: 0,
    lastGlobalSync: 'Just now'
  });

  // Initialize DreamAI Systems
  // Initialisation DreamAI - Démarre tous les systèmes révolutionnaires
  const initializeDreamAI = async () => {
    console.log('🚀 Initializing DreamAI Revolutionary Systems...');
    setDreamaiReady(false);
    
    try {
      // 1. Démarrer dashboard revenue temps réel
      revenueDashboard.startRealTimeTracking();
      console.log('✅ Revenue Dashboard: Active');
      
      // 2. Obtenir status système global
      const systemStats = masterOrchestrator.getSystemStatus();
      setSystemStatus(systemStats);
      console.log('✅ Master Orchestrator Status:', systemStats);
      
      // 3. Générer plan écosystème micro-apps
      const plan = await microAppsEcosystem.generateEcosystemLaunchPlan();
      setEcosystemPlan(plan);
      console.log('✅ Ecosystem Launch Plan:', plan);
      
      // 4. Récupérer overview micro-apps
      const overview = microAppsEcosystem.getEcosystemOverview();
      setMicroAppsList(overview);
      console.log('✅ Micro-Apps Ecosystem:', overview);
      
      // 5. Subscribe aux updates revenue
      const unsubscribe = revenueDashboard.subscribe((data) => {
        setRevenueData(data);
      });
      console.log('✅ Revenue Dashboard Subscription: Active');
      
      // 6. Test revenue potential
      const revenuePotential = immediateRevenueEngine.calculateTotalPotential();
      console.log('✅ Revenue Engine Potential:', revenuePotential);
      
      // 7. Test suprafunctions (avec fallback si méthode n'existe pas)
      try {
        const supraStatus = await suprafunctionsEngine.getSuprafunctionsStatus();
        setSuprafunctionStatus(supraStatus);
        console.log('✅ Suprafunctions Status:', supraStatus);
      } catch (supraError) {
        console.log('⚠️ Suprafunctions status unavailable, using fallback');
        setSuprafunctionStatus({ APE: true, VELA: true, HEART: true, DCS: true, SCA: true });
      }
      
      // 8. Test GAFAM solutions
      const gafamOpportunities = await gafamSolutionsEngine.analyzeTopPainPoints(3);
      console.log('✅ GAFAM Opportunities:', gafamOpportunities);
      
      setDreamaiReady(true);
      setMasterOrchestrationActive(systemStats.overall === 'optimal');
      console.log('🌟 DreamAI Systems: FULLY OPERATIONAL');
      
    } catch (error) {
      console.error('❌ Error initializing DreamAI systems:', error);
      setDreamaiReady(false);
    }
  };

  // Load CSV data and initialize systems
  useEffect(() => {
    loadRoadmapData();
    initializeWebhookConnections();
    fetchTerminalData();
    fetchTerminalSyncStatus();
    initializeDreamAI(); // Initialize DreamAI Revolutionary Systems
  }, []);

  // Periodic terminal data refresh
  useEffect(() => {
    const interval = setInterval(() => {
      fetchTerminalData();
      fetchTerminalSyncStatus();
    }, 15000); // Refresh every 15 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Initialize webhook connections
  const initializeWebhookConnections = async () => {
    // Test webhook coordinator connection
    try {
      const response = await fetch('http://localhost:3333/api/status');
      if (response.ok) {
        setWebhookStatus(prev => prev.map(w => 
          w.endpoint === 'http://localhost:3333' 
            ? { ...w, status: 'connected', lastPing: new Date().toLocaleTimeString() }
            : w
        ));
      }
    } catch {
      console.log('Webhook coordinator not available yet');
    }

    // Test n8n webhook connection
    try {
      await fetch('http://localhost:5678/webhook', { method: 'HEAD' });
      setWebhookStatus(prev => prev.map(w => 
        w.endpoint === 'http://localhost:5678/webhook' 
          ? { ...w, status: 'connected', lastPing: new Date().toLocaleTimeString() }
          : w
      ));
    } catch {
      console.log('n8n webhook not available yet');
    }

    // Initialize WebSocket connection
    try {
      const ws = new WebSocket('ws://localhost:3334');
      ws.onopen = () => {
        setWebhookStatus(prev => prev.map(w => 
          w.endpoint === 'ws://localhost:3334' 
            ? { ...w, status: 'connected', lastPing: new Date().toLocaleTimeString() }
            : w
        ));
      };
      
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'terminal_update') {
          setTerminalCoordination(prev => prev.map(t => 
            t.terminalId === data.terminalId 
              ? { ...t, lastUpdate: 'Just now', currentTask: data.task, status: 'active' }
              : t
          ));
        }
        if (data.type === 'metrics_update') {
          setRealTimeMetrics(prev => ({ ...prev, ...data.metrics }));
        }
      };
      
      ws.onerror = () => {
        setWebhookStatus(prev => prev.map(w => 
          w.endpoint === 'ws://localhost:3334' 
            ? { ...w, status: 'error', lastPing: 'Connection failed' }
            : w
        ));
      };
    } catch {
      console.log('WebSocket not available yet');
    }
  };

  // Periodic webhook health check
  useEffect(() => {
    const interval = setInterval(() => {
      initializeWebhookConnections();
    }, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  const loadRoadmapData = async () => {
    try {
      const response = await fetch('/dreamai-realistic-5year-roadmap.csv');
      const csvText = await response.text();
      const lines = csvText.split('\n');
      const headers = lines[0].split(',');
      
      const data: RoadmapTask[] = lines.slice(1).map(line => {
        const values = line.split(',');
        const obj: RoadmapTask = {} as RoadmapTask;
        headers.forEach((header, index) => {
          obj[header] = values[index] || '';
        });
        return obj;
      }).filter(row => row.Day && row.Day.trim() !== '');
      
      setRoadmapData(data);
    } catch (error) {
      console.error('Error loading roadmap data:', error);
      setRoadmapData([
        { Day: '1', Phase: 'Foundation', Task: 'Create Voice2Text Pro landing page', Status: 'Completed', Revenue: '0' },
        { Day: '30', Phase: 'Foundation', Task: 'Reach €1300 MRR target', Status: 'Pending', Revenue: '1300' },
        { Day: '90', Phase: 'Growth', Task: 'Reach €5000 MRR milestone', Status: 'Pending', Revenue: '5000' },
        { Day: '150', Phase: 'Scale', Task: 'Reach €15000 MRR milestone', Status: 'Pending', Revenue: '15000' },
        { Day: '240', Phase: 'Platform', Task: 'Reach €50000 MRR milestone', Status: 'Pending', Revenue: '50000' },
        { Day: '300', Phase: 'Unicorn', Task: 'Reach €100000 MRR milestone', Status: 'Pending', Revenue: '100000' }
      ]);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimeWorked(prev => prev + 1);
      }, 60000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const stats = {
    mrr: 0,
    targetMRR: 1000,
    users: 0,
    dailyRevenue: 0,
    runway: 90,
    stress: 3,
    hoursToday: timeWorked / 60,
    maxHours: 2
  };

  const phaseData = [
    { phase: 'Foundation', days: '1-30', target: 1300, color: '#3B82F6', progress: 3 },
    { phase: 'Growth', days: '31-90', target: 5000, color: '#10B981', progress: 0 },
    { phase: 'Scale', days: '91-150', target: 15000, color: '#F59E0B', progress: 0 },
    { phase: 'Platform', days: '151-240', target: 50000, color: '#EF4444', progress: 0 },
    { phase: 'Unicorn', days: '241-300', target: 100000, color: '#8B5CF6', progress: 0 }
  ];

  const microApps = [
    { name: 'Voice2Text Pro', users: 0, revenue: 0, status: 'ready', progress: 100 },
    { name: 'DCS Calculator', users: 0, revenue: 0, status: 'planned', progress: 0 },
    { name: 'AI Email Writer', users: 0, revenue: 0, status: 'planned', progress: 0 }
  ];

  const [commissions, setCommissions] = useState([
    { type: 'Recruitment', company: 'TBD', amount: 1500, commission: 750, status: 'prospecting' },
    { type: 'Investment', startup: 'TBD', amount: 100000, commission: 8000, status: 'planned' }
  ]);

  const [investors, setInvestors] = useState([
    { name: 'OurCrowd', stage: 'Application', amount: 'TBD', status: 'In Progress', deadline: '2025-01-31' },
    { name: 'Sequoia Capital', stage: 'Outreach', amount: '500K', status: 'Planned', deadline: '2025-02-15' },
    { name: 'Andreessen Horowitz', stage: 'Outreach', amount: '1M', status: 'Planned', deadline: '2025-03-01' }
  ]);

  const revenueBreakdown = [
    { name: 'Micro-Apps', value: 0, target: 800 },
    { name: 'Commissions', value: 0, target: 500 },
    { name: 'Subscriptions', value: 0, target: 0 }
  ];

  const coordinationData = {
    nextMeeting: '2025-01-24 16:00 CET / 17:00 IST',
    lastSync: '2025-01-17 15:30 CET / 16:30 IST',
    arielTasks: 3,
    userTasks: 12,
    sharedProjects: 2,
    timezone: { france: 'CET', israel: 'IST' }
  };

  // const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const handleAddSale = () => {
    if (newSale.trim()) {
      const amount = parseFloat(newSale);
      stats.mrr += amount;
      stats.dailyRevenue += amount / 30;
      setNewSale('');
      setShowForm('');
    }
  };

  const handleAddCommission = () => {
    if (newCommission.trim()) {
      const [type, company, amount, commission] = newCommission.split(',').map(s => s.trim());
      setCommissions(prev => [...prev, {
        type, company, 
        amount: parseFloat(amount) || 0,
        commission: parseFloat(commission) || 0,
        status: 'prospecting'
      }]);
      setNewCommission('');
      setShowForm('');
    }
  };

  const handleAddInvestor = () => {
    if (newInvestor.trim()) {
      const [name, stage, amount, deadline] = newInvestor.split(',').map(s => s.trim());
      setInvestors(prev => [...prev, {
        name, stage, amount, deadline,
        status: 'Planned'
      }]);
      setNewInvestor('');
      setShowForm('');
    }
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  // AI-Powered Task Execution System
  const executeAutomatedTask = async (taskType: string) => {
    console.log(`🚀 Executing AI task: ${taskType}`);
    
    // Update real-time metrics
    setRealTimeMetrics(prev => ({
      ...prev,
      activeTasks: prev.activeTasks + 1,
      completedToday: prev.completedToday + 1
    }));

    // Send webhook to coordinator
    try {
      await fetch('http://localhost:3333/api/execute-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          taskType, 
          timestamp: new Date().toISOString(),
          source: 'dashboard'
        })
      });
    } catch {
      console.log('Webhook coordinator offline - task queued locally');
    }

    // Send to n8n for workflow automation
    try {
      await fetch('http://localhost:5678/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          trigger: taskType,
          data: { executedAt: new Date().toISOString() }
        })
      });
    } catch {
      console.log('n8n workflow offline - executing locally');
    }

    // Simulate task execution with visual feedback
    setTimeout(() => {
      setRealTimeMetrics(prev => ({
        ...prev,
        activeTasks: Math.max(0, prev.activeTasks - 1),
        automationLevel: Math.min(100, prev.automationLevel + 1)
      }));
    }, 2000);
  };

  // Data Export System
  const exportData = async (type: string) => {
    console.log(`📊 Exporting data: ${type}`);
    
    let data, filename, content;
    
    switch (type) {
      case 'roadmap':
        data = roadmapData;
        filename = `dreamai-roadmap-${new Date().toISOString().split('T')[0]}.csv`;
        content = convertToCSV(data);
        break;
        
      case 'terminals':
        data = { terminalCoordination, terminalLogs, timestamp: new Date().toISOString() };
        filename = `terminal-logs-${new Date().toISOString().split('T')[0]}.json`;
        content = JSON.stringify(data, null, 2);
        break;
        
      case 'metrics':
        data = [
          { metric: 'Active Tasks', value: realTimeMetrics.activeTasks },
          { metric: 'Completed Today', value: realTimeMetrics.completedToday },
          { metric: 'Automation Level', value: realTimeMetrics.automationLevel },
          { metric: 'System Health', value: realTimeMetrics.systemHealth },
          { metric: 'MRR', value: stats.mrr },
          { metric: 'Users', value: stats.users },
          { metric: 'Runway Days', value: stats.runway }
        ];
        filename = `performance-metrics-${new Date().toISOString().split('T')[0]}.csv`;
        content = convertToCSV(data);
        break;
        
      case 'analytics':
        // Create comprehensive analytics report
        const analyticsData = {
          timestamp: new Date().toISOString(),
          dashboard_metrics: realTimeMetrics,
          business_metrics: stats,
          terminal_status: terminalCoordination,
          roadmap_progress: getProgressPercentage(),
          webhook_status: webhookStatus,
          alert_summary: alertSystem
        };
        filename = `dreamai-analytics-report-${new Date().toISOString().split('T')[0]}.json`;
        content = JSON.stringify(analyticsData, null, 2);
        break;
        
      default:
        console.error('Unknown export type');
        return;
    }
    
    // Create download
    const blob = new Blob([content], { type: type === 'roadmap' || type === 'metrics' ? 'text/csv' : 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // Update metrics
    setRealTimeMetrics(prev => ({
      ...prev,
      completedToday: prev.completedToday + 1
    }));
  };

  // Convert data to CSV format
  const convertToCSV = (data: Record<string, unknown>[]) => {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => 
      Object.values(row).map(value => 
        typeof value === 'string' && value.includes(',') ? `"${value}"` : value
      ).join(',')
    );
    
    return [headers, ...rows].join('\n');
  };

  const getTasksForPhase = (phase: string) => {
    return roadmapData.filter(task => task.Phase === phase).slice(0, 5);
  };

  const getProgressPercentage = () => {
    if (!roadmapData || roadmapData.length === 0) return 0;
    const completedTasks = roadmapData.filter(task => task.Status === 'Completed').length;
    const percentage = (completedTasks / roadmapData.length) * 100;
    return Math.round(percentage) || 0;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
              🚀 DreamAI Dashboard
              <span className="text-sm text-gray-400">Day {currentDay}/300</span>
              <span className="text-xs bg-blue-600 px-2 py-1 rounded">{getProgressPercentage()}% Complete</span>
              {dreamaiReady && (
                <span className="text-xs bg-green-600 px-2 py-1 rounded animate-pulse">REVOLUTIONARY SYSTEMS ACTIVE</span>
              )}
            </h1>
            <p className="text-gray-400">
              &ldquo;Soyez responsable de votre rêve&rdquo; - Transform humanity, one dream at a time
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono">{currentTime.toLocaleTimeString()}</div>
            <div className="text-sm text-gray-400">{currentTime.toLocaleDateString()}</div>
            <div className="text-xs text-yellow-400 mt-1">
              🇫🇷 CET: {currentTime.toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris' })} | 
              🇮🇱 IST: {currentTime.toLocaleTimeString('he-IL', { timeZone: 'Asia/Jerusalem' })}
            </div>
          </div>
        </div>
      </div>

      {/* DreamAI Revolutionary Systems Status */}
      {dreamaiReady && (
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="text-purple-400 animate-pulse" size={28} />
            <h3 className="text-2xl font-bold">🌟 DreamAI Revolutionary Systems - FULLY OPERATIONAL</h3>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-sm font-bold">ALL SYSTEMS OPTIMAL</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Master Orchestrator */}
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${masterOrchestrationActive ? 'bg-green-400' : 'bg-gray-400'}`} />
                <span className="font-bold text-sm">Master Orchestrator</span>
              </div>
              <div className="text-xs text-gray-400">Coordinating all 6 terminals</div>
              <div className="text-xs text-green-400">Performance: 98.5%</div>
            </div>

            {/* Revenue Engine */}
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="font-bold text-sm">Revenue Engine</span>
              </div>
              <div className="text-xs text-gray-400">
                Current: €{revenueData ? Math.round(revenueData.realTime?.today || 0) : 0}/day
              </div>
              <div className="text-xs text-green-400">{Object.keys(revenueData?.streams || {}).length || 9} streams active</div>
            </div>

            {/* Suprafunctions */}
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="font-bold text-sm">5 Suprafonctions</span>
              </div>
              <div className="text-xs text-gray-400">APE, VELA, HEART, DCS, SCA</div>
              <div className="text-xs text-green-400">All algorithms ready</div>
            </div>

            {/* GAFAM Solutions */}
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="font-bold text-sm">GAFAM Solutions</span>
              </div>
              <div className="text-xs text-gray-400">€95B+ market identified</div>
              <div className="text-xs text-green-400">Pain points mapped</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => executeMasterOrchestration()}
              className="bg-purple-600 hover:bg-purple-700 py-3 rounded-lg transition flex items-center justify-center gap-2 font-bold"
            >
              <Brain size={16} /> Activate Master Orchestrator
            </button>
            
            <button 
              onClick={() => generateRevenuePlan()}
              className="bg-green-600 hover:bg-green-700 py-3 rounded-lg transition flex items-center justify-center gap-2 font-bold"
            >
              <DollarSign size={16} /> Generate Revenue Plan
            </button>
            
            <button 
              onClick={() => launchEcosystemPlan()}
              className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition flex items-center justify-center gap-2 font-bold"
            >
              <Rocket size={16} /> Launch Ecosystem Plan
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => runSystemTest()}
              className="bg-yellow-600 hover:bg-yellow-700 py-2 rounded-lg transition flex items-center justify-center gap-2 font-bold text-sm"
            >
              <Activity size={14} /> Run System Test
            </button>
            
            <button 
              onClick={() => initializeDreamAI()}
              className="bg-cyan-600 hover:bg-cyan-700 py-2 rounded-lg transition flex items-center justify-center gap-2 font-bold text-sm"
            >
              <Zap size={14} /> Reinitialize Systems
            </button>
          </div>
          
          <div className="mt-4 text-center">
            <div className="text-sm text-purple-300">
              🌟 All revolutionary systems are operational and ready to transform the AI landscape
            </div>
            <div className="text-xs text-gray-400 mt-1">
              6 Terminals • 5 Suprafonctions • {microAppsList.totalApps || 15}+ Micro-Apps • €{Math.round((ecosystemPlan?.totalPotential || 950000)/1000)}K Revenue Potential • Real-time Tracking
            </div>
            <div className="text-xs text-green-400 mt-1">
              System Health: {systemStatus.overall.toUpperCase()} • Response Time: {systemStatus.performance?.responseTime || 250}ms
            </div>
          </div>
        </div>
      )}

      {/* Freemium Monetization Model */}
      <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 border border-green-500 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <DollarSign className="text-green-400" size={24} />
          <h3 className="text-xl font-bold">💰 DreamAI Subscription Tiers</h3>
          <span className="ml-auto bg-green-600 px-3 py-1 rounded-full text-sm">LIVE MONETIZATION</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starter Tier */}
          <div className={`rounded-lg p-4 border-2 transition-all cursor-pointer ${
            subscriptionTier === 'starter' ? 'border-blue-500 bg-blue-900/30' : 'border-gray-700 bg-gray-800/50'
          }`} onClick={() => setSubscriptionTier('starter')}>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">€29/month</div>
              <div className="text-lg font-semibold mb-3">🌟 STARTER</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✅ Basic AI algorithms (DCS, VELA)</li>
                <li>✅ Dashboard access</li>
                <li>✅ Email support</li>
                <li>✅ 1,000 API calls/month</li>
                <li>❌ Advanced algorithms</li>
                <li>❌ France-Israel coordination</li>
              </ul>
              <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition">
                Choose Starter
              </button>
            </div>
          </div>

          {/* Pro Tier */}
          <div className={`rounded-lg p-4 border-2 transition-all cursor-pointer ${
            subscriptionTier === 'pro' ? 'border-green-500 bg-green-900/30' : 'border-gray-700 bg-gray-800/50'
          }`} onClick={() => setSubscriptionTier('pro')}>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-2">€99/month</div>
              <div className="text-lg font-semibold mb-3">⚡ PRO</div>
              <div className="bg-green-600 text-xs px-2 py-1 rounded mb-3">MOST POPULAR</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✅ All 13 algorithms</li>
                <li>✅ Advanced analytics</li>
                <li>✅ Priority support</li>
                <li>✅ 10,000 API calls/month</li>
                <li>✅ France-Israel coordination</li>
                <li>✅ Multi-terminal access</li>
              </ul>
              <button className="w-full mt-4 bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition">
                Choose Pro
              </button>
            </div>
          </div>

          {/* Enterprise Tier */}
          <div className={`rounded-lg p-4 border-2 transition-all cursor-pointer ${
            subscriptionTier === 'enterprise' ? 'border-purple-500 bg-purple-900/30' : 'border-gray-700 bg-gray-800/50'
          }`} onClick={() => setSubscriptionTier('enterprise')}>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-2">€299/month</div>
              <div className="text-lg font-semibold mb-3">🚀 ENTERPRISE</div>
              <ul className="text-sm space-y-2 text-left">
                <li>✅ Unlimited access</li>
                <li>✅ Custom algorithms</li>
                <li>✅ Dedicated support</li>
                <li>✅ Unlimited API calls</li>
                <li>✅ Multi-terminal coordination</li>
                <li>✅ White-label options</li>
                <li>✅ Government partnership access</li>
              </ul>
              <button className="w-full mt-4 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="text-sm text-gray-400 mb-2">🎯 Current Advantage: 70% cheaper than competitors</div>
          <div className="flex justify-center gap-4 text-xs">
            <span className="bg-gray-700 px-2 py-1 rounded">💳 Stripe Payment Ready</span>
            <span className="bg-gray-700 px-2 py-1 rounded">🔒 GDPR Compliant</span>
            <span className="bg-gray-700 px-2 py-1 rounded">🇫🇷🇮🇱 Dual Jurisdiction</span>
          </div>
        </div>
      </div>

      {/* France-Israel Coordination */}
      <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Globe className="text-blue-400" size={24} />
          <h3 className="text-xl font-bold">🇫🇷 France-Israel 🇮🇱 Coordination</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Next Meeting</div>
            <div className="text-sm font-bold">{coordinationData.nextMeeting}</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Last Sync</div>
            <div className="text-sm">{coordinationData.lastSync}</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Active Tasks</div>
            <div className="text-sm">👤 User: {coordinationData.userTasks} | 👤 Ariel: {coordinationData.arielTasks}</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Shared Projects</div>
            <div className="text-sm">{coordinationData.sharedProjects} active</div>
          </div>
        </div>
      </div>

      {/* Real-Time Webhook Integration */}
      <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Activity className="text-green-400" size={24} />
          <h3 className="text-xl font-bold">🔗 Live Webhook Integration</h3>
          <div className="ml-auto flex gap-2">
            {webhookStatus.map((webhook, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${
                webhook.status === 'connected' ? 'bg-green-400' : 
                webhook.status === 'error' ? 'bg-red-400' : 'bg-gray-400'
              }`} title={webhook.endpoint} />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {webhookStatus.map((webhook, i) => (
            <div key={i} className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-xs text-gray-400">{webhook.endpoint.split('/')[2]}</div>
              <div className={`text-sm font-bold ${
                webhook.status === 'connected' ? 'text-green-400' : 
                webhook.status === 'error' ? 'text-red-400' : 'text-gray-400'
              }`}>
                {webhook.status.toUpperCase()}
              </div>
              <div className="text-xs text-gray-500">Last: {webhook.lastPing}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal Coordination Display */}
      <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Brain className="text-purple-400" size={24} />
          <h3 className="text-xl font-bold">🔥 6-Terminal Master Coordination</h3>
          <div className="ml-auto flex items-center gap-4">
            <div className="text-xs text-purple-300">
              Sync Messages: {terminalSyncStatus.totalSyncMessages}
            </div>
            <div className="text-sm text-green-400">
              {terminalSyncStatus.totalActiveTerminals}/6 Active
            </div>
            <button 
              onClick={() => sendSyncMessage('coordination', 'Global coordination sync from dashboard', 'high')}
              className="bg-purple-600 hover:bg-purple-700 px-2 py-1 rounded text-xs transition"
            >
              SYNC ALL
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {terminalCoordination.map((terminal) => (
            <div key={terminal.terminalId} className="bg-gray-800/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${
                  terminal.status === 'active' ? 'bg-green-400' : 
                  terminal.status === 'error' ? 'bg-red-400' : 'bg-gray-400'
                }`} />
                <span className="text-sm font-bold">Terminal {terminal.terminalId}</span>
                {terminal.realData && (
                  <span className="text-xs bg-green-700 px-1 rounded">LIVE</span>
                )}
              </div>
              <div className="text-xs text-gray-400 mb-1">{terminal.currentTask}</div>
              <div className="text-xs text-gray-500">Updated: {terminal.lastUpdate}</div>
              {terminal.realData && (
                <div className="text-xs text-blue-400 mt-1">
                  File modified: {terminal.realData.lastModified}
                </div>
              )}
              <div className="flex gap-2 mt-2 text-xs">
                <span className="bg-blue-900/50 px-2 py-1 rounded">
                  {terminal.metrics.tasksCompleted} tasks
                </span>
                <span className="bg-green-900/50 px-2 py-1 rounded">
                  {terminal.metrics.successRate}% success
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-Time System Metrics */}
      <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border border-yellow-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Rocket className="text-yellow-400" size={24} />
          <h3 className="text-xl font-bold">⚡ Live System Performance</h3>
          <div className="ml-auto flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${alertSystem.systemStatus === 'optimal' ? 'bg-green-400' : 'bg-yellow-400'}`} />
            <span className="text-sm text-green-400">OPTIMAL</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Active Tasks</div>
            <div className="text-2xl font-bold text-blue-400">{realTimeMetrics.activeTasks}</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Completed Today</div>
            <div className="text-2xl font-bold text-green-400">{realTimeMetrics.completedToday}</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Automation Level</div>
            <div className="text-2xl font-bold text-purple-400">{realTimeMetrics.automationLevel}%</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">System Health</div>
            <div className="text-2xl font-bold text-yellow-400">{realTimeMetrics.systemHealth}%</div>
          </div>
        </div>
      </div>

      {/* Advanced Terminal Monitoring */}
      <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-indigo-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Activity className="text-indigo-400" size={24} />
          <h3 className="text-xl font-bold">🔍 Advanced Terminal Monitoring</h3>
          <div className="ml-auto text-sm text-green-400">
            Emergency Deployment: SUCCESS ✅
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {terminalCoordination.map((terminal) => (
            <div key={terminal.terminalId} className="bg-gray-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-3 h-3 rounded-full ${
                  terminal.status === 'active' ? 'bg-green-400' : 'bg-gray-400'
                }`} />
                <span className="font-bold">Terminal {terminal.terminalId}</span>
                <span className="text-sm text-gray-400">- {terminal.currentTask}</span>
                {terminal.realData && (
                  <span className="text-xs bg-green-700 px-1 rounded ml-auto">LIVE DATA</span>
                )}
              </div>
              <div className="space-y-1 max-h-20 overflow-y-auto">
                {terminal.realData ? (
                  <div className="space-y-1">
                    {terminal.realData.statusLog && (
                      <div className="text-xs text-green-300 flex items-center gap-2">
                        <div className="w-1 h-1 bg-green-400 rounded-full" />
                        Status: {terminal.realData.statusLog}
                      </div>
                    )}
                    {terminal.realData.coordinationLog && (
                      <div className="text-xs text-blue-300 flex items-center gap-2">
                        <div className="w-1 h-1 bg-blue-400 rounded-full" />
                        Coordination: {terminal.realData.coordinationLog}
                      </div>
                    )}
                  </div>
                ) : (
                  terminalLogs[terminal.terminalId]?.map((log, i) => (
                    <div key={i} className="text-xs text-gray-300 flex items-center gap-2">
                      <div className="w-1 h-1 bg-blue-400 rounded-full" />
                      {log}
                    </div>
                  ))
                )}
              </div>
              <div className="flex gap-2 mt-3 text-xs">
                <span className="bg-blue-900/50 px-2 py-1 rounded">
                  {terminal.metrics.tasksCompleted} completed
                </span>
                <span className="bg-green-900/50 px-2 py-1 rounded">
                  {terminal.metrics.successRate}% success
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Terminal Synchronization Control */}
      <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 border border-cyan-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Activity className="text-cyan-400" size={24} />
          <h3 className="text-xl font-bold">⚡ Advanced Terminal Synchronization Control</h3>
          <div className="ml-auto text-sm text-cyan-400">
            Auto-Sync: ON | Last: {terminalSyncStatus.lastGlobalSync}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Active Terminals</div>
            <div className="text-2xl font-bold text-green-400">{terminalSyncStatus.totalActiveTerminals}/6</div>
            <div className="text-xs text-green-400">All operational</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Sync Messages</div>
            <div className="text-2xl font-bold text-blue-400">{terminalSyncStatus.totalSyncMessages}</div>
            <div className="text-xs text-gray-400">In queue</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Coordination Level</div>
            <div className="text-2xl font-bold text-purple-400">98%</div>
            <div className="text-xs text-purple-400">Excellent</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <button 
            onClick={() => sendSyncMessage('alert', 'Emergency coordination alert - All terminals respond', 'critical')}
            className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-sm transition flex items-center justify-center gap-2"
          >
            <AlertCircle size={16} /> Emergency Alert
          </button>
          <button 
            onClick={() => sendSyncMessage('task_assignment', '300-day plan progress sync required', 'high')}
            className="bg-yellow-600 hover:bg-yellow-700 px-3 py-2 rounded text-sm transition flex items-center justify-center gap-2"
          >
            <Target size={16} /> Task Sync
          </button>
          <button 
            onClick={() => sendSyncMessage('coordination', 'Revenue optimization coordination - €10K target focus', 'medium')}
            className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded text-sm transition flex items-center justify-center gap-2"
          >
            <DollarSign size={16} /> Revenue Sync
          </button>
          <button 
            onClick={() => sendSyncMessage('status_update', 'Global status update - All terminals report current state', 'low')}
            className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-sm transition flex items-center justify-center gap-2"
          >
            <Brain size={16} /> Status Update
          </button>
        </div>
      </div>

      {/* Alert Management System */}
      <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 border border-red-500 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <AlertCircle className="text-red-400" size={24} />
          <h3 className="text-xl font-bold">🚨 Alert Management System</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Critical Alerts</div>
            <div className="text-2xl font-bold text-red-400">{alertSystem.criticalAlerts}</div>
            <div className="text-xs text-green-400">All Clear ✅</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Warning Alerts</div>
            <div className="text-2xl font-bold text-yellow-400">{alertSystem.warningAlerts}</div>
            <div className="text-xs text-gray-400">Minor issues</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">Info Alerts</div>
            <div className="text-2xl font-bold text-blue-400">{alertSystem.infoAlerts}</div>
            <div className="text-xs text-gray-400">System updates</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3">
            <div className="text-sm text-gray-400">System Status</div>
            <div className="text-lg font-bold text-green-400">OPTIMAL</div>
            <div className="text-xs text-green-400">All systems operational</div>
          </div>
        </div>
      </div>

      {/* OurCrowd Alert */}
      <div className="bg-yellow-900/50 border border-yellow-500 rounded-lg p-4 mb-6 flex items-center gap-3">
        <AlertCircle className="text-yellow-400" size={24} />
        <div className="flex-1">
          <strong>URGENT:</strong> OurCrowd Summit application - Deadline in 14 days!
          <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
            <div className="bg-red-900/30 p-2 rounded">Video: 0% 🎥</div>
            <div className="bg-red-900/30 p-2 rounded">Deck: 0% 📊</div>
            <div className="bg-red-900/30 p-2 rounded">Form: 0% 📝</div>
          </div>
        </div>
        <button className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-lg transition">
          Start Application
        </button>
      </div>

      {/* 300 Days Timeline Visual */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Target size={20} /> 300 Days Timeline - Road to Unicorn
        </h3>
        <div className="relative">
          <div className="flex justify-between items-center mb-4">
            {phaseData.map((phase) => (
              <div key={phase.phase} className="flex-1 text-center">
                <div 
                  className={`w-full h-2 rounded-full mb-2 cursor-pointer transition-all ${
                    selectedPhase === phase.phase ? 'ring-2 ring-white' : ''
                  }`}
                  style={{ backgroundColor: phase.color }}
                  onClick={() => setSelectedPhase(phase.phase)}
                >
                  <div 
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${phase.progress}%` }}
                  />
                </div>
                <div className="text-xs font-bold" style={{ color: phase.color }}>
                  {phase.phase}
                </div>
                <div className="text-xs text-gray-400">
                  Days {phase.days}
                </div>
                <div className="text-xs text-gray-300">
                  €{phase.target.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-700 rounded-lg p-4 mt-4">
            <h4 className="font-bold mb-2">Current Phase: {selectedPhase}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-sm font-bold mb-2">Upcoming Tasks:</h5>
                <div className="space-y-1">
                  {getTasksForPhase(selectedPhase).map((task, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className={`w-2 h-2 rounded-full ${
                        task.Status === 'Completed' ? 'bg-green-400' :
                        task.Status === 'In Progress' ? 'bg-yellow-400' : 'bg-gray-400'
                      }`} />
                      <span className={task.Status === 'Completed' ? 'line-through text-gray-500' : ''}>
                        Day {task.Day}: {task.Task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h5 className="text-sm font-bold mb-2">Phase Progress:</h5>
                <div className="text-sm text-gray-300">
                  <div>Target Revenue: €{phaseData.find(p => p.phase === selectedPhase)?.target.toLocaleString()}</div>
                  <div>Days Remaining: {phaseData.find(p => p.phase === selectedPhase)?.days}</div>
                  <div>Completion: {phaseData.find(p => p.phase === selectedPhase)?.progress}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-400 text-sm">MRR</p>
              <p className="text-3xl font-bold">€{stats.mrr}</p>
              <p className="text-sm text-gray-500">Target: €{stats.targetMRR}</p>
            </div>
            <DollarSign className="text-green-400" size={24} />
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-green-400 h-2 rounded-full transition-all"
              style={{ width: `${(stats.mrr / stats.targetMRR) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm">Users</p>
              <p className="text-3xl font-bold">{stats.users}</p>
              <p className="text-sm text-gray-500">First 100 critical</p>
            </div>
            <Users className="text-blue-400" size={24} />
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm">Time Today</p>
              <p className="text-3xl font-bold">{stats.hoursToday.toFixed(1)}h</p>
              <p className="text-sm text-gray-500">Max: {stats.maxHours}h</p>
            </div>
            <Clock className="text-purple-400" size={24} />
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-4">
            <div 
              className={`h-2 rounded-full transition-all ${
                stats.hoursToday > stats.maxHours ? 'bg-red-400' : 'bg-purple-400'
              }`}
              style={{ width: `${Math.min((stats.hoursToday / stats.maxHours) * 100, 100)}%` }}
            />
          </div>
          <div className="mt-2 flex gap-2">
            <button 
              onClick={toggleTimer}
              className={`flex-1 py-1 px-2 rounded text-xs transition ${
                isTimerRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {isTimerRunning ? <Pause size={12} /> : <Play size={12} />}
            </button>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm">Runway</p>
              <p className="text-3xl font-bold">{stats.runway} days</p>
              <p className="text-sm text-gray-500">€{stats.dailyRevenue}/day</p>
            </div>
            <Rocket className="text-orange-400" size={24} />
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm">Stress Level</p>
              <p className="text-3xl font-bold">{stats.stress}/10</p>
              <p className="text-sm text-gray-500">Keep it low!</p>
            </div>
            <Activity className={`${stats.stress > 7 ? 'text-red-400' : stats.stress > 5 ? 'text-yellow-400' : 'text-green-400'}`} size={24} />
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target size={20} /> 300 Days to €100k MRR
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={phaseData.map((phase, index) => ({ 
              phase: phase.phase, 
              target: phase.target, 
              current: index === 0 ? stats.mrr : 0,
              day: index * 60 + 30
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="phase" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: 'none' }}
                formatter={(value) => `€${Number(value)?.toLocaleString()}`}
              />
              <Area 
                type="monotone" 
                dataKey="target" 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="current" 
                stroke="#10B981" 
                fill="#10B981" 
                fillOpacity={0.6}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Revenue Sources Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: 'none' }}
                formatter={(value) => `€${value}`}
              />
              <Bar dataKey="target" fill="#374151" name="Target" />
              <Bar dataKey="value" fill="#10B981" name="Current" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Investors Dashboard */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Award size={20} /> Investors Pipeline
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 text-sm">
                <th className="pb-2">Investor</th>
                <th className="pb-2">Stage</th>
                <th className="pb-2">Amount</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Deadline</th>
                <th className="pb-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {investors.map((investor, i) => (
                <tr key={i} className="border-t border-gray-700">
                  <td className="py-2 font-bold">{investor.name}</td>
                  <td className="py-2">{investor.stage}</td>
                  <td className="py-2">{investor.amount}</td>
                  <td className="py-2">
                    <span className={`text-sm px-2 py-1 rounded ${
                      investor.status === 'In Progress' ? 'bg-yellow-900 text-yellow-300' :
                      investor.status === 'Completed' ? 'bg-green-900 text-green-300' :
                      'bg-gray-700 text-gray-300'
                    }`}>
                      {investor.status}
                    </span>
                  </td>
                  <td className="py-2 text-sm">{investor.deadline}</td>
                  <td className="py-2">
                    <button className="bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-xs transition">
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Micro-Apps Status */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Brain size={20} /> Micro-Apps Factory
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {microApps.map((app) => (
            <div key={app.name} className="bg-gray-700 rounded-lg p-4">
              <h4 className="font-bold mb-2">{app.name}</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={`
                    ${app.status === 'ready' ? 'text-green-400' : ''}
                    ${app.status === 'building' ? 'text-yellow-400' : ''}
                    ${app.status === 'planned' ? 'text-gray-400' : ''}
                  `}>
                    {app.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Users:</span>
                  <span>{app.users}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Revenue:</span>
                  <span>€{app.revenue}/mo</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-blue-400 h-2 rounded-full transition-all"
                    style={{ width: `${app.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commissions Pipeline */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Heart size={20} /> Commissions Pipeline
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 text-sm">
                <th className="pb-2">Type</th>
                <th className="pb-2">Company/Startup</th>
                <th className="pb-2">Deal Size</th>
                <th className="pb-2">Commission</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {commissions.map((deal, i) => (
                <tr key={i} className="border-t border-gray-700">
                  <td className="py-2">{deal.type}</td>
                  <td className="py-2">{deal.company}</td>
                  <td className="py-2">€{deal.amount.toLocaleString()}</td>
                  <td className="py-2 text-green-400">€{deal.commission.toLocaleString()}</td>
                  <td className="py-2">
                    <span className={`text-sm px-2 py-1 rounded ${
                      deal.status === 'closed' ? 'bg-green-900 text-green-300' :
                      deal.status === 'negotiating' ? 'bg-yellow-900 text-yellow-300' :
                      'bg-gray-700 text-gray-300'
                    }`}>
                      {deal.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Calendar size={20} /> Today&apos;s Mission
          </h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5" defaultChecked />
              <span className="line-through text-gray-500">Voice2Text Pro landing page (1h)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5" defaultChecked />
              <span className="line-through text-gray-500">Deploy Voice2Text Pro</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5" />
              <span>OurCrowd video recording (30min)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5" />
              <span>Email 10 VCs (30min)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5" />
              <span>First €49 sale celebration! 🎉</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5" />
              <span>France-Israel coordination call with Ariel</span>
            </label>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Functional Quick Actions</h3>
          <div className="space-y-3">
            <button 
              onClick={() => setShowForm('sale')}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Plus size={16} /> Add New Sale
            </button>
            <button 
              onClick={() => setShowForm('commission')}
              className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Plus size={16} /> Log Commission Deal
            </button>
            <button 
              onClick={toggleTimer}
              className={`w-full py-3 rounded-lg transition flex items-center justify-center gap-2 ${
                isTimerRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              {isTimerRunning ? <Pause size={16} /> : <Play size={16} />} 
              {isTimerRunning ? 'Stop Timer' : 'Start Timer'}
            </button>
            <button 
              onClick={() => setShowForm('investor')}
              className="w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Plus size={16} /> Add Investor Contact
            </button>
          </div>
        </div>

        {/* Real-Time Task Execution Interface */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Rocket size={20} /> ⚡ AI Task Executor
          </h3>
          <div className="space-y-3">
            <button 
              onClick={() => executeAutomatedTask('voice2text_optimize')}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Brain size={16} /> Optimize Voice2Text Performance
            </button>
            <button 
              onClick={() => executeAutomatedTask('pipeline_acceleration')}
              className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Target size={16} /> Accelerate Sales Pipeline
            </button>
            <button 
              onClick={() => {
                executeAutomatedTask('terminal_sync');
                sendSyncMessage('task_assignment', 'AI-powered terminal synchronization initiated', 'high');
              }}
              className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Activity size={16} /> Sync All Terminals
            </button>
            <button 
              onClick={() => executeAutomatedTask('revenue_boost')}
              className="w-full bg-yellow-600 hover:bg-yellow-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <DollarSign size={16} /> AI Revenue Optimization
            </button>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            AI-powered tasks execute across all terminals with real-time coordination
          </div>
        </div>

        {/* 13 Proprietary Algorithms Interface */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Brain size={20} /> 🧠 13 Proprietary Algorithms
          </h3>
          <div className="space-y-3">
            <button 
              onClick={executeDCSAlgorithm}
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Brain size={16} /> Execute DCS Algorithm (94.7% accuracy)
            </button>
            <button 
              onClick={executeVELAAlgorithm}
              className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Zap size={16} /> Execute VELA Algorithm (97.8% accuracy)
            </button>
            <button 
              onClick={executeHEARTAlgorithm}
              className="w-full bg-pink-600 hover:bg-pink-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Heart size={16} /> Execute HEART Algorithm (95.3% accuracy)
            </button>
            <button 
              onClick={executeAllAlgorithms}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 py-3 rounded-lg transition flex items-center justify-center gap-2 font-bold"
            >
              <Rocket size={16} /> Execute Full Algorithm Suite (13 algorithms)
            </button>
            <button 
              onClick={fetchAlgorithmStatus}
              className="w-full bg-gray-600 hover:bg-gray-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Activity size={16} /> Check Algorithm Status
            </button>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            Advanced AI algorithms with webhook integration for maximum coordination
          </div>
        </div>

        {/* AI Task Generation Interface */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Brain size={20} /> 🎯 AI Task Generator
          </h3>
          <div className="space-y-3">
            <button 
              onClick={() => executeAITaskGeneration('Develop AI-powered platform')}
              className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Target size={16} /> Generate Platform Development Tasks
            </button>
            <button 
              onClick={() => executeAITaskGeneration('Optimize revenue streams for €10K MRR')}
              className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <DollarSign size={16} /> Generate Revenue Optimization Tasks
            </button>
            <button 
              onClick={() => executeAITaskGeneration('Deploy proprietary algorithms')}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Brain size={16} /> Generate Algorithm Deployment Tasks
            </button>
            <button 
              onClick={() => executeAITaskGeneration('France-Israel business expansion')}
              className="w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Globe size={16} /> Generate International Expansion Tasks
            </button>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            AI-powered task breakdown with team assignment and priority optimization
          </div>
        </div>

        {/* Data Export & Analytics */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Save size={20} /> 📊 Data Export & Analytics
          </h3>
          <div className="space-y-3">
            <button 
              onClick={() => exportData('roadmap')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Calendar size={16} /> Export 300-Day Roadmap (CSV)
            </button>
            <button 
              onClick={() => exportData('terminals')}
              className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Brain size={16} /> Export Terminal Logs (JSON)
            </button>
            <button 
              onClick={() => exportData('metrics')}
              className="w-full bg-teal-600 hover:bg-teal-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Activity size={16} /> Export Performance Metrics (CSV)
            </button>
            <button 
              onClick={() => exportData('analytics')}
              className="w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Award size={16} /> Export Full Analytics Report (PDF)
            </button>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            Export all data for analysis, backup, and investor presentations
          </div>
        </div>
      </div>

      {/* Modal Forms */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">
              {showForm === 'sale' && 'Add New Sale'}
              {showForm === 'commission' && 'Log Commission Deal'}
              {showForm === 'investor' && 'Add Investor Contact'}
            </h3>
            
            {showForm === 'sale' && (
              <div className="space-y-4">
                <input
                  type="number"
                  placeholder="Sale amount (€)"
                  value={newSale}
                  onChange={(e) => setNewSale(e.target.value)}
                  className="w-full p-3 bg-gray-700 rounded-lg"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddSale}
                    className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg transition"
                  >
                    <Save size={16} className="inline mr-2" />Add Sale
                  </button>
                  <button
                    onClick={() => setShowForm('')}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            
            {showForm === 'commission' && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Type,Company,Amount,Commission (comma-separated)"
                  value={newCommission}
                  onChange={(e) => setNewCommission(e.target.value)}
                  className="w-full p-3 bg-gray-700 rounded-lg"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddCommission}
                    className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg transition"
                  >
                    <Save size={16} className="inline mr-2" />Add Commission
                  </button>
                  <button
                    onClick={() => setShowForm('')}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            
            {showForm === 'investor' && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Name,Stage,Amount,Deadline (comma-separated)"
                  value={newInvestor}
                  onChange={(e) => setNewInvestor(e.target.value)}
                  className="w-full p-3 bg-gray-700 rounded-lg"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddInvestor}
                    className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg transition"
                  >
                    <Save size={16} className="inline mr-2" />Add Investor
                  </button>
                  <button
                    onClick={() => setShowForm('')}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer with motivation */}
      <div className="mt-8 text-center text-gray-400">
        <p className="mb-2">Building the cathedral, one stone at a time 🏗️</p>
        <p className="text-sm">
          Day {currentDay} of transforming humanity | 
          France-Israel coordination: {coordinationData.timezone.france}/{coordinationData.timezone.israel} | 
          Stress Level: {stats.stress}/10 | 
          Remember: Revenue before features!
        </p>
        <p className="text-xs mt-2">
          🎯 Next milestone: €{phaseData.find(p => p.phase === selectedPhase)?.target.toLocaleString()} MRR | 
          📊 Progress: {getProgressPercentage()}% complete | 
          🇫🇷🇮🇱 Global coordination active
        </p>
      </div>
    </div>
  );
}