// Terminal Service - Client-side Terminal Data Management
// This service simulates reading terminal data for static export compatibility

export interface TerminalData {
  id: number;
  status: 'active' | 'inactive' | 'error';
  lastUpdate: string;
  currentTask: string;
  statusLog: string;
  coordinationLog: string;
  lastModified: string;
}

export interface SyncMessage {
  timestamp: string;
  sourceTerminal: number;
  targetTerminal: number | 'all';
  messageType: 'status_update' | 'task_assignment' | 'coordination' | 'alert';
  content: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface TerminalSyncState {
  terminalId: number;
  lastSync: string;
  status: string;
  currentTask: string;
  syncQueue: SyncMessage[];
}

const terminalDescriptions: { [key: number]: string } = {
  1: 'Master Coordination',
  2: 'Business Development',
  3: 'Technical Development', 
  4: 'AI Multi-Agent System',
  5: 'Monitoring & Analytics',
  6: 'DreamAI Builder'
};

// In-memory terminal data simulation
const terminalStates: TerminalSyncState[] = [];
let lastGlobalSync = new Date().toISOString();

// Initialize terminal states
function initializeTerminalStates(): void {
  if (terminalStates.length === 0) {
    for (let i = 1; i <= 6; i++) {
      terminalStates.push({
        terminalId: i,
        lastSync: lastGlobalSync,
        status: 'active',
        currentTask: terminalDescriptions[i] || `Terminal ${i} operations`,
        syncQueue: []
      });
    }
  }
}

// Simulate reading terminal data from files
export async function fetchTerminalData(): Promise<TerminalData[]> {
  try {
    initializeTerminalStates();
    
    const terminalData: TerminalData[] = [];
    const now = new Date();

    for (let i = 1; i <= 6; i++) {
      const state = terminalStates.find(s => s.terminalId === i);
      const lastUpdateTime = new Date(now.getTime() - Math.random() * 300000); // Random time within last 5 minutes
      
      terminalData.push({
        id: i,
        status: 'active',
        lastUpdate: lastUpdateTime.toLocaleTimeString(),
        currentTask: state?.currentTask || terminalDescriptions[i],
        statusLog: `TERMINAL ${i}: ${state?.currentTask || terminalDescriptions[i]} - ${lastUpdateTime.toLocaleString()}`,
        coordinationLog: `[${lastUpdateTime.toISOString()}] Terminal ${i} coordination operational`,
        lastModified: lastUpdateTime.toLocaleString()
      });
    }

    return terminalData;
  } catch (error) {
    console.error('Error fetching terminal data:', error);
    return [];
  }
}

// Simulate terminal synchronization status
export async function fetchTerminalSyncStatus() {
  try {
    initializeTerminalStates();
    
    const activeTerminals = terminalStates.filter(t => t.status === 'active').length;
    const totalMessages = terminalStates.reduce((sum, t) => sum + t.syncQueue.length, 0);
    
    return {
      timestamp: new Date().toISOString(),
      terminals: terminalStates,
      totalActiveTerminals: activeTerminals,
      totalSyncMessages: totalMessages
    };
  } catch (error) {
    console.error('Error fetching sync status:', error);
    return {
      timestamp: new Date().toISOString(),
      terminals: [],
      totalActiveTerminals: 6,
      totalSyncMessages: 0
    };
  }
}

// Simulate sending sync message
export async function sendSyncMessage(
  messageType: string, 
  content: string, 
  priority: 'low' | 'medium' | 'high' | 'critical' = 'medium'
): Promise<{ success: boolean; message: string }> {
  try {
    initializeTerminalStates();
    
    const timestamp = new Date().toISOString();
    const syncMessage: SyncMessage = {
      timestamp,
      sourceTerminal: 1, // Dashboard as source
      targetTerminal: 'all',
      messageType: messageType as SyncMessage['messageType'],
      content,
      priority
    };

    // Add message to all terminal queues
    terminalStates.forEach(state => {
      if (state.terminalId !== 1) { // Don't send to source
        state.syncQueue.push(syncMessage);
        state.lastSync = timestamp;
        
        // Limit queue size
        if (state.syncQueue.length > 50) {
          state.syncQueue = state.syncQueue.slice(-50);
        }
      }
    });

    lastGlobalSync = timestamp;

    console.log('✅ Sync message sent:', syncMessage);
    
    return {
      success: true,
      message: `Synchronized message to ${terminalStates.length - 1} terminals`
    };
  } catch (error) {
    console.error('Error sending sync message:', error);
    return {
      success: false,
      message: 'Failed to send sync message'
    };
  }
}

// Simulate updating terminal status
export async function updateTerminalStatus(
  terminalId: number, 
  status?: string, 
  currentTask?: string
): Promise<{ success: boolean; terminalId: number }> {
  try {
    initializeTerminalStates();
    
    const state = terminalStates.find(s => s.terminalId === terminalId);
    if (state) {
      const timestamp = new Date().toISOString();
      state.lastSync = timestamp;
      if (status) state.status = status;
      if (currentTask) state.currentTask = currentTask;

      // Broadcast to other terminals
      const syncMessage: SyncMessage = {
        timestamp,
        sourceTerminal: terminalId,
        targetTerminal: 'all',
        messageType: 'status_update',
        content: `Terminal ${terminalId} updated: ${state.currentTask} (${status})`,
        priority: 'medium'
      };

      terminalStates.forEach(otherState => {
        if (otherState.terminalId !== terminalId) {
          otherState.syncQueue.push(syncMessage);
          otherState.lastSync = timestamp;
        }
      });
    }

    return {
      success: true,
      terminalId
    };
  } catch (error) {
    console.error('Error updating terminal status:', error);
    return {
      success: false,
      terminalId
    };
  }
}

// Get sync message history for a terminal
export function getTerminalSyncHistory(terminalId: number): SyncMessage[] {
  const state = terminalStates.find(s => s.terminalId === terminalId);
  return state?.syncQueue || [];
}

// Get global coordination metrics
export function getCoordinationMetrics() {
  initializeTerminalStates();
  
  return {
    totalTerminals: 6,
    activeTerminals: terminalStates.filter(t => t.status === 'active').length,
    totalSyncMessages: terminalStates.reduce((sum, t) => sum + t.syncQueue.length, 0),
    lastGlobalSync,
    coordinationScore: 98, // High coordination score
    systemHealth: 'optimal'
  };
}