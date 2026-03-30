import React, { useState, useEffect, useCallback } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Teams from './components/Teams';
import Tasks from './components/Tasks';
import RiskLogs from './components/RiskLogs';
import AIAdvisor from './components/AIAdvisor';
import DataSet from './components/DataSet';
import Footer from './components/Footer';
import Landing from './components/Landing';
import { View, Developer, RiskLog, Task, Team } from './types';
import { INITIAL_DEVELOPERS, INITIAL_TEAMS, INITIAL_TASKS } from './constants';
import { calculateRiskScore, generateXAIExplanation } from './services/aiService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  
  // Global State (The "Cloud Backend")
  const [developers, setDevelopers] = useState<Developer[]>(INITIAL_DEVELOPERS);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [logs, setLogs] = useState<RiskLog[]>([]);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [isSimulating, setIsSimulating] = useState(false);
  const [teamStability, setTeamStability] = useState(82);
  const [lastEvaluated, setLastEvaluated] = useState<string>(new Date().toLocaleTimeString());

  // --- ACTIONS ---
  const handleAddDeveloper = (name: string, role: string, activityScore: number = 100) => {
    const newDev: Developer = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      role,
      avatar: `https://picsum.photos/100/100?random=${Date.now()}`,
      workloadCount: 0,
      avgDelayHours: 0,
      activityScore,
      riskScore: 0,
      predictedRiskScore: 0,
      riskLevel: 'LOW'
    };
    setDevelopers(prev => [...prev, newDev]);
  };

  const handleAddTeam = (name: string) => {
    const newTeam: Team = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      memberCount: 0
    };
    setTeams(prev => [...prev, newTeam]);
  };

  const handleAddTask = (title: string, assigneeId: string, priority: 'LOW' | 'MEDIUM' | 'HIGH') => {
    const assignee = developers.find(d => d.id === assigneeId);
    if (!assignee) return;

    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      assigneeId,
      assigneeName: assignee.name,
      assigneeAvatar: assignee.name.substring(0,2).toUpperCase(),
      status: 'TODO',
      priority,
      dueDate: 'New'
    };
    setTasks(prev => [...prev, newTask]);
    
    // Update dev workload
    setDevelopers(prev => prev.map(d => d.id === assigneeId ? { ...d, workloadCount: d.workloadCount + 1 } : d));
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const handleStartTrial = () => {
    alert("✨ 14-Day Free Trial Activated!\n\nAccess to advanced ML models, deeper historical data, and priority support has been unlocked.");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLanding(true);
    setIsSimulating(false);
  };

  const handleManualReassignment = async (devId: string) => {
    const dev = developers.find(d => d.id === devId);
    if (!dev) return;

    // Find best assignee (lowest workload)
    const assignee = developers.reduce((prev, curr) => 
      (curr.id !== dev.id && curr.workloadCount < prev.workloadCount) ? curr : prev
    , developers.find(d => d.id !== dev.id) || developers[0]);

    if (assignee.id === dev.id) return;

    // Move a random task
    const taskToMove = tasks.find(t => t.assigneeId === dev.id && t.status !== 'COMPLETED');
    if (!taskToMove) return;

    setTasks(prev => prev.map(t => t.id === taskToMove.id ? { ...t, assigneeId: assignee.id, assigneeName: assignee.name } : t));
    
    // Update dev workloads in state
    setDevelopers(prev => prev.map(d => {
      if (d.id === dev.id) return { ...d, workloadCount: d.workloadCount - 1 };
      if (d.id === assignee.id) return { ...d, workloadCount: d.workloadCount + 1 };
      return d;
    }));

    const reason = await generateXAIExplanation(dev, 'REASSIGNMENT');
    
    const newLog: RiskLog = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        type: 'REASSIGNMENT',
        developerId: dev.id,
        developerName: dev.name,
        message: `Manual trigger: Task "${taskToMove.title}" moved from ${dev.name} to ${assignee.name}`,
        aiReasoning: reason,
        reassignmentFrom: dev.name,
        reassignmentTo: assignee.name,
        taskCount: 1
    };
    setLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  // --- SIMULATION ENGINE ---
  const processSimulatedEvent = useCallback(async () => {
    // 1. Randomly perturb developer metrics
    const updatedDevelopers = developers.map(dev => {
      const changeType = Math.random();
      let newWorkload = dev.workloadCount;
      let newDelay = dev.avgDelayHours;
      let newActivity = dev.activityScore;

      // Introduce variance
      if (changeType > 0.7) newWorkload = Math.max(1, Math.min(12, dev.workloadCount + (Math.random() > 0.5 ? 1 : -1)));
      if (changeType > 0.6) newDelay = Math.max(0, dev.avgDelayHours + (Math.random() * 2 - 0.5));
      if (changeType < 0.3) newActivity = Math.max(20, Math.min(100, dev.activityScore + (Math.random() * 10 - 5)));

      const { score, predictedScore, level } = calculateRiskScore({ ...dev, workloadCount: newWorkload, avgDelayHours: newDelay, activityScore: newActivity });

      return {
        ...dev,
        workloadCount: newWorkload,
        avgDelayHours: parseFloat(newDelay.toFixed(1)),
        activityScore: Math.round(newActivity),
        riskScore: score,
        predictedRiskScore: predictedScore,
        riskLevel: level
      };
    });

    // 2. Intelligent Automation (Reassignment Logic)
    const criticalDevs = updatedDevelopers.filter(d => d.riskLevel === 'CRITICAL');
    
    for (const dev of criticalDevs) {
      const recentLog = logs.find(l => l.developerId === dev.id && l.timestamp > new Date(Date.now() - 10000).toISOString());
      
      if (!recentLog) {
        // Find best assignee (lowest workload)
        const assignee = updatedDevelopers.reduce((prev, curr) => prev.workloadCount < curr.workloadCount ? prev : curr);
        
        if (assignee.id !== dev.id) {
            dev.workloadCount -= 1;
            assignee.workloadCount += 1;
            
            // Move a random task in state
            const taskToMove = tasks.find(t => t.assigneeId === dev.id && t.status !== 'COMPLETED');
            if (taskToMove) {
                setTasks(prev => prev.map(t => t.id === taskToMove.id ? { ...t, assigneeId: assignee.id, assigneeName: assignee.name } : t));
            }

            const reason = await generateXAIExplanation(dev, 'REASSIGNMENT');
            
            const newLog: RiskLog = {
                id: Math.random().toString(36).substr(2, 9),
                timestamp: new Date().toISOString(),
                type: 'REASSIGNMENT',
                developerId: dev.id,
                developerName: dev.name,
                message: `Auto-reassignment: Task moved from ${dev.name} to ${assignee.name}`,
                aiReasoning: reason,
                reassignmentFrom: dev.name,
                reassignmentTo: assignee.name,
                taskCount: 1
            };
            setLogs(prev => [newLog, ...prev].slice(0, 50));
        }
      }
    }

    setDevelopers(updatedDevelopers);
    const avgRisk = updatedDevelopers.reduce((acc, d) => acc + d.riskScore, 0) / updatedDevelopers.length;
    setTeamStability(Math.round(100 - avgRisk));
    setLastEvaluated(new Date().toLocaleTimeString());

  }, [developers, logs, tasks]);

  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      interval = setInterval(() => {
        processSimulatedEvent();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isSimulating, processSimulatedEvent]);


  if (!isAuthenticated) {
     if (showLanding) {
        return <Landing onGetStarted={() => setShowLanding(false)} />;
     }
    return (
      <div className="flex flex-col min-h-screen">
        <Auth onLogin={() => setIsAuthenticated(true)} />
      </div>
    );
  }

  const renderView = () => {
    switch(currentView) {
      case 'TEAMS': return (
        <Teams 
          developers={developers} 
          teams={teams} 
          onAddDeveloper={handleAddDeveloper} 
          onAddTeam={handleAddTeam} 
          onStartTrial={handleStartTrial}
          onManualReassignment={handleManualReassignment}
        />
      );
      case 'TASKS': 
        return <Tasks 
            tasks={tasks} 
            developers={developers} 
            onAddTask={handleAddTask} 
            onUpdateTaskStatus={handleUpdateTaskStatus} 
            onStartTrial={handleStartTrial} 
        />;
      case 'RISK_LOGS': return <RiskLogs logs={logs} onStartTrial={handleStartTrial} />;
      case 'AI_ADVISOR': return <AIAdvisor developers={developers} onStartTrial={handleStartTrial} />;
      case 'DATASET': return <DataSet developers={developers} teams={teams} tasks={tasks} logs={logs} />;
      default: return (
        <Dashboard 
          developers={developers} 
          logs={logs} 
          isSimulating={isSimulating}
          teamStability={teamStability}
          lastEvaluated={lastEvaluated}
          onToggleSimulation={() => setIsSimulating(!isSimulating)}
          onReset={() => {
             setDevelopers(INITIAL_DEVELOPERS);
             setLogs([]);
             setTasks(INITIAL_TASKS);
             setTeamStability(82);
             setLastEvaluated(new Date().toLocaleTimeString());
          }}
        />
      );
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans text-black">
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        onLogout={handleLogout} 
      />
      <main className="ml-80 flex-1 flex flex-col">
        {renderView()}
        <Footer />
      </main>
    </div>
  );
}

export default App;