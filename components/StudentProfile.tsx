import React, { useState } from 'react';
import { 
  ArrowLeft, Mail, Phone, Award, AlertCircle, Calendar, 
  User, MapPin, Droplet, BookOpen, Shield, Star, 
  Linkedin, Github, Globe, FileText, Sheet, Share2, Printer, Instagram
} from 'lucide-react';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, 
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import { Student, EventStatus, AchievementType } from '../types';
import { Card, Badge, Button } from './UIComponents';

interface StudentProfileProps {
  student: Student;
  onBack: () => void;
}

type TabType = 'personal' | 'academic' | 'vault';

const StudentProfile: React.FC<StudentProfileProps> = ({ student, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('personal');

  // --- Helpers for Export ---
  const handleExport = (type: 'pdf' | 'excel') => {
    if (type === 'excel') {
      // Create a workbook
      const wb = XLSX.utils.book_new();
      
      // Sheet 1: Overview
      const overviewData = [
        ["Field", "Value"],
        ["Name", student.name],
        ["Register Number", student.registerNumber],
        ["Batch", student.batch],
        ["GPA", student.gpa],
        ["Attendance", `${student.attendance}%`],
        ["Email", student.email],
        ["Phone", student.phone],
        ["Address", `${student.personalDetails.address.street}, ${student.personalDetails.address.city}`]
      ];
      const wsOverview = XLSX.utils.aoa_to_sheet(overviewData);
      XLSX.utils.book_append_sheet(wb, wsOverview, "Profile");

      // Sheet 2: Academics
      const academicData = student.academicTrend.map(t => ({
        Test: t.testName,
        Score: t.score,
        ClassAverage: t.classAverage
      }));
      const wsAcademic = XLSX.utils.json_to_sheet(academicData);
      XLSX.utils.book_append_sheet(wb, wsAcademic, "Academics");

      // Save
      XLSX.writeFile(wb, `${student.name.replace(' ', '_')}_Report.xlsx`);

    } else if (type === 'pdf') {
      const doc = new jsPDF();
      
      // Header
      doc.setFontSize(20);
      doc.setTextColor(40, 40, 40);
      doc.text("S.P.A.R.K. Student Report", 20, 20);
      
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);

      // Student Info
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 35, 190, 35);

      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text(student.name, 20, 45);
      
      doc.setFontSize(12);
      doc.text(`Reg No: ${student.registerNumber} | Batch: ${student.batch}`, 20, 52);
      doc.text(`GPA: ${student.gpa} | Attendance: ${student.attendance}%`, 20, 59);

      // Section: Academic Performance
      doc.setFontSize(14);
      doc.setTextColor(0, 50, 150);
      doc.text("Academic Performance", 20, 75);
      
      let yPos = 85;
      student.academicTrend.forEach((test) => {
        doc.setFontSize(12);
        doc.setTextColor(50, 50, 50);
        doc.text(`${test.testName}: ${test.score}% (Class Avg: ${test.classAverage}%)`, 25, yPos);
        yPos += 8;
      });

      // Section: Achievements
      yPos += 10;
      doc.setFontSize(14);
      doc.setTextColor(0, 50, 150);
      doc.text("Achievements", 20, yPos);
      yPos += 10;

      if (student.achievements.length > 0) {
        student.achievements.forEach((ach) => {
          doc.setFontSize(12);
          doc.setTextColor(50, 50, 50);
          doc.text(`• ${ach.title} (${ach.category})`, 25, yPos);
          yPos += 8;
        });
      } else {
        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text("No achievements recorded.", 25, yPos);
      }

      // Footer
      doc.setFontSize(10);
      doc.setTextColor(150, 150, 150);
      doc.text("S.P.A.R.K. Confidential Report", 105, 280, { align: 'center' });

      doc.save(`${student.name.replace(' ', '_')}_Profile.pdf`);
    }
  };

  // --- Chart Data Helpers ---
  const attendanceData = [
    { name: 'Present', value: student.attendance },
    { name: 'Absent', value: 100 - student.attendance },
  ];
  const attendanceColor = student.attendance >= 75 ? '#10b981' : '#f43f5e';
  
  // Simple forecast: if trends are up, forecast slightly higher.
  const lastTest = student.academicTrend[student.academicTrend.length - 1].score;
  const prevTest = student.academicTrend[student.academicTrend.length - 2].score;
  const trend = lastTest - prevTest;
  const gpaForecast = (student.gpa + (trend > 0 ? 0.1 : -0.1)).toFixed(2);

  // --- Tabs Navigation Component ---
  const TabButton = ({ id, label, icon }: { id: TabType, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
        activeTab === id 
        ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5' 
        : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-950 pb-10 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Top Navigation & Actions */}
      <div className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} className="p-2 h-auto rounded-full hover:bg-slate-800">
              <ArrowLeft size={20} />
            </Button>
            <div className="flex flex-col">
              <h2 className="text-base font-semibold text-slate-200 leading-tight">{student.name}</h2>
              <span className="text-xs text-slate-500">{student.registerNumber}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden sm:flex gap-2" onClick={() => handleExport('pdf')}>
              <FileText size={16} /> PDF
            </Button>
            <Button variant="outline" className="hidden sm:flex gap-2" onClick={() => handleExport('excel')}>
              <Sheet size={16} /> Excel
            </Button>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 space-y-8">
        
        {/* Profile Header Summary */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="relative group">
             <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
             <img 
              src={student.photoUrl} 
              alt={student.name} 
              className="relative w-32 h-32 rounded-full border-4 border-slate-900 ring-2 ring-indigo-500/30 object-cover"
            />
          </div>
          
          <div className="flex-1 space-y-3">
             <div>
               <h1 className="text-3xl font-bold text-slate-100">{student.name}</h1>
               <div className="flex items-center gap-3 mt-2 text-slate-400 text-sm">
                 <span className="flex items-center gap-1"><User size={14}/> {student.batch} Batch</span>
                 <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                 <span>MCA Dept</span>
                 {student.personalDetails.scholarship && (
                   <Badge variant="success" className="ml-2">Scholarship Student</Badge>
                 )}
               </div>
             </div>
             
             <div className="flex flex-wrap gap-4 pt-2">
               <a href={`mailto:${student.email}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-indigo-400 transition-colors bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
                 <Mail size={14} /> {student.email}
               </a>
               <a href={`tel:${student.phone}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-indigo-400 transition-colors bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
                 <Phone size={14} /> {student.phone}
               </a>
             </div>
          </div>

          {/* Quick Glances */}
          <div className="grid grid-cols-2 gap-3 min-w-[200px]">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white">{student.gpa}</span>
              <span className="text-xs text-slate-500 uppercase">CGPA</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold ${student.attendance < 75 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {student.attendance}%
              </span>
              <span className="text-xs text-slate-500 uppercase">Attend.</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-slate-800 flex overflow-x-auto no-scrollbar">
          <TabButton id="personal" label="Personal Dossier" icon={<User size={16}/>} />
          <TabButton id="academic" label="Academic Analytics" icon={<BookOpen size={16}/>} />
          <TabButton id="vault" label="Achievement Vault" icon={<Award size={16}/>} />
        </div>

        {/* --- Tab Content --- */}
        <div className="min-h-[400px]">
          
          {/* TAB 1: PERSONAL DOSSIER */}
          {activeTab === 'personal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-left-4 fade-in duration-300">
              
              {/* Bio Card */}
              <Card className="col-span-1 lg:col-span-2 space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <User className="text-indigo-500" />
                  <h3 className="font-semibold text-slate-200">Bio-Data</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                  <div>
                    <span className="text-xs text-slate-500 uppercase block mb-1">Date of Birth</span>
                    <div className="flex items-center gap-2 text-slate-200">
                       <Calendar size={16} className="text-slate-500" />
                       {new Date(student.personalDetails.dob).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase block mb-1">Blood Group</span>
                    <div className="flex items-center gap-2 text-slate-200">
                       <Droplet size={16} className="text-rose-500" />
                       {student.personalDetails.bloodGroup}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase block mb-1">Admission Type</span>
                    <div className="flex items-center gap-2 text-slate-200">
                       <BookOpen size={16} className="text-slate-500" />
                       {student.personalDetails.admissionCategory} Quota
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase block mb-1">Current Address</span>
                    <div className="flex items-start gap-2 text-slate-200">
                       <MapPin size={16} className="text-slate-500 mt-1 flex-shrink-0" />
                       <span>
                         {student.personalDetails.address.street},<br/>
                         {student.personalDetails.address.city}, {student.personalDetails.address.state} - {student.personalDetails.address.zip}
                       </span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Guardian & Socials Column */}
              <div className="space-y-6">
                {/* Guardian Info */}
                <Card>
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="text-emerald-500" />
                    <h3 className="font-semibold text-slate-200">Guardian Info</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-slate-500 block">Name</span>
                      <p className="text-slate-200 font-medium">{student.personalDetails.guardian.name} <span className="text-slate-500 text-sm">({student.personalDetails.guardian.relation})</span></p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Emergency Contact</span>
                      <p className="text-slate-200 font-mono">{student.personalDetails.guardian.phone}</p>
                    </div>
                  </div>
                </Card>

                {/* Digital Footprint */}
                <Card>
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="text-blue-500" />
                    <h3 className="font-semibold text-slate-200">Digital Footprint</h3>
                  </div>
                  <div className="flex flex-col gap-3">
                    {student.personalDetails.socials.linkedin && (
                      <a href={`https://${student.personalDetails.socials.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300">
                        <Linkedin size={18} className="text-[#0077b5]" /> 
                        <span className="text-sm">LinkedIn Profile</span>
                      </a>
                    )}
                    {student.personalDetails.socials.github && (
                      <a href={`https://${student.personalDetails.socials.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300">
                        <Github size={18} className="text-white" /> 
                        <span className="text-sm">GitHub Repositories</span>
                      </a>
                    )}
                    {student.personalDetails.socials.portfolio && (
                      <a href={`https://${student.personalDetails.socials.portfolio}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300">
                        <Globe size={18} className="text-emerald-400" /> 
                        <span className="text-sm">Personal Portfolio</span>
                      </a>
                    )}
                    {student.personalDetails.socials.instagram && (
                      <a href={`https://${student.personalDetails.socials.instagram}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300">
                        <Instagram size={18} className="text-pink-500" /> 
                        <span className="text-sm">Instagram Profile</span>
                      </a>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 2: ACADEMIC ANALYTICS */}
          {activeTab === 'academic' && (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-right-4 fade-in duration-300">
               {/* Attendance Gauge */}
               <Card className="relative flex flex-col items-center justify-center min-h-[350px]">
                <h3 className="absolute top-6 left-6 font-semibold text-slate-200 flex items-center gap-2">
                  Attendance Tracker
                  {student.attendance < 75 && (
                    <Badge variant="danger" className="animate-pulse">Critical</Badge>
                  )}
                </h3>
                <div className="w-full h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={attendanceData}
                        cx="50%"
                        cy="70%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={80}
                        outerRadius={100}
                        paddingAngle={0}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill={attendanceColor} />
                        <Cell fill="#334155" /> 
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[10%] text-center mt-8">
                    <span className="text-4xl font-bold text-white block">{student.attendance}%</span>
                    <span className="text-xs text-slate-400 uppercase tracking-widest">Present</span>
                  </div>
                </div>
              </Card>

              {/* Academic Trends */}
              <Card className="lg:col-span-2 min-h-[350px] flex flex-col">
                <div className="mb-6 flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-slate-200">Internal Performance Trends</h3>
                    <p className="text-sm text-slate-500">Comparative Analysis vs Class Average</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 uppercase">GPA Forecast</span>
                    <div className="text-xl font-bold text-indigo-400 flex items-center justify-end gap-1">
                      {gpaForecast}
                      <span className="text-[10px] bg-slate-800 px-1 rounded text-slate-400">Est.</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 w-full min-h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={student.academicTrend}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="testName" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                      <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                        itemStyle={{ color: '#e2e8f0' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#6366f1" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorScore)" 
                        name="Student Score"
                        animationDuration={1500}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="classAverage" 
                        stroke="#94a3b8" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        fillOpacity={0} 
                        strokeOpacity={0.5}
                        fill="transparent" 
                        name="Class Average"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Skills Radar */}
              <Card className="lg:col-span-3 min-h-[400px] flex flex-col items-center">
                 <div className="w-full text-left mb-4">
                   <h3 className="font-semibold text-slate-200">Competency Radar</h3>
                   <p className="text-sm text-slate-500">Skill Distribution</p>
                 </div>
                 <div className="w-full max-w-2xl h-[300px]">
                   <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={student.skills}>
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="Student"
                        dataKey="A"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        fill="#8b5cf6"
                        fillOpacity={0.4}
                      />
                      <Radar
                        name="Class Avg"
                        dataKey="B"
                        stroke="#475569"
                        strokeWidth={1}
                        fill="#475569"
                        fillOpacity={0.1}
                      />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff' }}/>
                    </RadarChart>
                  </ResponsiveContainer>
                 </div>
              </Card>
             </div>
          )}

          {/* TAB 3: ACHIEVEMENT VAULT */}
          {activeTab === 'vault' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 fade-in duration-300">
              
              {/* Stats Summary for Vault */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-xl p-4">
                  <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">Total Awards</span>
                  <div className="text-3xl font-bold text-white mt-1">{student.achievements.length}</div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                   <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Events</span>
                   <div className="text-3xl font-bold text-slate-200 mt-1">{student.events.length}</div>
                </div>
              </div>

              {/* Achievements Grid */}
              <div>
                <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                   <Award className="text-amber-500" size={20}/> Honors & Certifications
                </h3>
                {student.achievements.length === 0 ? (
                  <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl text-slate-500">
                    No achievements recorded yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {student.achievements.map((ach) => (
                      <Card key={ach.id} className="flex gap-4 items-start group hover:border-indigo-500/30">
                        <div className={`p-3 rounded-lg flex-shrink-0 ${
                          ach.category === AchievementType.HONOR ? 'bg-amber-500/10 text-amber-500' :
                          ach.category === AchievementType.CERTIFICATION ? 'bg-emerald-500/10 text-emerald-500' :
                          'bg-indigo-500/10 text-indigo-500'
                        }`}>
                          <Star size={24} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">{ach.title}</h4>
                          <p className="text-sm text-slate-400">{ach.issuer}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1"><Calendar size={12}/> {ach.date}</span>
                            <Badge variant={
                              ach.category === AchievementType.HONOR ? 'warning' :
                              ach.category === AchievementType.CERTIFICATION ? 'success' : 'info'
                            }>
                              {ach.category}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Event Timeline */}
              <div>
                <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                   <Calendar className="text-indigo-500" size={20}/> Event Participation History
                </h3>
                {student.events.length === 0 ? (
                  <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl text-slate-500">
                    No event participation recorded.
                  </div>
                ) : (
                  <div className="relative border-l border-slate-800 ml-4 space-y-8 py-2">
                    {student.events.map((event) => (
                      <div key={event.id} className="relative pl-8 group">
                        {/* Timeline Dot */}
                        <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-700 border border-slate-900 group-hover:bg-indigo-500 transition-colors"></div>
                        
                        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 group-hover:bg-slate-900 group-hover:border-indigo-500/20 transition-all">
                           <div className="flex justify-between items-start">
                              <h4 className="font-medium text-slate-200">{event.name}</h4>
                              <Badge variant={
                                event.status === EventStatus.WINNER ? 'warning' : 
                                event.status === EventStatus.RUNNER_UP ? 'info' : 'neutral'
                              }>
                                {event.status}
                              </Badge>
                           </div>
                           <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                             <span>{event.date}</span>
                             <span>•</span>
                             <span className="text-indigo-400">{event.type}</span>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default StudentProfile;