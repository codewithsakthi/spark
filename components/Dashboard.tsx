import React, { useState, useMemo } from 'react';
import { Search, GraduationCap, Users, Filter, X } from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';
import { Student } from '../types';
import { Card, Input, Badge, Select, Checkbox, Button } from './UIComponents';

interface DashboardProps {
  onSelectStudent: (student: Student) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectStudent, onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBatch, setFilterBatch] = useState('All');
  const [filterCriticalAttendance, setFilterCriticalAttendance] = useState(false);
  const [filterMinGPA, setFilterMinGPA] = useState(0);
  const [showFilters, setShowFilters] = useState(false); // Mobile toggle

  // --- Filtering Logic ---
  const filteredStudents = useMemo(() => {
    return MOCK_STUDENTS.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            s.registerNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBatch = filterBatch === 'All' || s.batch === filterBatch;
      const matchesAttendance = !filterCriticalAttendance || s.attendance < 75;
      const matchesGPA = s.gpa >= filterMinGPA;

      return matchesSearch && matchesBatch && matchesAttendance && matchesGPA;
    });
  }, [searchTerm, filterBatch, filterCriticalAttendance, filterMinGPA]);

  // --- Derived Data for Stats ---
  const averageAttendance = Math.round(MOCK_STUDENTS.reduce((acc, curr) => acc + curr.attendance, 0) / MOCK_STUDENTS.length);
  const averageGPA = (MOCK_STUDENTS.reduce((acc, curr) => acc + curr.gpa, 0) / MOCK_STUDENTS.length).toFixed(2);
  const uniqueBatches = Array.from(new Set(MOCK_STUDENTS.map(s => s.batch)));

  return (
    <div className="min-h-screen pb-10 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">V</div>
             <span className="font-semibold text-lg text-slate-200 tracking-tight">S.P.A.R.K.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400 hidden sm:block">Welcome, Prof. Anderson</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 border border-slate-700 cursor-pointer hover:ring-2 hover:ring-indigo-500/50 transition-all" onClick={onLogout} title="Logout" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-1 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters (Desktop) & Mobile Toggle */}
        <aside className={`md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="sticky top-24 space-y-6">
            <div className="flex items-center justify-between md:hidden mb-4">
              <h3 className="font-semibold text-slate-200">Filters</h3>
              <Button variant="ghost" onClick={() => setShowFilters(false)}><X size={18}/></Button>
            </div>

            <Card className="space-y-6 bg-slate-900/50 border-slate-800">
              <div>
                <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                  <Filter size={16} /> Filter Students
                </h3>
                
                <div className="space-y-4">
                  <Select 
                    label="Batch Year" 
                    value={filterBatch} 
                    onChange={(e) => setFilterBatch(e.target.value)}
                  >
                    <option value="All">All Batches</option>
                    {uniqueBatches.map(b => <option key={b} value={b}>{b}</option>)}
                  </Select>

                  <div>
                    <label className="text-xs font-medium text-slate-400 mb-1 block">Min GPA: {filterMinGPA}</label>
                    <input 
                      type="range" 
                      min="0" max="10" step="0.5" 
                      value={filterMinGPA}
                      onChange={(e) => setFilterMinGPA(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  <Checkbox 
                    label="Critical Attendance (<75%)" 
                    checked={filterCriticalAttendance}
                    onChange={(e) => setFilterCriticalAttendance(e.target.checked)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Button 
                  variant="outline" 
                  className="w-full text-xs"
                  onClick={() => {
                    setFilterBatch('All');
                    setFilterMinGPA(0);
                    setFilterCriticalAttendance(false);
                    setSearchTerm('');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </Card>

            {/* Quick Stats in Sidebar for better layout */}
            <div className="grid grid-cols-1 gap-4">
               <div className="p-4 rounded-xl bg-indigo-900/10 border border-indigo-500/10">
                 <p className="text-xs text-indigo-300 mb-1">Total Students</p>
                 <p className="text-2xl font-bold text-indigo-100">{MOCK_STUDENTS.length}</p>
               </div>
               <div className="p-4 rounded-xl bg-emerald-900/10 border border-emerald-500/10">
                 <p className="text-xs text-emerald-300 mb-1">Avg GPA</p>
                 <p className="text-2xl font-bold text-emerald-100">{averageGPA}</p>
               </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-4">
            <Button onClick={() => setShowFilters(true)} variant="outline" className="w-full flex items-center gap-2">
              <Filter size={16} /> Show Filters
            </Button>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
             <Input 
              icon={<Search size={18} />} 
              placeholder="Search by name or register number..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 text-base shadow-lg"
             />
          </div>

          {/* Student Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <Card 
                key={student.id} 
                onClick={() => onSelectStudent(student)}
                className="relative overflow-hidden group border border-slate-800 hover:border-indigo-500/40"
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start gap-4 relative z-10">
                  <img 
                    src={student.photoUrl} 
                    alt={student.name} 
                    className="w-14 h-14 rounded-full border-2 border-slate-700 group-hover:border-indigo-500/50 object-cover transition-colors"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-slate-100 truncate group-hover:text-indigo-400 transition-colors">
                      {student.name}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <span className="bg-slate-800 px-1.5 py-0.5 rounded">{student.registerNumber}</span>
                      <span>•</span>
                      <span>{student.batch}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 relative z-10">
                  <div className="bg-slate-900/50 rounded-lg p-2 text-center border border-slate-800/50">
                    <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Attend.</p>
                    <span className={`font-bold ${student.attendance < 75 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {student.attendance}%
                    </span>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-2 text-center border border-slate-800/50">
                     <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">GPA</p>
                     <span className="font-bold text-indigo-400">{student.gpa}</span>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-2 text-center border border-slate-800/50">
                     <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">Events</p>
                     <span className="font-bold text-amber-400">{student.events.length + student.achievements.length}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-20 bg-slate-900/20 rounded-2xl border border-slate-800 border-dashed mt-4">
              <Users size={48} className="mx-auto text-slate-700 mb-4" />
              <p className="text-slate-400 text-lg">No students found matching your criteria.</p>
              <Button 
                variant="ghost" 
                className="mt-2 text-indigo-400 hover:text-indigo-300"
                onClick={() => {
                   setFilterBatch('All');
                   setFilterMinGPA(0);
                   setFilterCriticalAttendance(false);
                   setSearchTerm('');
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;