
import React, { useState, useEffect } from 'react';
import { Screen } from './types';
import SignIn from './screens/SignIn';
import Home from './screens/Home';
import Trends from './screens/Trends';
import Care from './screens/Care';
import Profile from './screens/Profile';
import VoiceCheck from './screens/VoiceCheck';
import MotorCheck from './screens/MotorCheck';
import Security from './screens/Security';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SIGN_IN);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return true; 
    }
    return true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
    const frame = document.querySelector('.phone-frame');
    if (frame) frame.scrollTo(0, 0);
  };

  const triggerToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    // Timing slightly shorter than the animation cycle to ensure clean state reset
    setTimeout(() => setShowToast(false), 2900);
  };

  const handleSignIn = () => {
    setIsAuthenticated(true);
    navigate(Screen.HOME);
    triggerToast('Welcome back, James');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    navigate(Screen.SIGN_IN);
    triggerToast('Signed out successfully');
  };

  const renderScreen = () => {
    const screenProps = {
      isDarkMode,
      toggleDarkMode: () => setIsDarkMode(!isDarkMode),
    };

    if (!isAuthenticated) {
      return <SignIn onSignIn={handleSignIn} isDarkMode={isDarkMode} />;
    }

    switch (currentScreen) {
      case Screen.HOME:
        return <Home onNavigate={navigate} {...screenProps} />;
      case Screen.TRENDS:
        return <Trends {...screenProps} />;
      case Screen.CARE:
        return <Care {...screenProps} />;
      case Screen.PROFILE:
        return <Profile 
          onToggleTheme={() => setIsDarkMode(!isDarkMode)} 
          onNavigate={navigate} 
          onSignOut={handleSignOut}
          isDarkMode={isDarkMode} 
        />;
      case Screen.VOICE_CHECK:
        return <VoiceCheck onComplete={() => {
          navigate(Screen.HOME);
          triggerToast('Voice analysis saved successfully!');
        }} onCancel={() => navigate(Screen.HOME)} {...screenProps} />;
      case Screen.MOTOR_CHECK:
        return <MotorCheck onComplete={() => {
          navigate(Screen.HOME);
          triggerToast('Tremor analysis saved successfully!');
        }} onCancel={() => navigate(Screen.HOME)} {...screenProps} />;
      case Screen.SECURITY:
        return <Security 
          onBack={() => navigate(Screen.PROFILE)} 
          triggerToast={triggerToast} 
          isDarkMode={isDarkMode} 
        />;
      default:
        return <Home onNavigate={navigate} {...screenProps} />;
    }
  };

  const isFullFlowScreen = [Screen.SIGN_IN, Screen.VOICE_CHECK, Screen.MOTOR_CHECK, Screen.SECURITY].includes(currentScreen);

  return (
    <div className={`phone-frame transition-colors duration-500 ${isDarkMode ? 'bg-dark-bg text-slate-100' : 'bg-light-bg text-slate-800'}`}>
      {showToast && (
        <div className="fixed top-12 left-1/2 z-[100] w-[85%] animate-toast-bounce">
          <div className="bg-brand-green text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3">
            <span className="material-symbols-outlined fill-icon text-2xl">check_circle</span>
            <span className="text-sm font-bold">{toastMessage}</span>
          </div>
        </div>
      )}

      <div className={`min-h-full ${!isFullFlowScreen ? 'pb-24' : ''}`}>
        {renderScreen()}
      </div>
      
      {isAuthenticated && !isFullFlowScreen && (
        <div className="sticky bottom-0 left-0 right-0 p-4 pb-8 flex justify-center pointer-events-none z-50">
          <div className="w-full pointer-events-auto">
            <BottomNav currentScreen={currentScreen} onNavigate={navigate} isDarkMode={isDarkMode} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
