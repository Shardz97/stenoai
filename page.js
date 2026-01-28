'use client';

import { useState, useRef, useEffect } from 'react';
import './globals.css';

export default function Home() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordCounter, setRecordCounter] = useState(0);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [currentSummary, setCurrentSummary] = useState('');
  const [timer, setTimer] = useState('00:00');
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });
  const [sessionHistory, setSessionHistory] = useState([]);
  const [hasAudio, setHasAudio] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const startTimeRef = useRef(null);
  const timerIntervalRef = useRef(null);

  useEffect(() => {
    // Load history from localStorage
    const stored = localStorage.getItem('stenoai_history');
    if (stored) {
      const history = JSON.parse(stored);
      setSessionHistory(history);
      setRecordCounter(history.length);
    }
  }, []);

  const toggleRecording = async () => {
    if (!isRecording) {
      await startRecording();
    } else {
      stopRecording();
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.addEventListener('dataavailable', (event) => {
        audioChunksRef.current.push(event.data);
      });

      mediaRecorderRef.current.addEventListener('stop', () => {
        setHasAudio(true);
        showStatus('Recording saved successfully!', 'success');
      });

      mediaRecorderRef.current.start();
      setIsRecording(true);
      startTimeRef.current = Date.now();

      startTimer();
      showStatus('Recording started. Speak clearly into the microphone.', 'info');
    } catch (err) {
      showStatus('Error: Unable to access microphone. Please check permissions.', 'error');
      console.error('Microphone error:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      
      setIsRecording(false);
      stopTimer();
    }
  };

  const startTimer = () => {
    timerIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const seconds = Math.floor(elapsed / 1000);
      const minutes = Math.floor(seconds / 60);
      const displaySeconds = seconds % 60;
      setTimer(`${String(minutes).padStart(2, '0')}:${String(displaySeconds).padStart(2, '0')}`);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const processTranscription = async () => {
    if (!hasAudio) return;

    setIsProcessing(true);
    showStatus('🤖 AI is transcribing your audio... This may take a moment.', 'info');

    // Simulate API call
    setTimeout(() => {
      const transcript = generateSimulatedTranscript();
      const summary = generateSimulatedSummary(transcript);

      setCurrentTranscript(transcript);
      setCurrentSummary(summary);

      const newRecord = {
        id: recordCounter + 1,
        date: new Date().toLocaleString(),
        transcript,
        summary
      };

      const updatedHistory = [newRecord, ...sessionHistory];
      setSessionHistory(updatedHistory);
      setRecordCounter(recordCounter + 1);
      localStorage.setItem('stenoai_history', JSON.stringify(updatedHistory));

      setIsProcessing(false);
      showStatus('✅ Transcription completed successfully!', 'success');
    }, 2500);
  };

  const generateSimulatedTranscript = () => {
    const samples = [
      "Your Honor, counsel for the defense, ladies and gentlemen of the jury. Today we are here to examine the facts surrounding the case of State v. Johnson. The evidence will show that on the evening of March 15th, 2024, the defendant was present at the location in question. Multiple witnesses have testified to seeing the defendant's vehicle in the parking lot at approximately 8:47 PM. The prosecution contends that this places the defendant at the scene during the time the alleged incident occurred. We will present forensic evidence, witness testimony, and documentary proof that establishes the defendant's involvement beyond a reasonable doubt.",
      "The plaintiff alleges breach of contract occurring on January 10, 2024. According to the signed agreement dated November 5, 2023, the defendant was obligated to deliver the specified goods within 90 days of contract execution. However, as of the complaint filing date, no delivery had been made despite multiple requests and written notices sent to the defendant's registered business address. The plaintiff seeks compensation for economic damages totaling $125,000, plus interest and legal fees as outlined in Section 12 of the original contract.",
      "This deposition is being taken in the matter of Brown v. City Municipal Services, case number 2024-CV-8842. Present are counsel for both parties and the witness, Dr. Sarah Mitchell. Dr. Mitchell, please state your full name and occupation for the record. Doctor, can you describe your professional relationship with the defendant? How long have you been practicing in your field? Can you explain the procedures that were followed on the date in question?"
    ];
    return samples[Math.floor(Math.random() * samples.length)];
  };

  const generateSimulatedSummary = (text) => {
    if (text.includes('Your Honor')) {
      return "Summary: Opening statement in State v. Johnson case. Defense presents evidence placing defendant at scene on March 15, 2024 at 8:47 PM based on witness testimony and forensic evidence. Prosecution argues for proof beyond reasonable doubt.";
    } else if (text.includes('plaintiff alleges')) {
      return "Summary: Breach of contract claim filed against defendant for failure to deliver goods within 90-day contractual period. Plaintiff seeking $125,000 in economic damages plus interest and legal fees per contract Section 12.";
    } else {
      return "Summary: Deposition of Dr. Sarah Mitchell in Brown v. City Municipal Services case. Testimony covers professional background, relationship with defendant, and observations regarding maintenance protocol procedures on specified date.";
    }
  };

  const clearRecording = () => {
    setHasAudio(false);
    setCurrentTranscript('');
    setCurrentSummary('');
    setTimer('00:00');
    audioChunksRef.current = [];
    showStatus('Cleared. Ready for new recording.', 'info');
  };

  const downloadPDF = () => {
    if (!currentTranscript) return;

    const content = `
StenoAI - Court Stenography Report
Record #${recordCounter}
Date: ${new Date().toLocaleString()}

═══════════════════════════════════════════════════════════

TRANSCRIPT:
${currentTranscript}

═══════════════════════════════════════════════════════════

SUMMARY:
${currentSummary}

═══════════════════════════════════════════════════════════

Generated by StenoAI - AI-Powered Court Stenography System
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `StenoAI_Record_${recordCounter}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showStatus('📄 Report downloaded successfully!', 'success');
  };

  const copyToClipboard = () => {
    if (!currentTranscript) return;
    const text = `TRANSCRIPT:\n${currentTranscript}\n\nSUMMARY:\n${currentSummary}`;
    navigator.clipboard.writeText(text).then(() => {
      showStatus('📋 Copied to clipboard!', 'success');
    });
  };

  const loadHistoryItem = (record) => {
    setCurrentTranscript(record.transcript);
    setCurrentSummary(record.summary);
    showStatus(`Loaded Record #${record.id}`, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showStatus = (text, type) => {
    setStatusMessage({ text, type });
    setTimeout(() => setStatusMessage({ text: '', type: '' }), 5000);
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo">S·AI</div>
            <div>
              <h1>StenoAI</h1>
              <div className="tagline">AI-Powered Court Stenography System</div>
            </div>
          </div>
          <div className="record-counter">
            <div className="record-counter-label">Session Records</div>
            <div className="record-counter-value">{recordCounter}</div>
          </div>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="demo-notice">
        <div className="demo-notice-title">🎯 Interactive Demo Mode</div>
        <div className="demo-notice-text">
          This is a fully functional web interface. In production, it would connect to backend APIs for Whisper transcription, 
          T5 summarization, and database storage. Currently running with simulated AI responses for demonstration.
        </div>
      </div>

      {/* Main Grid */}
      <div className="main-grid">
        {/* Recording Section */}
        <div className="card">
          <h2 className="card-title">
            <span className="card-icon">🎙️</span>
            Audio Recording
          </h2>
          
          <div className="recording-controls">
            <button 
              className={`record-button ${isRecording ? 'recording' : ''}`}
              onClick={toggleRecording}
            >
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </button>
            
            <div className={`recording-status ${isRecording ? 'active' : ''}`}>
              {isRecording ? '🔴 Recording in progress...' : hasAudio ? 'Recording stopped' : 'Ready to record'}
            </div>
            <div className="timer">{timer}</div>
          </div>

          <div className="audio-visualizer">
            {[20, 35, 50, 30, 45, 60, 40, 25, 55, 30].map((height, i) => (
              <div 
                key={i} 
                className="visualizer-bar" 
                style={{ 
                  height: `${isRecording ? Math.random() * 60 + 20 : height}px`,
                  transition: 'height 0.1s ease'
                }}
              />
            ))}
          </div>

          <div className="action-buttons">
            <button 
              className="btn btn-primary" 
              onClick={processTranscription}
              disabled={!hasAudio || isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="loading"></span>
                  <span>Processing...</span>
                </>
              ) : (
                <span>🤖 Transcribe</span>
              )}
            </button>
            <button className="btn btn-secondary" onClick={clearRecording}>
              <span>🗑️ Clear</span>
            </button>
          </div>

          {statusMessage.text && (
            <div className={`status-message status-${statusMessage.type} show`}>
              {statusMessage.text}
            </div>
          )}
        </div>

        {/* Transcript Section */}
        <div className="card">
          <h2 className="card-title">
            <span className="card-icon">📝</span>
            Transcription & Summary
          </h2>
          
          <div className="transcript-box">
            {currentTranscript || ''}
          </div>
          
          <div className="summary-box">
            {currentSummary || ''}
          </div>

          <div className="action-buttons">
            <button 
              className="btn btn-primary" 
              onClick={downloadPDF}
              disabled={!currentTranscript}
            >
              <span>📄 Download PDF</span>
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={copyToClipboard}
              disabled={!currentTranscript}
            >
              <span>📋 Copy Text</span>
            </button>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="card">
        <h2 className="card-title">
          <span className="card-icon">📚</span>
          Session History
        </h2>
        <div className="history-list">
          {sessionHistory.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray)', padding: '40px' }}>
              No recordings yet. Start your first session above!
            </div>
          ) : (
            sessionHistory.map(record => (
              <div 
                key={record.id} 
                className="history-item"
                onClick={() => loadHistoryItem(record)}
              >
                <div className="history-item-header">
                  <div className="history-item-title">Record #{record.id}</div>
                  <div className="history-item-date">{record.date}</div>
                </div>
                <div className="history-item-preview">{record.transcript}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
