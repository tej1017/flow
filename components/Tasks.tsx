import React, { useState } from 'react';
import { Task, Developer } from '../types';
import { Download, Plus, Layout, Calendar, Filter, X } from 'lucide-react';

interface TasksProps {
  tasks: Task[];
  developers: Developer[];
  onAddTask: (title: string, assigneeId: string, priority: 'LOW' | 'MEDIUM' | 'HIGH') => void;
  onUpdateTaskStatus: (taskId: string, newStatus: Task['status']) => void;
  onStartTrial: () => void;
}

const Tasks: React.FC<TasksProps> = ({ tasks, developers, onAddTask, onUpdateTaskStatus, onStartTrial }) => {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [priority, setPriority] = useState<'LOW'|'MEDIUM'|'HIGH'>('MEDIUM');

  const handleExportCSV = () => {
    const headers = "ID,Title,Assignee,Status,Priority";
    const rows = tasks.map(t => 
      `${t.id},${t.title},${t.assigneeName},${t.status},${t.priority}`
    ).join('\n');
    
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowguard_tasks_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskTitle && assigneeId) {
      onAddTask(taskTitle, assigneeId, priority);
      setIsTaskModalOpen(false);
      setTaskTitle('');
      setAssigneeId('');
      setPriority('MEDIUM');
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) {
      onUpdateTaskStatus(taskId, status);
    }
  };

  return (
    <div className="p-10 space-y-12 max-w-7xl mx-auto bg-white">
      
       {/* MODAL */}
       {isTaskModalOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white border border-gray-100 p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-black uppercase tracking-tight">New Task</h3>
              <button onClick={() => setIsTaskModalOpen(false)} className="text-gray-400 hover:text-black transition-colors"><X size={20}/></button>
            </div>
            <form onSubmit={submitTask} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Task Title</label>
                <input 
                  type="text" 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-sm font-bold"
                  value={taskTitle}
                  onChange={e => setTaskTitle(e.target.value)}
                  placeholder="e.g. Fix Login Bug"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Assignee</label>
                <select 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-sm font-bold bg-transparent"
                  value={assigneeId}
                  onChange={e => setAssigneeId(e.target.value)}
                >
                  <option value="">Select Developer</option>
                  {developers.map(dev => (
                    <option key={dev.id} value={dev.id}>{dev.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Priority</label>
                <select 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-sm font-bold bg-transparent"
                  value={priority}
                  onChange={e => setPriority(e.target.value as any)}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-black text-white font-bold py-5 uppercase tracking-widest text-xs hover:bg-gray-800 transition-all">
                Create Task
              </button>
            </form>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">Task Momentum</span>
          <h1 className="text-5xl font-bold text-black tracking-tight uppercase leading-none">Board</h1>
          <p className="text-gray-500 mt-4 font-medium text-sm max-w-md">Monitor progress and handle dependency blockages across your active development cycles.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={handleExportCSV} className="p-3 border border-gray-200 text-gray-400 hover:text-black hover:border-black transition-all">
            <Download size={18} />
          </button>
          <button onClick={() => setIsTaskModalOpen(true)} className="px-6 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
            New Task
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex justify-between items-center border-b border-gray-50 pb-6">
        <div className="flex gap-8">
          <button className="text-[10px] font-bold uppercase tracking-widest text-black border-b border-black pb-1 transition-all">
            Board View
          </button>
          <button className="text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:text-black transition-all">
            Timeline
          </button>
        </div>
        <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-all">
            <Filter size={12} /> Filter
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <Column 
            title="Pending" 
            status="TODO"
            count={tasks.filter(t => t.status === 'TODO').length} 
            tasks={tasks.filter(t => t.status === 'TODO')} 
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        />
        <Column 
            title="In Progress" 
            status="IN_PROGRESS"
            count={tasks.filter(t => t.status === 'IN_PROGRESS').length} 
            tasks={tasks.filter(t => t.status === 'IN_PROGRESS')} 
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        />
        <Column 
            title="Completed" 
            status="COMPLETED"
            count={tasks.filter(t => t.status === 'COMPLETED').length} 
            tasks={tasks.filter(t => t.status === 'COMPLETED')} 
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        />
      </div>
    </div>
  );
};

interface ColumnProps {
    title: string;
    status: Task['status'];
    count: number;
    tasks: Task[];
    onDragStart: (e: React.DragEvent, id: string) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent, status: Task['status']) => void;
}

const Column: React.FC<ColumnProps> = ({ title, status, count, tasks, onDragStart, onDragOver, onDrop }) => (
  <div 
    onDragOver={onDragOver}
    onDrop={(e) => onDrop(e, status)}
    className="h-full flex flex-col space-y-8"
  >
    <div className="flex justify-between items-center border-b border-gray-50 pb-4">
      <h4 className="text-[10px] font-bold text-black uppercase tracking-[0.2em]">{title}</h4>
      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{count}</span>
    </div>
    
    <div className="space-y-6 flex-1 min-h-[400px]">
      {tasks.length === 0 && (
         <div className="border border-dashed border-gray-100 h-32 flex items-center justify-center">
           <p className="text-[9px] font-bold text-gray-200 uppercase tracking-widest">Empty</p>
         </div>
      )}
      {tasks.map(task => (
        <div 
            key={task.id} 
            draggable 
            onDragStart={(e) => onDragStart(e, task.id)}
            className="bg-white p-6 border border-gray-100 hover:border-black transition-all cursor-move active:cursor-grabbing group"
        >
          <div className="flex justify-between items-start mb-4">
            <span className={`text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest ${
              task.priority === 'HIGH' ? 'bg-black text-white' : 
              task.priority === 'MEDIUM' ? 'bg-gray-100 text-black' : 
              'bg-transparent text-gray-300 border border-gray-100'
            }`}>
              {task.priority}
            </span>
          </div>
          <h5 className="text-sm font-bold text-black uppercase tracking-tight mb-6 leading-tight group-hover:underline decoration-1 underline-offset-4">{task.title}</h5>
          
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-50 border border-gray-100 flex items-center justify-center text-[9px] font-bold text-black group-hover:bg-black group-hover:text-white transition-all">
                  {task.assigneeName.substring(0,1).toUpperCase()}
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{task.assigneeName.split(' ')[0]}</span>
             </div>
             <span className="text-[9px] text-gray-300 font-bold uppercase tracking-widest">
                {task.dueDate}
             </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Tasks;
