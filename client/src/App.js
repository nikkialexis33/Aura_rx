import React from 'react';
import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import ResumeEditor from './components/ResumeEditor';
import TemplatePicker from './components/TemplatePicker';
import ShareView from './components/ShareView';
import VoiceCoachDrawer from './components/VoiceCoachDrawer';
import { useVoice } from './hooks/useVoice';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Logo = styled.h1`
  color: white;
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Main = styled.main`
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
`;

const WelcomeContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
`;

const WelcomeTitle = styled.h2`
  font-size: 2.5rem;
  color: #1a202c;
  margin-bottom: 1rem;
`;

const WelcomeDescription = styled.p`
  font-size: 1.2rem;
  color: #4a5568;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ActionButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  margin: 0 1rem;
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
  }
  
  &:focus-visible {
    outline: 2px solid #4c51bf;
    outline-offset: 2px;
  }
`;

function Welcome() {
  return (
    <WelcomeContainer>
      <WelcomeTitle>Welcome to Aura RX</WelcomeTitle>
      <WelcomeDescription>
        Create professional, ATS-friendly resumes with AI-powered feedback and voice coaching. 
        Choose from multiple templates and get real-time suggestions to make your resume stand out.
      </WelcomeDescription>
      <ActionButton onClick={() => window.location.href = '/editor'}>
        Create New Resume
      </ActionButton>
      <ActionButton onClick={() => window.location.href = '/templates'}>
        Browse Templates
      </ActionButton>
    </WelcomeContainer>
  );
}

function App() {
  const { isListening, isVoiceCoachOpen, setVoiceCoachOpen } = useVoice();

  return (
    <AppContainer>
      <Header>
        <Logo>Aura RX</Logo>
      </Header>
      
      <Main>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/editor" element={<ResumeEditor />} />
          <Route path="/editor/:id" element={<ResumeEditor />} />
          <Route path="/templates" element={<TemplatePicker />} />
          <Route path="/share/:shareId" element={<ShareView />} />
        </Routes>
      </Main>
      
      <VoiceCoachDrawer
        isOpen={isVoiceCoachOpen}
        onClose={() => setVoiceCoachOpen(false)}
        isListening={isListening}
      />
    </AppContainer>
  );
}

export default App;