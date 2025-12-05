import React, { useState } from 'react';
import { 
  Shield, 
  CheckCircle, 
  QrCode, 
  Bell, 
  User, 
  Home, 
  Briefcase, 
  Award,
  ChevronRight,
  Lock,
  Eye,
} from 'lucide-react';
import { Credential, TabType } from '../types';

// Mock Data for Initial State
const INITIAL_CREDENTIALS: Credential[] = [
  {
    id: 1,
    title: "Contract Completion",
    issuer: "Mrs. Sarah Lee",
    date: "Oct 2023",
    type: "employment",
    verified: true,
    skills: ["Child Care", "Housekeeping"]
  },
  {
    id: 2,
    title: "Elderly Care Certificate",
    issuer: "HK Health Training Ctr",
    date: "Aug 2022",
    type: "education",
    verified: true,
    skills: ["First Aid", "Patient Mobility"]
  }
];

const PENDING_CREDENTIAL: Credential = {
  id: 3,
  title: "Reference Letter & Skills",
  issuer: "Mr. Chan Tai Man",
  date: "Nov 2025",
  type: "employment",
  verified: true,
  skills: ["Cantonese Cuisine", "Time Management", "Independent"]
};

export default function FDWWalletApp() {
  const [activeTab, setActiveTab] = useState<TabType>('wallet');
  const [credentials, setCredentials] = useState<Credential[]>(INITIAL_CREDENTIALS);
  const [pending, setPending] = useState<Credential | null>(PENDING_CREDENTIAL);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(1);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Handle accepting the pending credential
  const handleAccept = () => {
    if (pending) {
      setCredentials([pending, ...credentials]);
      setPending(null);
      setNotificationCount(0);
      setShowAcceptModal(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  // Render the Wallet (Home) Tab
  const renderWallet = () => (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Profile Header Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-4 -translate-y-4">
          <Shield size={120} />
        </div>
        
        <div className="flex items-center space-x-4 relative z-10">
          <div className="h-16 w-16 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-2xl font-bold">
            MS
          </div>
          <div>
            <h2 className="text-xl font-bold">Maria Santos</h2>
            <div className="flex items-center space-x-1 text-blue-100 text-sm">
              <span>ID: 8392-****</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between bg-white/10 rounded-xl p-3 backdrop-blur-sm">
          <div className="flex flex-col">
            <span className="text-xs text-blue-200 uppercase tracking-wider">Trust Score</span>
            <span className="text-2xl font-bold text-white">100%</span>
          </div>
          <div className="flex items-center space-x-2 text-green-300 bg-green-900/30 px-3 py-1 rounded-full">
            <Shield size={16} fill="currentColor" />
            <span className="text-sm font-medium">Verified</span>
          </div>
        </div>
      </div>

      {/* Action Required Alert */}
      {notificationCount > 0 && (
        <button 
          onClick={() => setShowAcceptModal(true)}
          className="w-full bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center justify-between shadow-sm active:scale-95 transition-transform"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-2 rounded-full text-orange-600">
              <Bell size={20} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-gray-800">1 Pending Credential</h3>
              <p className="text-xs text-gray-500">Issued by Mr. Chan Tai Man</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </button>
      )}

      {/* Credentials List */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <Award className="mr-2 text-blue-600" size={20} />
          Your Credentials
        </h3>
        <div className="space-y-4">
          {credentials.map((cred) => (
            <div key={cred.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  {cred.type === 'employment' ? (
                    <Briefcase size={16} className="text-gray-400" />
                  ) : (
                    <Award size={16} className="text-gray-400" />
                  )}
                  <span className="text-xs font-medium text-gray-500 uppercase">{cred.type}</span>
                </div>
                {cred.verified && (
                  <Shield size={16} className="text-green-500" fill="currentColor" />
                )}
              </div>
              <h4 className="font-bold text-gray-800 text-lg mb-1">{cred.title}</h4>
              <p className="text-sm text-gray-600 mb-3">Issued by {cred.issuer} • {cred.date}</p>
              
              <div className="flex flex-wrap gap-2">
                {cred.skills.map((skill, i) => (
                  <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Render the Share/QR Tab
  const renderShare = () => (
    <div className="space-y-8 pt-4 pb-20 animate-in slide-in-from-right duration-300">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">Share Profile</h2>
        <p className="text-gray-500 px-8">Show this code to a potential employer to instantly verify your history.</p>
      </div>

      {/* QR Card */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mx-4 border border-gray-100 flex flex-col items-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        
        {/* Simulated QR Code */}
        <div className="relative group">
           <div className={`h-64 w-64 bg-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden ${privacyMode ? 'border-4 border-green-500' : 'border-4 border-blue-500'}`}>
             {/* This simulates the QR pattern */}
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
             <QrCode size={140} className="text-white" />
             
             {/* Scan Me overlay */}
             <div className="absolute bottom-4 text-white/70 text-xs font-mono tracking-widest">SCAN TO VERIFY</div>
           </div>
        </div>

        <div className="text-center">
           <h3 className="font-bold text-lg text-gray-800">Maria Santos</h3>
           <p className={`text-sm font-medium ${privacyMode ? 'text-green-600' : 'text-blue-600'}`}>
             {privacyMode ? 'Limited Disclosure Active' : 'Full Professional Profile'}
           </p>
        </div>
      </div>

      {/* Privacy Controls - CRITICAL FOR PITCH */}
      <div className="bg-gray-50 mx-4 p-4 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            {privacyMode ? <Lock size={20} className="text-green-600" /> : <Eye size={20} className="text-blue-600" />}
            <span className="font-bold text-gray-700">Data Privacy Mode</span>
          </div>
          <button 
            onClick={() => setPrivacyMode(!privacyMode)}
            className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ${privacyMode ? 'bg-green-500' : 'bg-gray-300'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${privacyMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
          </button>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          {privacyMode 
            ? "Only showing verified employment history and certificates. Personal contact details and current address are HIDDEN."
            : "Sharing full profile including contact details, bio, and all badges."}
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 font-sans">
      {/* Mobile Device Frame Simulator */}
      <div className="w-full max-w-md h-[850px] bg-white shadow-2xl rounded-[3rem] overflow-hidden relative border-8 border-gray-900">
        
        {/* Status Bar Mockup */}
        <div className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center text-xs font-medium z-50 relative">
          <span>9:41</span>
          <div className="flex space-x-2">
            <span>5G</span>
            <div className="w-4 h-2.5 bg-white rounded-sm"></div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="h-full overflow-y-auto pb-20 bg-gray-50">
          <div className="p-6 pt-4">
            {activeTab === 'wallet' ? renderWallet() : renderShare()}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-4 pb-8 flex justify-around items-center z-40">
          <button 
            onClick={() => setActiveTab('wallet')}
            className={`flex flex-col items-center space-y-1 ${activeTab === 'wallet' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Home size={24} strokeWidth={activeTab === 'wallet' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Wallet</span>
          </button>
          
          {/* Center Add Button (Disabled for demo) */}
          <div className="w-12 h-12 bg-blue-600 rounded-full -mt-8 shadow-lg shadow-blue-600/30 flex items-center justify-center text-white">
            <User size={24} />
          </div>

          <button 
            onClick={() => setActiveTab('share')}
            className={`flex flex-col items-center space-y-1 ${activeTab === 'share' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <QrCode size={24} strokeWidth={activeTab === 'share' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Share</span>
          </button>
        </div>

        {/* MODAL: Accept Credential */}
        {showAcceptModal && pending && (
          <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
              <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Shield className="text-blue-600" size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">New Credential</h3>
                  <p className="text-sm text-gray-500">Signed by {pending.issuer}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3 border border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Type</span>
                  <span className="font-medium text-gray-900">Employment Reference</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Period</span>
                  <span className="font-medium text-gray-900">2023 - 2025</span>
                </div>
                <div className="border-t border-gray-200 my-2"></div>
                <div>
                  <span className="text-gray-500 text-xs uppercase tracking-wide block mb-2">Verified Skills</span>
                  <div className="flex flex-wrap gap-2">
                    {pending.skills.map(s => (
                      <span key={s} className="text-xs bg-white border border-gray-200 px-2 py-1 rounded shadow-sm text-gray-700">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowAcceptModal(false)}
                  className="flex-1 py-3.5 rounded-xl border border-gray-300 font-semibold text-gray-700"
                >
                  Decline
                </button>
                <button 
                  onClick={handleAccept}
                  className="flex-1 py-3.5 rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/20"
                >
                  Verify & Add
                </button>
              </div>
              
              <p className="text-center text-[10px] text-gray-400 mt-4">
                Secured by Azure Confidential Ledger • W3C Verifiable Credential
              </p>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {showToast && (
          <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-gray-900/90 text-white px-4 py-2 rounded-full text-sm font-medium shadow-xl flex items-center space-x-2 z-50 animate-in slide-in-from-top fade-in duration-300">
            <CheckCircle size={16} className="text-green-400" />
            <span>Credential added to blockchain</span>
          </div>
        )}

      </div>
    </div>
  );
}