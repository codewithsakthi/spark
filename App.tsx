import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StudentProfile from './components/StudentProfile';
import { Student } from './types';

type ViewState = 'LOGIN' | 'DASHBOARD' | 'PROFILE';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('LOGIN');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleLogin = () => {
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setSelectedStudent(null);
    setView('LOGIN');
  };

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setView('PROFILE');
  };

  const handleBackToDashboard = () => {
    setSelectedStudent(null);
    setView('DASHBOARD');
  };

  return (
    <div className="bg-slate-950 text-slate-200 min-h-screen font-sans selection:bg-indigo-500/30">
      {view === 'LOGIN' && <Login onLogin={handleLogin} />}
      
      {view === 'DASHBOARD' && (
        <Dashboard 
          onSelectStudent={handleSelectStudent} 
          onLogout={handleLogout} 
        />
      )}
      
      {view === 'PROFILE' && selectedStudent && (
        <StudentProfile 
          student={selectedStudent} 
          onBack={handleBackToDashboard} 
        />
      )}
    </div>
  );
};

export default App;