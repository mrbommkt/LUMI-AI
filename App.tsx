import React, { useState, useEffect } from 'react';
import LumiHeader from './components/LumiHeader';
import ChatInterface from './components/ChatInterface';
import Onboarding from './components/Onboarding';
import OrkutSidebar from './components/OrkutSidebar';
import { UserProfile } from './types';
import { registerUser, getUserProfile } from './services/supabaseService';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);

  // Check local storage on load (optional persistence)
  useEffect(() => {
    const initUser = async () => {
      const saved = localStorage.getItem('lumi_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Refresh from DB to get AI Name if missing in local storage
        const dbUser = await getUserProfile(parsed.email);
        if (dbUser) {
           setUser(dbUser);
        } else {
           setUser(parsed);
        }
      }
    };
    initUser();
  }, []);

  const handleOnboardingComplete = async (profile: UserProfile) => {
    // Register and get the profile back (which includes the random AI Name)
    const finalProfile = await registerUser(profile);
    setUser(finalProfile);
    localStorage.setItem('lumi_user', JSON.stringify(finalProfile));
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#09090b] text-zinc-100 font-sans selection:bg-cyan-900/30 overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-900/5 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-cyan-900/5 rounded-full blur-[100px]" />
      </div>

      {!user && <Onboarding onComplete={handleOnboardingComplete} />}

      {user && (
        <>
          {/* Main Layout: Sidebar (Left) + Chat (Right) */}
          <div className="flex-1 flex flex-col md:flex-row h-full relative z-10 max-w-7xl mx-auto w-full shadow-2xl md:my-4 md:rounded-2xl md:overflow-hidden md:border md:border-white/5 bg-black/40 backdrop-blur-sm">
            
            {/* Left Column: Sidebar / Profile */}
            <OrkutSidebar user={user} />

            {/* Right Column: Chat Interface */}
            <main className="flex-1 flex flex-col bg-transparent relative">
              <div className="hidden md:block">
                 <LumiHeader /> 
              </div>
              <ChatInterface user={user} />
            </main>
          </div>
        </>
      )}
    </div>
  );
};

export default App;