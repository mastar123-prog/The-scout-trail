import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Volume2, VolumeX } from 'lucide-react';

import { soundtrackManager } from './lib/soundtrack';
import { QUESTIONS_DATABASE } from './data/questions';
import { 
  SCOUT_TEMPLATES, 
  STANDARD_OBSTACLES, 
  MINI_BOSSES, 
  ACTION_EFFECTS_TEMPLATES, 
  CHANCE_EVENTS, 
  HIGH_ADVENTURE_PRESETS,
  PHILMONT_OBSTACLES,
  SEABASE_OBSTACLES,
  NORTHERN_TIER_OBSTACLES,
  BECHTEL_OBSTACLES
} from './data/constants';
import { ScoutCardView, EnemyCardView, ActionCardView } from './components/CardViews';
import { MapDisplay } from './components/MapDisplay';
import { ActionMinigames } from './components/ActionMinigames';

export const TERRITORY_THEMES = {
  classic: {
    accentColor: '#10b981', // emerald
    glowColor: 'rgba(16, 185, 129, 0.15)',
    headingTextColorLight: 'text-emerald-950',
    headingTextColorDark: 'text-[#e1dbb2]',
    primaryBgLight: 'bg-[#faf6eb]/95',
    primaryBgDark: 'bg-[#1a2b1a]/95',
    borderColorLight: 'border-[#a3b899]',
    borderColorDark: 'border-[#3d4d3d]',
    badgeBgLight: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    badgeBgDark: 'bg-[#142614] text-green-400 border-green-800',
    primaryButtonBgLight: 'bg-emerald-800 hover:bg-emerald-700 text-white',
    primaryButtonBgDark: 'bg-emerald-750 hover:bg-emerald-750 text-white',
    territoryNameColorLight: 'text-emerald-800',
    territoryNameColorDark: 'text-emerald-400',
    gradientBg: {
      light: 'radial-gradient(circle at center, #faf6eb 0%, #ede8d5 100%)',
      dark: 'radial-gradient(circle at center, #1a241a 0%, #0d140d 100%)'
    },
    headerDecoration: 'bg-[#b8860b]'
  },
  philmont: {
    accentColor: '#d97706', // amber/brownish mountain
    glowColor: 'rgba(217, 119, 6, 0.15)',
    headingTextColorLight: 'text-amber-950',
    headingTextColorDark: 'text-[#ffd984]',
    primaryBgLight: 'bg-[#fcf7ee]/95',
    primaryBgDark: 'bg-[#1f1912]/95',
    borderColorLight: 'border-[#c0b393]',
    borderColorDark: 'border-[#5d4037]',
    badgeBgLight: 'bg-amber-50 text-amber-805 border-amber-300',
    badgeBgDark: 'bg-[#2b1f14] text-amber-400 border-amber-900',
    primaryButtonBgLight: 'bg-[#a0522d] hover:bg-[#854120] text-white',
    primaryButtonBgDark: 'bg-amber-700 hover:bg-amber-600 text-white',
    territoryNameColorLight: 'text-amber-800',
    territoryNameColorDark: 'text-amber-400',
    gradientBg: {
      light: 'radial-gradient(circle at center, #faf3e0 0%, #ecdcb9 100%)',
      dark: 'radial-gradient(circle at center, #1c140d 0%, #0e0a05 100%)'
    },
    headerDecoration: 'bg-[#a0522d]'
  },
  seabase: {
    accentColor: '#06b6d4', // cyan lagoon
    glowColor: 'rgba(6, 182, 212, 0.15)',
    headingTextColorLight: 'text-cyan-950',
    headingTextColorDark: 'text-cyan-200',
    primaryBgLight: 'bg-[#f0fafb]/95',
    primaryBgDark: 'bg-[#0c1e24]/95',
    borderColorLight: 'border-[#99d5da]',
    borderColorDark: 'border-[#1a3d45]',
    badgeBgLight: 'bg-cyan-50 text-cyan-800 border-cyan-300',
    badgeBgDark: 'bg-[#061e24] text-cyan-400 border-cyan-900',
    primaryButtonBgLight: 'bg-cyan-700 hover:bg-cyan-600 text-white',
    primaryButtonBgDark: 'bg-cyan-600 hover:bg-cyan-500 text-white',
    territoryNameColorLight: 'text-cyan-700',
    territoryNameColorDark: 'text-cyan-400',
    gradientBg: {
      light: 'radial-gradient(circle at center, #f0fdfa 0%, #d5f5f6 100%)',
      dark: 'radial-gradient(circle at center, #06181d 0%, #030a0d 100%)'
    },
    headerDecoration: 'bg-cyan-500'
  },
  northern_tier: {
    accentColor: '#3b82f6', // canoe blue
    glowColor: 'rgba(59, 130, 246, 0.15)',
    headingTextColorLight: 'text-indigo-950',
    headingTextColorDark: 'text-indigo-200',
    primaryBgLight: 'bg-[#f4f7fe]/95',
    primaryBgDark: 'bg-[#0a1420]/95',
    borderColorLight: 'border-[#a3b6e8]',
    borderColorDark: 'border-[#152e4e]',
    badgeBgLight: 'bg-indigo-50 text-indigo-800 border-[#a3b6e8]',
    badgeBgDark: 'bg-[#061424] text-indigo-400 border border-indigo-900',
    primaryButtonBgLight: 'bg-[#1e40af] hover:bg-[#1d4ed8] text-white',
    primaryButtonBgDark: 'bg-indigo-750 hover:bg-indigo-650 text-white',
    territoryNameColorLight: 'text-indigo-800',
    territoryNameColorDark: 'text-indigo-400',
    gradientBg: {
      light: 'radial-gradient(circle at center, #f4f7fe 0%, #def2f7 100%)',
      dark: 'radial-gradient(circle at center, #0a1420 0%, #040912 100%)'
    },
    headerDecoration: 'bg-indigo-600'
  },
  bechtel: {
    accentColor: '#eab308', // yellow thunder action style
    glowColor: 'rgba(234, 179, 8, 0.15)',
    headingTextColorLight: 'text-slate-900',
    headingTextColorDark: 'text-[#ffebad]',
    primaryBgLight: 'bg-[#fafaf4]/95',
    primaryBgDark: 'bg-[#1a1b14]/95',
    borderColorLight: 'border-[#e0dcb4]',
    borderColorDark: 'border-[#4d4e38]',
    badgeBgLight: 'bg-yellow-50 text-yellow-800 border-yellow-300',
    badgeBgDark: 'bg-[#242514] text-yellow-400 border shadow-md border-yellow-904',
    primaryButtonBgLight: 'bg-yellow-600 hover:bg-yellow-700 text-stone-950 font-bold',
    primaryButtonBgDark: 'bg-yellow-500 hover:bg-yellow-600 text-stone-950 font-bold',
    territoryNameColorLight: 'text-yellow-800',
    territoryNameColorDark: 'text-[#ffd54f]',
    gradientBg: {
      light: 'radial-gradient(circle at center, #fafaf2 0%, #e8e8d5 100%)',
      dark: 'radial-gradient(circle at center, #171812 0%, #090a07 100%)'
    },
    headerDecoration: 'bg-yellow-500'
  }
};

// Synthesizer for retro retro sound effects
function playSound(type) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === 'heal') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(330, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.2);
      osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } else if (type === 'coin') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, ctx.currentTime); // B5
      osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.08); // E6
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'hit') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(60, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'victory') {
      osc.type = 'sine';
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
        g.gain.setValueAtTime(0.1, ctx.currentTime + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.12 + 0.3);
        o.start(ctx.currentTime + i * 0.12);
        o.stop(ctx.currentTime + i * 0.12 + 0.3);
      });
    }
  } catch (e) {
    console.error("Synthesizer audio blocked or not supported yet:", e);
  }
}

// Help sort and sequence all questions in order: scout, tfoot, sclass, fclass, star, life, eagle + eaglemeritbadges
const getTrailToEagleQuestions = () => {
  const scout = [];
  const tfoot = [];
  const sclass = [];
  const fclass = [];
  const star = [];
  const life = [];
  const eagle = [];

  QUESTIONS_DATABASE.forEach(q => {
    const tags = q.tags || [];
    if (tags.some(t => t === "scout-rank")) {
      scout.push(q);
    } else if (tags.some(t => t === "tenderfoot")) {
      tfoot.push(q);
    } else if (tags.some(t => t === "second-class")) {
      sclass.push(q);
    } else if (tags.some(t => t === "first-class")) {
      fclass.push(q);
    } else if (tags.some(t => t === "star")) {
      star.push(q);
    } else if (tags.some(t => t === "life")) {
      life.push(q);
    } else if (
      tags.some(t => 
        t === "eagle" || 
        t === "eagle-required-merit-badges" || 
        t === "citizenship-in-society" ||
        t.startsWith("citizenship") || 
        t.endsWith("-mb") || 
        t === "communication" || 
        t === "family-life" || 
        t === "emergency-preparedness" || 
        t === "lifesaving" || 
        t === "environmental-science" || 
        t === "sustainability" || 
        t === "hiking" || 
        t === "cycling" || 
        t === "personal-fitness" || 
        t === "personal-management"
      )
    ) {
      eagle.push(q);
    } else {
      // default fallback
      scout.push(q);
    }
  });

  return [...scout, ...tfoot, ...sclass, ...fclass, ...star, ...life, ...eagle];
};

export default function App() {
  const [stage, setStage] = useState('welcome');
  
  // Patrol & Currency Settings
  const [playerPatrol, setPlayerPatrol] = useState([]);
  const [activeLeaderIndex, setActiveLeaderIndex] = useState(0);
  const [userMorale, setUserMorale] = useState(100);
  const [maxMorale, setMaxMorale] = useState(100);
  const [meritBadges, setMeritBadges] = useState(30); // starts with spending badges
  const [backpackCapacity, setBackpackCapacity] = useState(4);
  const [actionGear, setActionGear] = useState([]);
  
  // Map and Floor tracking
  const [currentFloor, setCurrentFloor] = useState(1);
  const [mapNodes, setMapNodes] = useState([]);
  const [camouflageCount, setCamouflageCount] = useState(0);
  const [currentNodeState, setCurrentNodeState] = useState('pending');
  
  // Combat & Trail variables
  const [activeObstacle, setActiveObstacle] = useState(null);
  const [obstacleHp, setObstacleHp] = useState(0);
  const [isObstacleRevealed, setIsObstacleRevealed] = useState(false);
  const [combatLog, setCombatLog] = useState("Choose your active Scout to lead our patrol through the Whispering Woods.");
  const [streakOwner, setStreakOwner] = useState(null);
  const [streakCount, setStreakCount] = useState(1);
  const [activeArmor, setActiveArmor] = useState(0);
  const [appliedStoriesBuff, setAppliedStoriesBuff] = useState(false);
  
  // Trivia Engine
  const [questionFocus, setQuestionFocus] = useState("all");
  const [showSpecialtyConfig, setShowSpecialtyConfig] = useState(false);
  const [recentQuestionIds, setRecentQuestionIds] = useState([]);
  const [currentTrivia, setCurrentTrivia] = useState(null);
  const [triviaAnswersHistory, setTriviaAnswersHistory] = useState([]);
  const [feedbackAnswerOption, setFeedbackAnswerOption] = useState(null);
  const [selectedAnswersHistoryLogs, setSelectedAnswersHistoryLogs] = useState([]);
  const [scoutedAheadCount, setScoutedAheadCount] = useState(0);
  
  // Draft specific state
  const [draftStep, setDraftStep] = useState(0);
  const [draftChoices, setDraftChoices] = useState([]);
  const [activeDraftTrivia, setActiveDraftTrivia] = useState(null);
  const [draftFeedback, setDraftFeedback] = useState(null);
  
  // Rest Stop and Custom Chance Events
  const [currentChanceEvent, setCurrentChanceEvent] = useState(null);
  const [restActionLogs, setRestActionLogs] = useState("");

  // Themed Card Booster Packs
  const [openedPack, setOpenedPack] = useState(null);

  // New features state
  const [isLightMode, setIsLightMode] = useState(false);
  const [difficulty, setDifficulty] = useState('frontcountry'); // 'frontcountry' = easy, 'backcountry' = medium, 'backpacking' = hard
  const [scoutBookOpen, setScoutBookOpen] = useState(false);
  const [baseChallengeOpen, setBaseChallengeOpen] = useState(false);
  const [isActionMiniGameActive, setIsActionMiniGameActive] = useState(false);
  const [minigameKey, setMinigameKey] = useState(0);
  const activeNode = mapNodes.find(n => n.id === currentFloor);
  
  // Game Mode: Trail to Eagle variables
  const [trailToEagleMode, setTrailToEagleMode] = useState(false);
  const [trailToEagleIndex, setTrailToEagleIndex] = useState(0);

  // Beautiful 5-Second Publishing/Certificate variables
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishProgress, setPublishProgress] = useState(0);
  const [publishStep, setPublishStep] = useState("");
  const [showCertificate, setShowCertificate] = useState(false);
  const [publishSecondsLeft, setPublishSecondsLeft] = useState(5.0);
  const [activeIntervalId, setActiveIntervalId] = useState(null);



  // Reusable Standard App Initializing Loading States
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [initialLoadingProgress, setInitialLoadingProgress] = useState(0);
  const [initialLoadingStep, setInitialLoadingStep] = useState("Initializing woodcraft systems... ⚜️");

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1200; // 1.2s to build extremely fast but look ultra satisfying!
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, (elapsed / duration) * 100);
      setInitialLoadingProgress(progress);
      
      if (progress < 25) {
        setInitialLoadingStep("Mustering patrol gear and axes... 🪓");
      } else if (progress < 50) {
        setInitialLoadingStep("Mapping coordinates of the Tower of Doom... 🗺️");
      } else if (progress < 75) {
        setInitialLoadingStep("Gathering high-adventure trivia sheets... 📝");
      } else if (progress < 95) {
        setInitialLoadingStep("Igniting the camporees virtual campfire... 🔥");
      } else {
        setInitialLoadingStep("Welcome, Scout Leader! Be Prepared! ⚜️");
      }
      
      if (elapsed >= duration) {
        clearInterval(interval);
        setIsInitialLoading(false);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const startPublishingProcess = () => {
    playSound('coin');
    setIsPublishing(true);
    setPublishProgress(0);
    setPublishSecondsLeft(5.0);
    setPublishStep("Mustering patrol for log export... ⚜️");
    
    const startTime = Date.now();
    const realDuration = 5000; // Original 5 seconds standard wait time!
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, (elapsed / realDuration) * 100);
      const simulatedSecondsLeft = Math.max(0, 5.0 - (5.0 * (progress / 100)));
      
      setPublishProgress(progress);
      setPublishSecondsLeft(simulatedSecondsLeft);
      
      if (progress < 20) {
        setPublishStep("Gathering Patrol Merit Badges... 🎖️");
      } else if (progress < 40) {
        setPublishStep("Encoding Wilderness Expedition Data... 🏕️");
      } else if (progress < 60) {
        setPublishStep("Validating Scoutmaster Review Signature... ✍️");
      } else if (progress < 85) {
        setPublishStep("Generating Boy Scouts of America Scroll Document... 📜");
      } else if (progress < 105) {
        setPublishStep("Registering Advancement with National Council... 🦅");
      }
      
      if (elapsed >= realDuration) {
        clearInterval(interval);
        setIsPublishing(false);
        setShowCertificate(true);
        playSound('victory');
      }
    }, 40);
    
    setActiveIntervalId(interval);
  };

  const skipPublishing = () => {
    if (activeIntervalId) {
      clearInterval(activeIntervalId);
    }
    setIsPublishing(false);
    setShowCertificate(true);
    playSound('victory');
  };

  const [scoutBookPage, setScoutBookPage] = useState(0); // 0 = Index, 1 = Camping & LNT, 2= Knots, 3 = First Aid, 4 = High Adventure Bases, 5 = Citizenship in Society, 6 = AI Scoutmaster!
  const [tutorMessages, setTutorMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('scout_tutor_messages_v1');
      return saved ? JSON.parse(saved) : [
        { role: 'assistant', content: "Hello! I am Scoutmaster Sentry, your AI Scoutmaster. ⚜️\n\nAsk me anything about camping, outdoor ethics, first aid, knots, woodcraft, high adventure bases, merit badges, or Citizenship in Society! How can I help you prepare today?" }
      ];
    } catch {
      return [
        { role: 'assistant', content: "Hello! I am Scoutmaster Sentry, your AI Scoutmaster. ⚜️\n\nAsk me anything about camping, outdoor ethics, first aid, knots, woodcraft, high adventure bases, merit badges, or Citizenship in Society! How can I help you prepare today?" }
      ];
    }
  });
  const [tutorInput, setTutorInput] = useState("");
  const [isTutorLoading, setIsTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState("");

  const handleSendTutorMessage = async (e) => {
    if (e) e.preventDefault();
    if (!tutorInput.trim() || isTutorLoading) return;

    const userMessage = { role: 'user', content: tutorInput.trim() };
    const updatedMessages = [...tutorMessages, userMessage];
    
    setTutorMessages(updatedMessages);
    setTutorInput("");
    setIsTutorLoading(true);
    setTutorError("");
    playSound('coin');

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        let errMsg = `Server responded with status code ${response.status}`;
        try {
          const errData = await response.json();
          if (errData && errData.error) errMsg = errData.error;
        } catch {}
        throw new Error(errMsg);
      }

      // Initialize placeholder assistant message that will be populated progressively
      const initialAssistantMessage = { role: 'assistant', content: "" };
      let currentMessagesState = [...updatedMessages, initialAssistantMessage];
      setTutorMessages(currentMessagesState);

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let receivedBuffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        receivedBuffer += decoder.decode(value, { stream: true });
        
        // SSE lines split by double newline or single newline
        const lines = receivedBuffer.split("\n");
        receivedBuffer = lines.pop() || ""; // keep unfinished line for next chunk

        let isUpdated = false;
        let contentPieceAccumulator = "";

        for (const line of lines) {
          const cleaned = line.trim();
          if (!cleaned) continue;

          if (cleaned.startsWith("data: ")) {
            const dataStr = cleaned.slice(6).trim();
            if (dataStr === "[DONE]") {
              continue;
            }
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              if (parsed.text) {
                contentPieceAccumulator += parsed.text;
                isUpdated = true;
              }
            } catch (errParse) {
              // Ignore partial JSON parsing errors during mid-streams
            }
          }
        }

        if (isUpdated) {
          initialAssistantMessage.content += contentPieceAccumulator;
          currentMessagesState = [...currentMessagesState];
          setTutorMessages(currentMessagesState);
        }
      }

      // Process remaining content in buffer if any
      if (receivedBuffer.trim()) {
        const cleaned = receivedBuffer.trim();
        if (cleaned.startsWith("data: ")) {
          const dataStr = cleaned.slice(6).trim();
          if (dataStr !== "[DONE]") {
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.text) {
                initialAssistantMessage.content += parsed.text;
              }
            } catch (e) {}
          }
        }
      }

      // Save complete thread to localStorage
      const finalMsg = [...updatedMessages, { role: 'assistant', content: initialAssistantMessage.content }];
      setTutorMessages(finalMsg);
      localStorage.setItem('scout_tutor_messages_v1', JSON.stringify(finalMsg));
      playSound('heal');
    } catch (err) {
      console.error(err);
      setTutorError(err.message || "Could not connect to Sentry Scoutmaster.");
    } finally {
      setIsTutorLoading(false);
    }
  };

  const handleResetTutorChat = () => {
    const initial = [
      { role: 'assistant', content: "Hello! I am Scoutmaster Sentry, your AI Scoutmaster. ⚜️\n\nAsk me anything about camping, outdoor ethics, first aid, knots, woodcraft, high adventure bases, merit badges, or Citizenship in Society! How can I help you prepare today?" }
    ];
    setTutorMessages(initial);
    localStorage.setItem('scout_tutor_messages_v1', JSON.stringify(initial));
    playSound('coin');
  };

  const [scoutBookSearch, setScoutBookSearch] = useState("");
  const [scoutBookSelectedTag, setScoutBookSelectedTag] = useState("all");
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [seenShopCards, setSeenShopCards] = useState([]);
  const [mapType, setMapType] = useState('classic'); // 'classic' | 'philmont' | 'seabase' | 'northern_tier' | 'bechtel'
  const [totalFloors, setTotalFloors] = useState(100);

  // Music Soundtrack state tracker
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.25);
  const [musicStyle, setMusicStyle] = useState('campfire'); // 'campfire' | 'mountain' | 'night' | 'seabase'

  const toggleSoundtrack = () => {
    if (isMusicPlaying) {
      soundtrackManager.stop();
      setIsMusicPlaying(false);
    } else {
      soundtrackManager.setStyle(musicStyle);
      soundtrackManager.start();
      soundtrackManager.setVolume(musicVolume);
      setIsMusicPlaying(true);
    }
  };

  const changeMusicStyle = (styleId) => {
    setMusicStyle(styleId);
    soundtrackManager.setStyle(styleId);
    if (!isMusicPlaying) {
      soundtrackManager.start();
      soundtrackManager.setVolume(musicVolume);
      setIsMusicPlaying(true);
    }
  };

  useEffect(() => {
    soundtrackManager.setVolume(musicVolume);
  }, [musicVolume]);

  useEffect(() => {
    return () => {
      soundtrackManager.stop();
    };
  }, []);

  // Initialize nodes
  useEffect(() => {
    generateCamporeeTrail();
  }, []);

  const generateCamporeeTrail = (selectedMapType = mapType) => {
    // Emojis mapping
    const getEmojiForType = (type, id) => {
      if (id === 100) return "🦅"; // Ultimate Eagle Trial
      if (id % 10 === 0) return "👑"; // Mini Boss Trial
      switch (type) {
        case 'battle': return "⚔️";
        case 'chance': return "🍀";
        case 'shop': return "🛍️";
        case 'rest': return "🛏️";
        case 'minigame': {
          if (selectedMapType === 'classic') return "🏕️";
          if (selectedMapType === 'philmont') return "🏔️";
          if (selectedMapType === 'seabase') return "🤿";
          if (selectedMapType === 'northern_tier') return "🛶";
          if (selectedMapType === 'bechtel') return "🌊";
          return "⚡";
        }
        default: return "🐾";
      }
    };

    const getLabelForType = (type, id) => {
      if (id === 100) return "Ultimate Eagle Board Review";
      if (id % 10 === 0) return "District Mini-Boss Challenge";
      switch (type) {
        case 'battle': return "Wilderness Skill Challenge";
        case 'chance': return "Forgotten Trail Cache";
        case 'shop': return "Camp Trading Post";
        case 'rest': return "Campfire Story Circle";
        case 'minigame': {
          if (selectedMapType === 'classic') return "Camporee Match-Strike Contest";
          if (selectedMapType === 'philmont') return "Tooth Peak Suspension Crossing";
          if (selectedMapType === 'seabase') return "Keys Reef Scuba Dive";
          if (selectedMapType === 'northern_tier') return "Boundary Waters Portage Rapids";
          if (selectedMapType === 'bechtel') return "New River Whitewater Rafting";
          return "Action Minigame Trial";
        }
        default: return "Trail Segment";
      }
    };

    if (selectedMapType && selectedMapType !== 'classic') {
      const preset = HIGH_ADVENTURE_PRESETS[selectedMapType];
      if (preset) {
        setTotalFloors(preset.totalFloors);
        const nodes = preset.nodes.map(node => {
          let updatedType = node.type;
          let updatedEmoji = node.emoji;
          let updatedLabel = node.label;
          // Make nodes 4 and 14 dedicated minigames!
          if (node.id === 4 || node.id === 14) {
            updatedType = 'minigame';
            updatedEmoji = getEmojiForType('minigame', node.id);
            updatedLabel = `Sport Trial: ${node.label}`;
          }
          return {
            id: node.id,
            type: updatedType,
            label: updatedLabel,
            emoji: updatedEmoji,
            connectedTo: node.id < preset.totalFloors ? [node.id + 1] : [],
            presetEnemy: node.presetEnemy
          };
        });
        setMapNodes(nodes);
        return;
      }
    }

    setTotalFloors(100);
    const nodes = [];

    for (let i = 1; i <= 100; i++) {
      let type = 'battle';
      
      if (i === 100) {
        type = 'boss';
      } else if (i % 10 === 0) {
        type = 'miniboss';
      } else if (i % 10 === 9) {
        type = 'rest'; // rest stop right before boss
      } else if (i % 10 === 8) {
        type = 'shop'; // shop stop
      } else if (i % 10 === 5) {
        type = 'chance'; // chance stop
      } else if (i % 10 === 3 || i % 10 === 7) {
        type = 'minigame'; // dedicated action / sport minigame challenge!
      } else {
        type = 'battle';
      }

      nodes.push({
        id: i,
        type,
        label: getLabelForType(type, i),
        emoji: getEmojiForType(type, i),
        connectedTo: i < 100 ? [i + 1] : []
      });
    }
    setMapNodes(nodes);
  };

  // Filter and choose a question
  const selectRandomQuestion = (customCategoryKey) => {
    if (trailToEagleMode) {
      const sortedQuestions = getTrailToEagleQuestions();
      const picked = sortedQuestions[trailToEagleIndex % sortedQuestions.length];
      
      // Increment the index so the next call picks the next question in sequence
      setTrailToEagleIndex(prev => prev + 1);

      // Register into recent list
      setRecentQuestionIds(prev => {
        const nextHistory = [...prev, picked.id];
        if (nextHistory.length > 5) {
          return nextHistory.slice(nextHistory.length - 5);
        }
        return nextHistory;
      });

      const shuffleArray = (array) => {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      };

      return {
        ...picked,
        opts: shuffleArray(picked.opts)
      };
    }

    const category = customCategoryKey || questionFocus;
    let pool = QUESTIONS_DATABASE;
    
    if (category === 'all') {
      pool = QUESTIONS_DATABASE;
    } else if (category === 'all-ranks') {
      const rankTags = ["scout-rank", "tenderfoot", "second-class", "first-class", "star", "life", "eagle"];
      pool = QUESTIONS_DATABASE.filter(q => q.tags.some(t => rankTags.includes(t)));
    } else if (category === 'all-skills') {
      const skillTags = [
        "oath-law", "outdoor-ethics", "camping", "cooking", "tools", 
        "fire-safety", "knots", "navigation", "nature", "first-aid", 
        "fitness", "swimming", "service-leadership", "personal-safety", "citizenship"
      ];
      pool = QUESTIONS_DATABASE.filter(q => q.tags.some(t => skillTags.includes(t)));
    } else if (category === 'all-merit-badges') {
      const mbTags = [
        "merit-badges", "eagle-required-merit-badges", "citizenship-community", 
        "citizenship-nation", "citizenship-society", "citizenship-world", "communication", 
        "cooking-mb", "personal-fitness", "personal-management", "camping-mb", 
        "family-life", "emergency-preparedness", "lifesaving", "environmental-science", 
        "sustainability", "swimming-mb", "hiking", "cycling"
      ];
      pool = QUESTIONS_DATABASE.filter(q => q.tags.some(t => mbTags.includes(t)));
    } else {
      pool = QUESTIONS_DATABASE.filter(q => q.tags.includes(category));
    }
    
    if (pool.length === 0) pool = QUESTIONS_DATABASE;

    // Filter question by active difficulty
    const isQuestionMatchingDifficulty = (q, diff) => {
      const easyTags = ["scout-rank", "tenderfoot", "second-class", "oath-law", "tools", "fire-safety", "personal-safety"];
      const medTags = ["first-class", "star", "life", "knots", "navigation", "nature", "first-aid", "fitness", "swimming", "service-leadership", "cooking", "cooking-mb", "high-adventure"];
      if (diff === 'frontcountry') {
        return q.tags.some(t => easyTags.includes(t)) || q.id <= 15 || q.tags.includes('florida-sea-base');
      } else if (diff === 'backcountry') {
        return q.tags.some(t => medTags.includes(t)) || (q.id > 15 && q.id <= 45);
      } else {
        // backpacking = hard
        return !q.tags.some(t => easyTags.includes(t)) || q.id > 45;
      }
    };

    const difficultyFilteredPool = pool.filter(q => isQuestionMatchingDifficulty(q, difficulty));
    if (difficultyFilteredPool.length > 0) {
      pool = difficultyFilteredPool;
    }
    
    // Avoid repeating any of the last 5 questions if possible
    let validPool = pool.filter(q => !recentQuestionIds.includes(q.id));
    if (validPool.length === 0) {
      validPool = pool;
    }
    
    const picked = validPool[Math.floor(Math.random() * validPool.length)];
    
    // Enqueue the picked question ID, maintaining a maximum history length of 5
    setRecentQuestionIds(prev => {
      const nextHistory = [...prev, picked.id];
      if (nextHistory.length > 5) {
        return nextHistory.slice(nextHistory.length - 5);
      }
      return nextHistory;
    });

    const shuffleArray = (array) => {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    return {
      ...picked,
      opts: shuffleArray(picked.opts)
    };
  };

  const startNewCamporeeRun = () => {
    const startMorale = difficulty === 'frontcountry' ? 120 : difficulty === 'backcountry' ? 100 : 80;
    setUserMorale(startMorale);
    setMaxMorale(startMorale);
    setMeritBadges(difficulty === 'frontcountry' ? 55 : difficulty === 'backcountry' ? 40 : 25);
    setBackpackCapacity(4);
    setActionGear([
      ACTION_EFFECTS_TEMPLATES.find(f => f.id === 'trail_mix'),
      ACTION_EFFECTS_TEMPLATES.find(f => f.id === 'badge_jamboree')
    ]);
    generateCamporeeTrail(mapType);
    setCurrentFloor(1);
    setStreakOwner(null);
    setStreakCount(1);
    setActiveArmor(0);
    setCamouflageCount(0);
    setScoutedAheadCount(0);
    setRecentQuestionIds([]);
    setDraftFeedback(null);
    if (trailToEagleMode) {
      setTrailToEagleIndex(0);
    }
    setStage('draft');
    setDraftStep(1);
    loadDraftStepQuestions();
    playSound('coin');
  };

  // Draft phase
  const loadDraftStepQuestions = () => {
    setDraftFeedback(null);
    const trivia = selectRandomQuestion();
    setActiveDraftTrivia(trivia);
    
    // Pick 3 random scouts templates
    const shuffledTemplates = [...SCOUT_TEMPLATES].sort(() => 0.5 - Math.random());
    const candidates = shuffledTemplates.slice(0, 3).map((scout, idx) => ({
      ...scout,
      id: `draft-1-${idx}-${Date.now()}`,
      xp: 0
    }));
    setDraftChoices(candidates);
  };

  const handleDraftAnswer = (option) => {
    if (!activeDraftTrivia) return;
    const isCorrect = option === activeDraftTrivia.a;
    if (isCorrect) {
      playSound('correct');
      setMeritBadges(prev => prev + 5); // +5 merit badges for enlisting correctly!
    } else {
      playSound('wrong');
      setUserMorale(prev => Math.max(10, prev - 10)); // lose some Morale for failing the scouting check
    }
    setDraftFeedback({
      selectedAnswer: option,
      correct: isCorrect
    });
  };

  const selectDraftedScout = (chosenScout) => {
    let finalizedScout = { ...chosenScout };
    if (draftFeedback) {
      if (draftFeedback.correct) {
        // Correct answer bonus (+1 all primary stats)
        finalizedScout.str += 1;
        finalizedScout.wis += 1;
        finalizedScout.cha += 1;
      } else {
        // Minor penalty for incorrect answer (-1 to a random stat, min 1)
        const stats = ['str', 'wis', 'cha'];
        const targetStat = stats[Math.floor(Math.random() * stats.length)];
        finalizedScout[targetStat] = Math.max(1, finalizedScout[targetStat] - 1);
      }
    }
    setPlayerPatrol(prev => [...prev, finalizedScout]);
    playSound('coin');
    
    setDraftFeedback(null);
    
    if (draftStep >= 3) {
      setStage('adventure');
      setCurrentNodeState('pending');
      setActiveLeaderIndex(0);
      spawnActiveFloorNode(1);
    } else {
      const nextStep = draftStep + 1;
      setDraftStep(nextStep);
      
      const nextTrivia = selectRandomQuestion();
      setActiveDraftTrivia(nextTrivia);
      
      const shuffledTemplates = [...SCOUT_TEMPLATES].sort(() => 0.5 - Math.random());
      const candidates = shuffledTemplates.slice(0, 3).map((scout, idx) => ({
        ...scout,
        id: `draft-${nextStep}-${idx}-${Date.now()}`,
        xp: 0
      }));
      setDraftChoices(candidates);
    }
  };

  // Build the floor scenario
  const spawnActiveFloorNode = (floorId) => {
    const node = mapNodes.find(n => n.id === floorId);
    if (!node) return;

    setIsActionMiniGameActive(false);
    setIsObstacleRevealed(false);
    setFeedbackAnswerOption(null);
    setStreakOwner(null);
    setStreakCount(1);

    if (node.type === 'minigame') {
      setIsActionMiniGameActive(true);
      setCurrentNodeState('intro');
      setCombatLog("ACTION CHALLENGE AHEAD: Guide your patrol through a physical test of high-adventure athletic skill!");
    } else if (node.type === 'battle') {
      if (node.presetEnemy) {
        let scale = 1.0;
        if (difficulty === 'frontcountry') scale = 0.7;
        if (difficulty === 'backpacking') scale = 1.35;

        const strVal = Math.max(1, Math.round(node.presetEnemy.str * scale));
        const wisVal = Math.max(1, Math.round(node.presetEnemy.wis * scale));
        const chaVal = Math.max(1, Math.round(node.presetEnemy.cha * scale));
        const hpVal = Math.max(10, Math.round(node.presetEnemy.hp * scale));

        setActiveObstacle({
          name: node.presetEnemy.name + (difficulty === 'backpacking' ? " (Apex)" : difficulty === 'frontcountry' ? " (Sentry)" : ""),
          avatar: node.presetEnemy.avatar,
          str: strVal,
          wis: wisVal,
          cha: chaVal,
          hp: hpVal,
          maxHp: hpVal,
          description: node.presetEnemy.description
        });
        setObstacleHp(hpVal);
        setCombatLog(`A ${node.presetEnemy.name} blocks the pathway! Answer a scouting question to devise a strategy.`);
      } else {
        // Choose standard obstacle level based on current trek type
        let pool = STANDARD_OBSTACLES;
        if (mapType === 'philmont') pool = PHILMONT_OBSTACLES;
        else if (mapType === 'seabase') pool = SEABASE_OBSTACLES;
        else if (mapType === 'northern_tier') pool = NORTHERN_TIER_OBSTACLES;
        else if (mapType === 'bechtel') pool = BECHTEL_OBSTACLES;

        const baseObstacle = pool[Math.floor(Math.random() * pool.length)];
        
        let scale = 1.0;
        if (difficulty === 'frontcountry') scale = 0.7;
        if (difficulty === 'backpacking') scale = 1.35;

        const bonus = Math.floor(floorId / 4);
        const strVal = Math.max(1, Math.round((baseObstacle.str + bonus) * scale));
        const wisVal = Math.max(1, Math.round((baseObstacle.wis + bonus) * scale));
        const chaVal = Math.max(1, Math.round((baseObstacle.cha + bonus) * scale));
        const hpVal = Math.max(10, Math.round((baseObstacle.hp + bonus * 4) * scale));

        setActiveObstacle({
          name: baseObstacle.name + (difficulty === 'backpacking' ? " (Apex)" : difficulty === 'frontcountry' ? " (Sentry)" : ""),
          avatar: baseObstacle.avatar,
          str: strVal,
          wis: wisVal,
          cha: chaVal,
          hp: hpVal,
          maxHp: hpVal,
          description: baseObstacle.description
        });
        setObstacleHp(hpVal);
        setCombatLog(`A ${baseObstacle.name} blocks the pathway! Answer a scouting question to devise a strategy.`);
      }
      
      const trivia = selectRandomQuestion();
      setCurrentTrivia(trivia);
      setCurrentNodeState('intro');
    } 
    else if (node.type === 'miniboss' || node.type === 'boss') {
      if (node.presetEnemy) {
        let scale = 1.0;
        if (difficulty === 'frontcountry') scale = 0.8;
        if (difficulty === 'backpacking') scale = 1.3;

        const strVal = Math.max(1, Math.round(node.presetEnemy.str * scale));
        const wisVal = Math.max(1, Math.round(node.presetEnemy.wis * scale));
        const chaVal = Math.max(1, Math.round(node.presetEnemy.cha * scale));
        const hpVal = Math.max(15, Math.round(node.presetEnemy.hp * scale));

        setActiveObstacle({
          name: node.presetEnemy.name + (difficulty === 'backpacking' ? " (Ultimate)" : ""),
          avatar: node.presetEnemy.avatar,
          str: strVal,
          wis: wisVal,
          cha: chaVal,
          hp: hpVal,
          maxHp: hpVal,
          description: node.presetEnemy.description
        });
        setObstacleHp(hpVal);
        setCombatLog(`ALERT: ${node.type === 'boss' ? 'Grand Boss' : 'Mini-Boss'} ${node.presetEnemy.name} challenges our active Patrol leader!`);
      } else {
        const bossData = MINI_BOSSES.find(b => b.floor === floorId) || MINI_BOSSES[0];
        
        let scale = 1.0;
        if (difficulty === 'frontcountry') scale = 0.8;
        if (difficulty === 'backpacking') scale = 1.3;

        const strVal = Math.max(1, Math.round(bossData.str * scale));
        const wisVal = Math.max(1, Math.round(bossData.wis * scale));
        const chaVal = Math.max(1, Math.round(bossData.cha * scale));
        const hpVal = Math.max(15, Math.round(bossData.hp * scale));

        setActiveObstacle({
          name: bossData.name + (difficulty === 'backpacking' ? " (Ultimate)" : ""),
          avatar: bossData.avatar,
          str: strVal,
          wis: wisVal,
          cha: chaVal,
          hp: hpVal,
          maxHp: hpVal,
          description: bossData.description
        });
        setObstacleHp(hpVal);
        setCombatLog(`ALERT: Mini-Boss ${bossData.name} challenges our active Patrol leader!`);
      }
      
      const trivia = selectRandomQuestion();
      setCurrentTrivia(trivia);
      setCurrentNodeState('intro');
    }
    else if (node.type === 'shop') {
      setCombatLog("Welcome to the Camp Trading Post! Stock up on key survival equipment using Merit Badges.");
      
      // Generate seen cards as requested
      const scoutTemplate = SCOUT_TEMPLATES[Math.floor(Math.random() * SCOUT_TEMPLATES.length)];
      const scoutCost = difficulty === 'frontcountry' ? 25 : difficulty === 'backcountry' ? 35 : 45;
      
      const statBonus = difficulty === 'frontcountry' ? 2 : difficulty === 'backpacking' ? -1 : 0;
      const seenScout = {
        type: 'scout',
        cost: scoutCost,
        data: {
          ...scoutTemplate,
          id: `seen-scout-${Date.now()}`,
          name: `${scoutTemplate.name} (Direct Elite Option)`,
          str: Math.max(8, scoutTemplate.str + statBonus),
          wis: Math.max(8, scoutTemplate.wis + statBonus),
          cha: Math.max(8, scoutTemplate.cha + statBonus),
          xp: 0
        }
      };

      const gearTemplate1 = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];
      let gearTemplate2 = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];
      while (gearTemplate2.id === gearTemplate1.id) {
        gearTemplate2 = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];
      }

      const mult = difficulty === 'frontcountry' ? 0.8 : difficulty === 'backpacking' ? 1.3 : 1.0;
      const seenGear1 = {
        type: 'action',
        cost: Math.round(15 * mult),
        data: { ...gearTemplate1, id: `seen-gear-1-${Date.now()}` }
      };
      const seenGear2 = {
        type: 'action',
        cost: Math.round(18 * mult),
        data: { ...gearTemplate2, id: `seen-gear-2-${Date.now()}` }
      };

      setSeenShopCards([seenScout, seenGear1, seenGear2]);
      setCurrentNodeState('shop_interact');
    }
    else if (node.type === 'rest') {
      setCombatLog("The Campfire story circle is open. Gather around the logs to regain morale or status.");
      setRestActionLogs("");
      setCurrentNodeState('rest_interact');
    }
    else if (node.type === 'chance') {
      const luckyEvent = CHANCE_EVENTS[Math.floor(Math.random() * CHANCE_EVENTS.length)];
      setCurrentChanceEvent(luckyEvent);
      setCombatLog(`PARCHMENT SCROLL: Stumbled into a Chance Node - "${luckyEvent.title}"`);
      setCurrentNodeState('chance_interact');
    }
  };

  // Submit Answer
  const handleAnswerSubmit = (optionSelected) => {
    if (!currentTrivia || !activeObstacle) return;
    
    setFeedbackAnswerOption(optionSelected);
    const isCorrect = optionSelected === currentTrivia.a;
    
    if (isCorrect) {
      playSound('correct');
      setSelectedAnswersHistoryLogs(prev => [{ question: currentTrivia.q, correct: true }, ...prev]);
      setCombatLog("EXCELLENT! Answer is correct. Select a tactical stat (FIT, KNOW, or LEAD) to invoke a skill challenge check.");
      setCurrentNodeState('correct_pending_action');
    } else {
      playSound('wrong');
      setSelectedAnswersHistoryLogs(prev => [{ question: currentTrivia.q, correct: false }, ...prev]);
      setCombatLog(`INCORRECT. The obstacle retaliates using its preferred attribute! Prepare your defense.`);
      setCurrentNodeState('wrong_strike_pending');
      
      // Delay automatically to retaliate strike
      setTimeout(() => {
        inflictEnemyRetaliation();
      }, 1500);
    }
  };

  // Resolve player choice combat attack
  const executeCombatStatCheck = (stat) => {
    if (!activeObstacle || !playerPatrol[activeLeaderIndex]) return;

    setIsObstacleRevealed(true);
    const activeScout = playerPatrol[activeLeaderIndex];
    let statLabel = stat === 'str' ? 'FITNESS' : stat === 'wis' ? 'KNOWLEDGE' : 'LEADERSHIP';
    
    // Apply stories buff if active
    const activeValue = activeScout[stat] + (appliedStoriesBuff ? 3 : 0);
    const obstacleValue = activeObstacle[stat];
    
    const difference = activeValue - obstacleValue;

    if (difference > 0) {
      // Deal damages
      const baseDmg = difference;
      const combinedStreak = streakOwner === 'player' ? streakCount + 1 : 1;
      const totalDamage = baseDmg * combinedStreak;
      
      setStreakOwner('player');
      setStreakCount(combinedStreak);
      
      const newHp = Math.max(0, obstacleHp - totalDamage);
      setObstacleHp(newHp);
      playSound('hit');

      setCombatLog(`SUCCESS! Lead Scout's ${statLabel} (${activeValue}) outperformed adversary's ${statLabel} (${obstacleValue}). Adversary lost ${totalDamage} morale! (Streak x${combinedStreak})`);
      
      if (newHp <= 0) {
        resolveVictoryLoot();
      } else {
        // Load next question
        setTimeout(() => {
          const next = selectRandomQuestion();
          setCurrentTrivia(next);
          setFeedbackAnswerOption(null);
          setCurrentNodeState('active_trial');
        }, 2200);
      }
    } 
    else if (difference < 0) {
      // User takes threat drop
      const baseDmg = Math.abs(difference);
      const combinedStreak = streakOwner === 'enemy' ? streakCount + 1 : 1;
      const totalLoss = baseDmg * combinedStreak;
      
      setStreakOwner('enemy');
      setStreakCount(combinedStreak);
      
      applyPatrolMoraleLoss(totalLoss);
      setCombatLog(`OOF! Scout's ${statLabel} (${activeValue}) was overwhelmed by adversary's ${statLabel} (${obstacleValue}). Team morale decreases by ${totalLoss}! (Streak x${combinedStreak})`);
      
      // Load next question
      setTimeout(() => {
        const next = selectRandomQuestion();
        setCurrentTrivia(next);
        setFeedbackAnswerOption(null);
        setCurrentNodeState('active_trial');
      }, 2500);
    } 
    else {
      // Tie
      setStreakOwner(null);
      setStreakCount(1);
      setCombatLog(`MATCHED SPLIT: Both active parties registered exactly ${activeValue} ${statLabel}. Neutral impasse!`);
      
      // Load next question
      setTimeout(() => {
        const next = selectRandomQuestion();
        setCurrentTrivia(next);
        setFeedbackAnswerOption(null);
        setCurrentNodeState('active_trial');
      }, 2000);
    }
  };

  // Obstacle strikes back on failed trivia
  const inflictEnemyRetaliation = () => {
    if (!activeObstacle || !playerPatrol[activeLeaderIndex]) return;
    
    setIsObstacleRevealed(true);
    const baseEnemyDamage = 10 + Math.floor(currentFloor / 3);
    
    // Check defense cards / items
    let finalLoss = baseEnemyDamage;
    if (activeArmor > 0) {
      const absorbed = Math.min(activeArmor, finalLoss);
      setActiveArmor(prev => Math.max(0, prev - absorbed));
      finalLoss -= absorbed;
      setCombatLog(`ARMOR GUARD: Your Waterproof Rain Poncho code-absorbs ${absorbed} points! Patrol loses ${finalLoss} morale.`);
    } else {
      setCombatLog(`RETALIATION: Incorrect solution causes the trial threat to drop active team morale by ${finalLoss}!`);
    }

    applyPatrolMoraleLoss(finalLoss);
    
    // Load next question or check gameover
    setTimeout(() => {
      const next = selectRandomQuestion();
      setCurrentTrivia(next);
      setFeedbackAnswerOption(null);
      setCurrentNodeState('active_trial');
    }, 2500);
  };

  // Morale processing
  const applyPatrolMoraleLoss = (amt) => {
    setUserMorale(prev => {
      const updated = Math.max(0, prev - amt);
      if (updated <= 0) {
        setStage('game_over');
        playSound('wrong');
      }
      return updated;
    });
  };

  // Loot reward choices when enemy defeated
  const resolveVictoryLoot = () => {
    // Award merit badges / XP
    const badgeBonus = 15 + Math.floor(currentFloor * 1.5) + Math.floor(Math.random() * 8);
    setMeritBadges(prev => prev + badgeBonus);
    playSound('victory');
    
    // Active leader XP advance
    setPlayerPatrol(prev => {
      const copy = [...prev];
      if (copy[activeLeaderIndex]) {
        const nextXp = copy[activeLeaderIndex].xp + 4;
        copy[activeLeaderIndex] = {
          ...copy[activeLeaderIndex],
          // stats increase at XP 10
          str: nextXp >= 10 ? copy[activeLeaderIndex].str + 2 : copy[activeLeaderIndex].str,
          wis: nextXp >= 10 ? copy[activeLeaderIndex].wis + 2 : copy[activeLeaderIndex].wis,
          cha: nextXp >= 10 ? copy[activeLeaderIndex].cha + 2 : copy[activeLeaderIndex].cha,
          xp: nextXp >= 10 ? 0 : nextXp
        };
      }
      return copy;
    });

    setAppliedStoriesBuff(false); // consume stories buff

    if (currentFloor >= totalFloors) {
      setStage('victory');
    } else {
      setCombatLog(`VICTORY! The trail obstacle is cleared. We claimed ${badgeBonus} Merit Badges 🎖️. Active Scout earned XP! Ready to march onwards.`);
      setCurrentNodeState('complete_claimed');
    }
  };

  const handleNextFloorTravel = () => {
    if (currentFloor >= totalFloors) {
      setStage('victory');
      return;
    }

    // Check Camouflage skip
    const nextNode = mapNodes.find(n => n.id === currentFloor + 1);
    if (nextNode && nextNode.type === 'battle' && camouflageCount > 0) {
      setCamouflageCount(prev => prev - 1);
      setMeritBadges(prev => prev + 10);
      setCurrentFloor(prev => prev + 1);
      setCombatLog(`CAMOUFLAGE SUCCESS: Automatically slipped behind the trial sentinel! Sentry cleared, gained 10 Merit Badges.`);
      setTimeout(() => {
        spawnActiveFloorNode(currentFloor + 1);
      }, 100);
      return;
    }

    setCurrentFloor(prev => prev + 1);
    setTimeout(() => {
      spawnActiveFloorNode(currentFloor + 1);
    }, 100);
  };

  // Skip options or trailblazer skips
  const applyTrailblazerSkip = () => {
    if (currentFloor + 2 > totalFloors) {
      setStage('victory');
      return;
    }
    setCurrentFloor(prev => prev + 2);
    playSound('heal');
    setTimeout(() => {
      spawnActiveFloorNode(currentFloor + 2);
    }, 100);
  };

  // Buy item action inside Trading Post
  const handlePurchaseTradingStoreItem = (itemType) => {
    if (itemType === 'backpack') {
      if (meritBadges < 25) return;
      setMeritBadges(prev => prev - 25);
      setBackpackCapacity(prev => prev + 2);
      playSound('coin');
      setCombatLog("COMPLETED: Purchased 'Durable Backpack' 🎒! Backpack slots extended by +2.");
    } 
    else if (itemType === 'rations') {
      if (meritBadges < 15) return;
      setMeritBadges(prev => prev - 15);
      setUserMorale(prev => Math.min(maxMorale, prev + 35));
      playSound('heal');
      setCombatLog("COMPLETED: Dispatched Emergency Rations 🍞! Patrol health healed by +35 Morale.");
    } 
    else if (itemType === 'compass') {
      if (meritBadges < 20) return;
      setMeritBadges(prev => prev - 20);
      playSound('coin');
      
      // Reroll Node: Change active tile details
      setMapNodes(prev => {
        return prev.map(n => {
          if (n.id === currentFloor + 1 && n.id < totalFloors) {
            // Reroll next to shop or chance stop!
            const options = ['chance', 'shop', 'rest'];
            const chosen = options[Math.floor(Math.random() * options.length)];
            const labels = { chance: "Refined Lucky Cache", shop: "Whispering Woods Station", rest: "Quiet Pine Hammock" };
            const emojis = { chance: "🍀", shop: "🛍️", rest: "🛏️" };
            return {
              ...n,
              type: chosen,
              label: labels[chosen],
              emoji: emojis[chosen]
            };
          }
          return n;
        });
      });
      setCombatLog("COMPLETED: Navigation Compass used! Re-charted the upcoming trail segment for safer scouting.");
    }
    else if (itemType === 'scout_card') {
      if (meritBadges < 35) return;
      setMeritBadges(prev => prev - 35);
      playSound('coin');
      
      const newScoutTemplate = SCOUT_TEMPLATES[Math.floor(Math.random() * SCOUT_TEMPLATES.length)];
      const instantiated = {
        ...newScoutTemplate,
        id: `purchased-${Date.now()}`,
        xp: 0
      };
      setPlayerPatrol(prev => [...prev, instantiated]);
      setCombatLog(`COMPLETED: Welcomed ${instantiated.name} 🗺️ to our Active Patrol roster!`);
    }
  };

  const handleBuySeenCard = (seenCard, index) => {
    if (meritBadges < seenCard.cost) {
      setCombatLog(`ERROR: Insufficient Merit Badges! You need 🪙${seenCard.cost} to buy this.`);
      return;
    }

    if (seenCard.type === 'scout') {
      const instantiated = {
        ...seenCard.data,
        id: `seen-purchased-${Date.now()}`
      };
      setPlayerPatrol(prev => [...prev, instantiated]);
      setMeritBadges(prev => prev - seenCard.cost);
      playSound('coin');
      setCombatLog(`COMPLETED: Recruited visible card ${instantiated.name} 🗺️ to our Active Patrol roster!`);
    } else {
      // action card
      if (actionGear.length >= backpackCapacity) {
        setCombatLog("ERROR: Backpack at full capacity! Expand capacity or apply an existing item first.");
        return;
      }
      const instantiated = {
        ...seenCard.data,
        id: `seen-purchased-${Date.now()}`
      };
      setActionGear(prev => [...prev, instantiated]);
      setMeritBadges(prev => prev - seenCard.cost);
      playSound('coin');
      setCombatLog(`COMPLETED: Purchased and stowed gear ${instantiated.title} 📦 in your backpack.`);
    }

    // Remove the purchased card from store roster to avoid double purchasing
    setSeenShopCards(prev => {
      const clone = [...prev];
      clone.splice(index, 1);
      return clone;
    });
  };

  // Buy special themed booster pack inside trading post
  const handleBuyThemedPack = (packType) => {
    if (packType === 'wilderness_pack') {
      if (meritBadges < 30) return;
      setMeritBadges(prev => prev - 30);
      playSound('coin');

      const template = SCOUT_TEMPLATES[Math.floor(Math.random() * SCOUT_TEMPLATES.length)];
      // Choose random stat boost representing special forestry/scout survivalist specialty training
      const specialties = ['str', 'wis', 'cha'];
      const specialty = specialties[Math.floor(Math.random() * specialties.length)];
      const specialtyLabels = { str: 'Fitness (+2)', wis: 'Knowledge (+2)', cha: 'Leadership (+2)' };
      
      const instantiated = {
        ...template,
        id: `wilderness-scout-${Date.now()}`,
        name: `🌲 ${template.name}`,
        str: template.str + (specialty === 'str' ? 2 : 0),
        wis: template.wis + (specialty === 'wis' ? 2 : 0),
        cha: template.cha + (specialty === 'cha' ? 2 : 0),
        xp: 0,
        specialty_bonus: `Completed Forestry Specialty: ${specialtyLabels[specialty]}`
      };

      setOpenedPack({
        name: "Wilderness Recruit Booster",
        emoji: "🌲📦",
        cost: 30,
        type: "scout",
        drawnCards: [{ type: 'scout', data: instantiated, isFlipped: false }],
        isOpened: false
      });
    }
    else if (packType === 'gear_pack') {
      if (actionGear.length >= backpackCapacity) {
        alert("⚠️ Backpack Capacity Exceeded: Your action gear backpack has no empty slots! Extend capacity by purchasing a 'Durable Backpack' or use existing gear first.");
        return;
      }
      if (meritBadges < 20) return;
      setMeritBadges(prev => prev - 20);
      playSound('coin');

      // Draw two random action gear items
      const card1 = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];
      const card2 = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];

      setOpenedPack({
        name: "Packmaster Action Gear Bag",
        emoji: "🎒⚙️",
        cost: 20,
        type: "action",
        drawnCards: [
          { type: 'action', data: card1, isFlipped: false },
          { type: 'action', data: card2, isFlipped: false }
        ],
        isOpened: false
      });
    }
    else if (packType === 'jamboree_pack') {
      if (actionGear.length >= backpackCapacity) {
        alert("⚠️ Backpack Capacity Exceeded: Your action gear backpack has no empty slots! Extend capacity by purchasing a 'Durable Backpack' or use existing gear first.");
        return;
      }
      if (meritBadges < 45) return;
      setMeritBadges(prev => prev - 45);
      playSound('coin');

      // Filter high rank/elite scouts
      const elitePool = SCOUT_TEMPLATES.filter(s => (s.str + s.wis + s.cha) >= 28);
      const chosenTemplate = elitePool.length > 0 
        ? elitePool[Math.floor(Math.random() * elitePool.length)] 
        : SCOUT_TEMPLATES[Math.floor(Math.random() * SCOUT_TEMPLATES.length)];

      const scoutInstantiated = {
        ...chosenTemplate,
        id: `jamboree-scout-${Date.now()}`,
        name: `⚜️ Veteran ${chosenTemplate.name}`,
        xp: 3 // Starts with veteran experience points!
      };

      // Draw one random action card
      const card = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];

      setOpenedPack({
        name: "Order of the Arrow Elite Combo",
        emoji: "⚜️🔮",
        cost: 45,
        type: "combo",
        drawnCards: [
          { type: 'scout', data: scoutInstantiated, isFlipped: false },
          { type: 'action', data: card, isFlipped: false }
        ],
        isOpened: false
      });
    }
  };

  const handleClaimOpenedPackCards = () => {
    if (!openedPack) return;

    // Extract scout characters and gear effects
    const scouts = openedPack.drawnCards.filter(c => c.type === 'scout').map(c => c.data);
    const actions = openedPack.drawnCards.filter(c => c.type === 'action').map(c => c.data);

    if (scouts.length > 0) {
      setPlayerPatrol(prev => [...prev, ...scouts]);
    }

    if (actions.length > 0) {
      setActionGear(prev => {
        const copy = [...prev];
        let itemsAdded = 0;
        let badgesRefunded = 0;

        for (const act of actions) {
          if (copy.length < backpackCapacity) {
            copy.push(act);
            itemsAdded++;
          } else {
            badgesRefunded += 10; // 10 badges backup credit for overflowing space!
          }
        }

        if (badgesRefunded > 0) {
          setMeritBadges(prevBadges => prevBadges + badgesRefunded);
          setCombatLog(`BACKPACK OVERFLOW CLAIMED: Backpack was full! Received +${badgesRefunded} Merit Badges key refund.`);
        }

        return copy;
      });
    }

    const titlesList = openedPack.drawnCards.map(c => c.data.name || c.data.title).join(", ");
    setCombatLog(`UNBOXED SUCCESS: Claimed cards from ${openedPack.name}: [ ${titlesList} ]`);
    setOpenedPack(null);
    playSound('heal');
  };

  // Resting action stops
  const handleRestActionChoice = (actionOption) => {
    if (actionOption === 'set_camp') {
      setUserMorale(maxMorale);
      playSound('heal');
      setRestActionLogs("🏕️ Pitched a high-grade Scout Dome Tent! Patrol morale is fully restored to maximum.");
      setCombatLog("CAMP RETREAT: Morale healed and active leader stabilized.");
    } else {
      setAppliedStoriesBuff(true);
      playSound('correct');
      setRestActionLogs("💬 Exchanged fireside campfire records! All members gain +3 attribute check boost for the next combat trial.");
      setCombatLog("MEMORIES BUFF: Temporary tactical stat bonus triggered!");
    }
  };

  // Chance Event Resolution
  const resolveChanceChoiceOption = (choiceIndex) => {
    if (!currentChanceEvent) return;
    const optionSelected = currentChanceEvent.options[choiceIndex];
    playSound('coin');

    if (optionSelected.effect.type === 'coins') {
      setMeritBadges(prev => prev + optionSelected.effect.value);
    } 
    else if (optionSelected.effect.type === 'heal') {
      setUserMorale(prev => Math.min(maxMorale, prev + optionSelected.effect.value));
    } 
    else if (optionSelected.effect.type === 'active_boost') {
      setPlayerPatrol(prev => {
        const copy = [...prev];
        if (copy[activeLeaderIndex]) {
          copy[activeLeaderIndex] = {
            ...copy[activeLeaderIndex],
            str: copy[activeLeaderIndex].str + 2,
            wis: copy[activeLeaderIndex].wis + 2,
            cha: copy[activeLeaderIndex].cha + 2
          };
        }
        return copy;
      });
    }
    else if (optionSelected.effect.type === 'double_boost') {
      setUserMorale(prev => Math.min(maxMorale, prev + 15));
      setMeritBadges(prev => prev + 15);
    }
    else if (optionSelected.effect.type === 'coins_lost') {
      setMeritBadges(prev => Math.max(0, prev - 10));
    }
    else if (optionSelected.effect.type === 'itchy') {
      applyPatrolMoraleLoss(15);
      setPlayerPatrol(prev => {
        const copy = [...prev];
        if (copy[activeLeaderIndex]) {
          copy[activeLeaderIndex] = {
            ...copy[activeLeaderIndex],
            wis: copy[activeLeaderIndex].wis + 3
          };
        }
        return copy;
      });
    }
    else if (optionSelected.effect.type === 'action_card_buy') {
      setMeritBadges(prev => Math.max(0, prev - 15));
      const randomGear = ACTION_EFFECTS_TEMPLATES[Math.floor(Math.random() * ACTION_EFFECTS_TEMPLATES.length)];
      if (actionGear.length < backpackCapacity) {
        setActionGear(prev => [...prev, randomGear]);
      }
    }

    setCombatLog(`CHANCE EVENT RESOLVED: ${optionSelected.effect.text}`);
    setCurrentNodeState('complete_claimed');
  };

  // Play action gear card during battlefield
  const handleApplyBackpackActionGear = (effect, idx) => {
    // Remove from active options
    setActionGear(prev => prev.filter((_, i) => i !== idx));
    playSound('heal');

    if (effect.id === 'trail_mix') {
      setUserMorale(prev => Math.min(maxMorale, prev + effect.value));
      setCombatLog(`Applied ${effect.title}! Healed crew stamina by +${effect.value} points.`);
    } 
    else if (effect.id === 'foil_cooking') {
      setMaxMorale(prev => prev + effect.value);
      setUserMorale(prev => Math.min(maxMorale + effect.value, prev + 25));
      setCombatLog(`Applied ${effect.title}! Morale capacity maximized with custom stove food.`);
    } 
    else if (effect.id === 'badge_jamboree') {
      setMeritBadges(prev => prev + effect.value);
      setCombatLog(`Applied ${effect.title}! Issued +${effect.value} Badges from backup backpack pouches.`);
    }
    else if (effect.id === 'knot_wisdom') {
      setPlayerPatrol(prev => {
        const copy = [...prev];
        if (copy[activeLeaderIndex]) {
          copy[activeLeaderIndex] = {
            ...copy[activeLeaderIndex],
            wis: copy[activeLeaderIndex].wis + effect.value
          };
        }
        return copy;
      });
      setCombatLog(`Applied ${effect.title}! Active scout skills upgraded with double-tight ropes.`);
    }
    else if (effect.id === 'splendid_spl') {
      setPlayerPatrol(prev => {
        const copy = [...prev];
        if (copy[activeLeaderIndex]) {
          copy[activeLeaderIndex] = {
            ...copy[activeLeaderIndex],
            cha: copy[activeLeaderIndex].cha + effect.value
          };
        }
        return copy;
      });
      setCombatLog(`Applied ${effect.title}! Lead scout attributes upgraded via SPL pep drill.`);
    }
    else if (effect.id === 'map_reading') {
      setPlayerPatrol(prev => {
        return prev.map(scout => ({
          ...scout,
          wis: scout.wis + effect.value,
          cha: scout.cha + effect.value
        }));
      });
      setCombatLog(`Applied ${effect.title}! All active patrol scouts gained +${effect.value} KNOWLEDGE & LEADERSHIP.`);
    }
    else if (effect.id === 'pack_run') {
      setPlayerPatrol(prev => {
        const copy = [...prev];
        if (copy[activeLeaderIndex]) {
          copy[activeLeaderIndex] = {
            ...copy[activeLeaderIndex],
            str: copy[activeLeaderIndex].str + effect.value
          };
        }
        return copy;
      });
      setCombatLog(`Applied ${effect.title}! Active Leader gained +4 FITNESS attributes permanently.`);
    }
    else if (effect.id === 'scoutmaster_praise') {
      setPlayerPatrol(prev => {
        const copy = [...prev];
        if (copy[activeLeaderIndex]) {
          copy[activeLeaderIndex] = {
            ...copy[activeLeaderIndex],
            str: copy[activeLeaderIndex].str + 2,
            wis: copy[activeLeaderIndex].wis + 2,
            cha: copy[activeLeaderIndex].cha + 2
          };
        }
        return copy;
      });
      setCombatLog("Applied Scoutmaster's Praise! All attribute classes upgraded by +2 permanently.");
    }
    else if (effect.id === 'rain_coat') {
      setActiveArmor(prev => prev + effect.value);
      setCombatLog(`Applied ${effect.title}! Configured waterproof layers to absorb upcoming damage.`);
    }
    else if (effect.id === 'ghost_scare') {
      if (activeObstacle) {
        setObstacleHp(prev => Math.max(10, prev - effect.value));
        setCombatLog(`Applied ${effect.title}! Spooked woodland sentinel. Obstacle hp depleted by -${effect.value}.`);
      }
    }
    else if (effect.id === 'scout_ahead') {
      setScoutedAheadCount(prev => prev + 3);
      setCombatLog(`Applied ${effect.title}! Sentry previews unlocked on the horizontal scroll overview.`);
    }
    else if (effect.id === 'trailblazer') {
      applyTrailblazerSkip();
    }
    else if (effect.id === 'camouflage') {
      setCamouflageCount(prev => prev + 1);
      setCombatLog(`Applied ${effect.title}! Next Trail Battle segment skipped.`);
    }
  };

  const renderLedgerTab = () => {
    const totalIncome = ledgerTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = ledgerTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    const netBalance = totalIncome - totalExpense;

    const filtered = ledgerTransactions.filter((t) => {
      if (ledgerFilter === "All") return true;
      return t.category === ledgerFilter;
    });

    return (
      <div className="space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#121812] border border-[#2d402d] rounded-xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest font-bold">Patrol Cash Pool</span>
            <span className={`text-2xl font-mono font-extrabold mt-1 ${netBalance >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
              ${netBalance.toFixed(2)}
            </span>
            <p className="text-[9px] text-[#b0beae] font-sans mt-2">
              Persistent scouting balance tracked locally in database.
            </p>
          </div>

          <div className="bg-[#181212] border border-[#402d2d] rounded-xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-mono text-rose-400 uppercase tracking-widest font-bold">Total Expenses</span>
            <span className="text-2xl font-mono font-extrabold mt-1 text-rose-400">
              -${totalExpense.toFixed(2)}
            </span>
            <p className="text-[9px] text-[#b0beae] font-sans mt-2">
              Aggregate gear, trail food, and camping rents.
            </p>
          </div>

          <div className="bg-[#171612] border border-[#403b2d] rounded-xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-bold">Fundraising & Dues</span>
            <span className="text-2xl font-mono font-extrabold mt-1 text-amber-300">
              +${totalIncome.toFixed(2)}
            </span>
            <p className="text-[9px] text-[#b0beae] font-sans mt-2">
              Popcorn sales, community support & dues.
            </p>
          </div>
        </div>

        {/* Form and ledger actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Add Form Card */}
          <div className="bg-stone-950 border border-stone-850 p-4 sm:p-5 rounded-xl">
            <h4 className="text-xs font-mono font-extrabold text-[#ffd984] uppercase tracking-wider mb-4 pb-2 border-b border-stone-850 flex items-center gap-2">
              📝 RECORD TRANSACTION
            </h4>
            
            <form onSubmit={handleAddTransaction} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Description</label>
                <input
                  type="text"
                  required
                  value={ledgerDesc}
                  onChange={(e) => setLedgerDesc(e.target.value)}
                  placeholder="e.g. Dutch Oven Supplies"
                  className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Amount ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    min="0"
                    value={ledgerAmount}
                    onChange={(e) => setLedgerAmount(e.target.value)}
                    placeholder="25.50"
                    className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-1.5 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Type</label>
                  <select
                    value={ledgerType}
                    onChange={(e) => setLedgerType(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded px-2 py-1.5 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-stone-400 uppercase mb-1">Category</label>
                <select
                  value={ledgerCategory}
                  onChange={(e) => setLedgerCategory(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded px-2 py-1.5 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500"
                >
                  {["Fundraising", "Gear", "Camping Fees", "Food", "Badge Fees", "Other"].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-850 hover:bg-emerald-800 border border-emerald-700 text-stone-100 rounded text-xs font-mono font-bold uppercase transition-all tracking-wider select-none cursor-pointer mt-2"
              >
                💾 SAVE ENTRY
              </button>
            </form>
          </div>

          {/* Ledger Table Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-950 p-3 rounded-lg border border-stone-850">
              <span className="text-xs font-mono font-black text-[#ffd984] uppercase">
                📋 EXPEDITION LEDGER HISTORY
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-stone-500 uppercase">Filter:</span>
                <select
                  value={ledgerFilter}
                  onChange={(e) => setLedgerFilter(e.target.value)}
                  className="bg-stone-900 border border-stone-800 rounded px-2.5 py-1 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500"
                >
                  <option value="All">All Categories</option>
                  {["Fundraising", "Gear", "Camping Fees", "Food", "Badge Fees", "Other"].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-stone-950 border border-stone-850 rounded-xl overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-300">
                <thead className="bg-stone-900 text-[10px] font-mono text-stone-500 uppercase tracking-wider border-b border-stone-850">
                  <tr>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Description</th>
                    <th className="py-2.5 px-3 text-right">Amount</th>
                    <th className="py-2.5 px-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-850/60 font-mono">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-stone-400 text-xs italic font-sans">
                        No transactions found. Click "Save Entry" above to populate the ledger.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((tx) => (
                      <tr key={tx.id} className="hover:bg-stone-900/40">
                        <td className="py-2.5 px-3 whitespace-nowrap text-stone-500 text-[11px]">{tx.date}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-sans font-bold uppercase ${
                            tx.category === 'Fundraising' ? 'bg-amber-950 text-amber-300 border border-amber-900/30' :
                            tx.category === 'Gear' ? 'bg-indigo-950 text-indigo-300 border border-indigo-900/30' :
                            tx.category === 'Camping Fees' ? 'bg-emerald-950 text-emerald-300 border border-emerald-900/30' :
                            tx.category === 'Food' ? 'bg-orange-950 text-orange-300 border border-orange-900/30' :
                            tx.category === 'Badge Fees' ? 'bg-blue-950 text-[#93c5fd] border border-blue-900/30' :
                            'bg-stone-800 text-stone-300 border border-stone-700'
                          }`}>
                            {tx.category}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-sans font-medium text-[#e3dec9]">{tx.description}</td>
                        <td className={`py-2.5 px-3 text-right font-extrabold whitespace-nowrap ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleDeleteTransaction(tx.id)}
                            className="text-[#f87171] hover:text-red-300 text-[10px] select-none cursor-pointer hover:underline uppercase bg-transparent border-none font-bold"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPopcornTab = () => {
    const classicRate = 5.25; // Sells $15.00, profit rate 35%
    const premiumRate = 10.00; // Sells $25.00, profit rate 40%
    const calculatedClassicEarning = popcornClassicQty * classicRate;
    const calculatedPremiumEarning = popcornPremiumQty * premiumRate;
    const totalEarnings = calculatedClassicEarning + calculatedPremiumEarning;

    const recordPopcornEarning = () => {
      if (totalEarnings === 0) return;
      
      const newTx = {
        id: "t_popcorn_" + Date.now(),
        description: `🍿 Popcorn Sales Est Profit (Classic Caramel x${popcornClassicQty}, Premium Chocolate x${popcornPremiumQty})`,
        amount: totalEarnings,
        type: 'income',
        category: 'Fundraising',
        date: new Date().toISOString().split('T')[0]
      };

      setLedgerTransactions(prev => [newTx, ...prev]);
      playSound('victory');
      setLedgerTab('ledger');
    };

    return (
      <div className="space-y-6">
        <div className="bg-stone-950 border border-stone-850 p-5 rounded-xl">
          <h4 className="text-xs font-mono font-extrabold text-[#ffd984] uppercase tracking-widest mb-2 flex items-center gap-1.5">
            🍿 ANNUAL POPCORN FUNDRAISER COMMISSION ENGINE
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed font-sans">
            Scouting groups raise patrol funds through the historic BSA Popcorn Sale. Use this calculator to estimate the commission profit that goes directly into your active patrol chest, and instantly record it onto your balance sheet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Inputs Panel */}
          <div className="bg-stone-950 border border-stone-850 p-4 sm:p-5 rounded-xl space-y-4">
            <h5 className="text-xs font-mono font-bold text-stone-400 uppercase tracking-wider pb-1.5 border-b border-stone-850">
              📊 ESTIMATE COOPERATIVE SALES VOLUME
            </h5>

            {/* Item 1 */}
            <div className="space-y-2 bg-stone-900/60 p-3 rounded-lg border border-stone-850">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-extrabold text-amber-200 block">Classic Caramel Sweet Tin</span>
                  <span className="text-[10px] text-stone-400 block font-mono">Retails: $15.00 | Patrol Share: 35% ($5.25 net)</span>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPopcornClassicQty(prev => Math.max(0, prev - 1));
                    playSound('hit');
                  }}
                  className="w-8 h-8 rounded bg-stone-800 hover:bg-stone-750 text-[#ffd984] font-bold border border-stone-700 select-none cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  min="0"
                  value={popcornClassicQty}
                  onChange={(e) => setPopcornClassicQty(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-16 bg-stone-950 border border-stone-800 text-center font-mono text-xs rounded text-[#e3dec9] py-1 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPopcornClassicQty(prev => prev + 1);
                    playSound('coin');
                  }}
                  className="w-8 h-8 rounded bg-stone-800 hover:bg-stone-750 text-[#ffd984] font-bold border border-stone-700 select-none cursor-pointer"
                >
                  +
                </button>
                <div className="ml-auto font-mono text-xs text-stone-400">
                  Subtotal: <span className="text-emerald-400 font-bold">${(popcornClassicQty * 15).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="space-y-2 bg-stone-900/60 p-3 rounded-lg border border-stone-850">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-extrabold text-amber-200 block">Premium Rich Chocolate Bucket</span>
                  <span className="text-[10px] text-stone-400 block font-mono">Retails: $25.00 | Patrol Share: 40% ($10.00 net)</span>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPopcornPremiumQty(prev => Math.max(0, prev - 1));
                    playSound('hit');
                  }}
                  className="w-8 h-8 rounded bg-stone-800 hover:bg-stone-750 text-[#ffd984] font-bold border border-stone-700 select-none cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  min="0"
                  value={popcornPremiumQty}
                  onChange={(e) => setPopcornPremiumQty(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-16 bg-stone-950 border border-stone-800 text-center font-mono text-xs rounded text-[#e3dec9] py-1 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPopcornPremiumQty(prev => prev + 1);
                    playSound('coin');
                  }}
                  className="w-8 h-8 rounded bg-stone-800 hover:bg-stone-750 text-[#ffd984] font-bold border border-stone-700 select-none cursor-pointer"
                >
                  +
                </button>
                <div className="ml-auto font-mono text-xs text-stone-400">
                  Subtotal: <span className="text-emerald-400 font-bold">${(popcornPremiumQty * 25).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results dashboard panel */}
          <div className="bg-[#121812] border border-[#2d402d] p-5 rounded-xl flex flex-col justify-between">
            <div className="space-y-4">
              <h5 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest pb-1 border-b border-[#2d402d]">
                💰 CALCULATED POPCORN NET COMMISSIONS
              </h5>

              <div className="grid grid-cols-2 gap-4 divide-x divide-[#2d402d]/40 pt-2">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase font-mono tracking-wider block">Aggregate Retail Gross</span>
                  <span className="text-xl font-mono text-stone-200 mt-0.5 block">
                    ${((popcornClassicQty * 15) + (popcornPremiumQty * 25)).toFixed(2)}
                  </span>
                </div>
                <div className="pl-4">
                  <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-wider block">Patrol Share Net Earned</span>
                  <span className="text-2xl font-mono text-emerald-400 font-black mt-0.5 block">
                    ${totalEarnings.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="bg-stone-900/80 rounded-lg p-3 border border-stone-850 text-[11px] font-sans text-stone-300">
                ⭐ <strong className="text-amber-100 uppercase">Double-entry verification:</strong> By saving this fundraiser profit, a formal credit ledger transaction will be stamped and your aggregate patrol balance sheet pool will expand by this amount.
              </div>
            </div>

            <button
              type="button"
              disabled={totalEarnings === 0}
              onClick={recordPopcornEarning}
              className={`w-full py-3 rounded-lg text-xs font-mono font-black uppercase transition-all tracking-wider select-none cursor-pointer ${
                totalEarnings > 0 
                  ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white shadow-md border border-emerald-500/20' 
                  : 'bg-stone-800 text-stone-500 border border-stone-850 cursor-not-allowed opacity-50'
              }`}
            >
              🎉 RECORD ESTIMATED PROFIT TO LEDGER LIVE
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderGearTab = () => {
    // Condition rate map (retaining fraction per year of age)
    let retainRate = 0.8;
    let descriptionText = "Good, reliable trail service.";
    
    if (deprCondition === 'excel') {
      retainRate = 0.95;
      descriptionText = "Excellent / Untouched. Pristine status, store cleanly in shelter cabinet.";
    } else if (deprCondition === 'good') {
      retainRate = 0.80;
      descriptionText = "Good / Normal Usage. Seasoned gear, minor scuffs from campsites.";
    } else if (deprCondition === 'worn') {
      retainRate = 0.60;
      descriptionText = "Worn / Heavily Traveled (Fabric fatigue, zipper maintenance required).";
    } else if (deprCondition === 'scrap') {
      retainRate = 0.15; // flat residual value scrap rate
      descriptionText = "Salvaged / Unusable (Missing pole vectors; frame structural compromise).";
    }

    const initialValue = Math.max(0, deprCost);
    let bookValue = 0;
    if (deprCondition === 'scrap') {
      bookValue = initialValue * retainRate; // 15% flat residual scrap
    } else {
      bookValue = initialValue * Math.pow(retainRate, Math.max(0, deprAge));
    }
    
    const writtenOffValue = Math.max(0, initialValue - bookValue);

    const logDepreciationWriteoff = () => {
      if (writtenOffValue === 0) return;

      const newTx = {
        id: "t_depr_" + Date.now(),
        description: `🎒 Gear Wear-and-Tear Write-Off (${deprItemName.trim()} depreciation value adjustment)`,
        amount: writtenOffValue,
        type: 'expense',
        category: 'Gear',
        date: new Date().toISOString().split('T')[0]
      };

      setLedgerTransactions(prev => [newTx, ...prev]);
      playSound('hit');
      setLedgerTab('ledger');
    };

    return (
      <div className="space-y-6">
        <div className="bg-stone-950 border border-stone-850 p-5 rounded-xl">
          <h4 className="text-xs font-mono font-extrabold text-[#ffd984] uppercase tracking-widest mb-2 flex items-center gap-1.5">
            🎒 THE THRIFTY QUARTERMASTER'S DEPRECIATION CALC
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed font-sans">
            A Scout is **Thrifty**. We care for our tents, cooking sets, water pumps, and lanterns. As equipment undergoes rigorous backwoods use, they depreciate in valuation. Use this calculator to track asset values and log depreciation adjustments as standard troop maintenance expenses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Form and configs */}
          <div className="bg-stone-950 border border-stone-850 p-4 sm:p-5 rounded-xl space-y-4">
            <h5 className="text-xs font-mono font-bold text-stone-400 uppercase tracking-wider pb-1 px-1 border-b border-stone-850">
              📐 ASSET METADATA DETAILS
            </h5>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-stone-400 uppercase font-bold">Equipment Name</label>
              <input
                type="text"
                value={deprItemName}
                onChange={(e) => setDeprItemName(e.target.value)}
                placeholder="e.g. Expedition Dame Tent"
                className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-stone-400 uppercase font-bold">Purchase Price ($)</label>
                <input
                  type="number"
                  min="0"
                  value={deprCost}
                  onChange={(e) => setDeprCost(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-stone-400 uppercase font-bold">Age in Service (Yrs)</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={deprAge}
                  onChange={(e) => setDeprAge(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-stone-400 uppercase font-bold text-stone-400">Condition Wear Level</label>
              <select
                value={deprCondition}
                onChange={(e) => setDeprCondition(e.target.value)}
                className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1 text-xs text-[#e3dec9] focus:outline-none focus:border-amber-500"
              >
                <option value="excel">Excellent / Untouched (95% retain rate)</option>
                <option value="good">Good / Normal Camping Wear (80% retain rate)</option>
                <option value="worn">Worn / Heavily Traveled (60% retain rate)</option>
                <option value="scrap">Scrap / Component Salvage (15% flat book value)</option>
              </select>
            </div>
          </div>

          {/* Results Analysis */}
          <div className="bg-[#181212] border border-[#402d2d] p-5 rounded-xl flex flex-col justify-between text-stone-300">
            <div className="space-y-4">
              <h5 className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider pb-1 border-b border-[#402d2d]">
                📊 VALUATION & WRITE-OFF RESULTS
              </h5>

              <div className="grid grid-cols-2 gap-4 divide-x divide-stone-800">
                <div>
                  <span className="text-[10px] text-stone-500 font-mono block uppercase">Original Cost</span>
                  <span className="text-lg font-mono text-stone-200 block font-bold">${initialValue.toFixed(2)}</span>
                </div>
                <div className="pl-4">
                  <span className="text-[10px] text-emerald-400 font-mono block uppercase">Current Book Value</span>
                  <span className="text-2xl font-mono text-emerald-400 block font-extrabold">${bookValue.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-1 bg-stone-950 p-3 rounded-lg border border-stone-850">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400 font-sans">Accumulated Wireoff Loss:</span>
                  <span className="font-mono text-rose-400 font-extrabold">-${writtenOffValue.toFixed(2)}</span>
                </div>
                <div className="text-[10px] text-amber-200/85 font-mono pt-1 italic select-none">
                  Status note: {descriptionText}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={writtenOffValue <= 0}
              onClick={logDepreciationWriteoff}
              className={`w-full py-3 rounded text-xs font-mono font-extrabold uppercase transition-all tracking-wider select-none cursor-pointer ${
                writtenOffValue > 0 
                  ? 'bg-rose-900 hover:bg-rose-800 text-[#e3dec9] border border-rose-500/30 shadow-md' 
                  : 'bg-stone-800 text-stone-500 cursor-not-allowed opacity-50 border border-stone-850'
              }`}
            >
              📝 LOG DEPRECIATION EXPENSE WRITE-OFF
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderScoutBookQuizMaster = (pageIdx) => {
    // Determine the baseline tag list for this page
    let pageTagsMap = [];
    let title = "";
    let icon = "📖";

    if (pageIdx === 1) {
      pageTagsMap = ["scout-rank", "tenderfoot", "second-class", "first-class", "star", "life", "eagle", "oath-law", "outdoor-ethics", "camping", "cooking", "nature", "service-leadership", "citizenship"];
      title = "Scouting Ranks, Camping & LNT Knowledge Base";
      icon = "⛺";
    } else if (pageIdx === 2) {
      pageTagsMap = ["knots", "tools", "fire-safety"];
      title = "Knots, Lashings, Fire Safety & Woodcraft Ref";
      icon = "🪢";
    } else if (pageIdx === 3) {
      pageTagsMap = ["first-aid", "fitness", "swimming", "personal-safety"];
      title = "Emergency First Aid, Health & Fitness Manual";
      icon = "❤️";
    } else if (pageIdx === 4) {
      pageTagsMap = [
        "merit-badges", "eagle-required-merit-badges", "citizenship-community", 
        "citizenship-nation", "citizenship-society", "citizenship-world", "communication", 
        "cooking-mb", "personal-fitness", "personal-management", "camping-mb", 
        "family-life", "emergency-preparedness", "lifesaving", "environmental-science", 
        "sustainability", "swimming-mb", "hiking", "cycling", "high-adventure", 
        "florida-sea-base", "philmont", "northern-tier", "summit-bechtel"
      ];
      title = "High Adventure Bases & Merit Badge Curriculum";
      icon = "🎖️";
    } else if (pageIdx === 5) {
      pageTagsMap = ["citizenship-in-society", "equity", "inclusion", "upstander", "ethical-leadership"];
      title = "Citizenship in Society (Eagle Required) Work Unit";
      icon = "🤝";
    } else {
      return null;
    }

    // Filter questions belonging to this page
    let chapterQuestions = QUESTIONS_DATABASE.filter(q => q.tags.some(t => pageTagsMap.includes(t)));

    // Get unique child tags present in this chapter's questions to build filter pills
    const presentTags = new Set();
    chapterQuestions.forEach(q => {
      q.tags.forEach(t => {
        if (pageTagsMap.includes(t)) {
          presentTags.add(t);
        }
      });
    });
    const uniqueTags = Array.from(presentTags);

    // Apply active tag filter
    if (scoutBookSelectedTag !== "all") {
      chapterQuestions = chapterQuestions.filter(q => q.tags.includes(scoutBookSelectedTag));
    }

    // Apply active search text filter
    if (scoutBookSearch.trim()) {
      const query = scoutBookSearch.toLowerCase();
      chapterQuestions = chapterQuestions.filter(q => 
        q.q.toLowerCase().includes(query) || 
        q.opts.some(o => o.toLowerCase().includes(query)) ||
        q.a.toLowerCase().includes(query) ||
        q.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Human-readable names for the tags to display nicely on pills
    const getTagLabel = (tag) => {
      return tag
        .replace(/-/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
        .replace('Mb', 'Merit Badge');
    };

    return (
      <div className="mt-6 pt-6 border-t border-[#5d4037]/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{icon}</span>
            <h4 className="font-serif font-black text-sm uppercase text-[#5a3a22] tracking-wide">
              {title}
            </h4>
          </div>
          <span className="text-[10px] bg-[#5d4037]/10 text-[#5d4037] px-2.5 py-1 rounded-full font-mono font-bold">
            📋 {chapterQuestions.length} Questions Listed
          </span>
        </div>

        {/* SEARCH AND QUICK FILTERS */}
        <div className="space-y-3 mb-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search guide questions, answers, or categories..."
              value={scoutBookSearch}
              onChange={(e) => setScoutBookSearch(e.target.value)}
              className="w-full text-xs font-mono pl-9 pr-8 py-2 border-2 border-[#5d4037]/25 bg-[#fbfaf5] text-stone-900 rounded-lg outline-none focus:border-[#5d4037] transition-all"
            />
            {scoutBookSearch && (
              <button
                type="button"
                onClick={() => setScoutBookSearch("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-stone-400 hover:text-stone-700 bg-transparent border-none cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* DYNAMIC TOPIC PILLS */}
          <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pb-1">
            <button
              type="button"
              onClick={() => setScoutBookSelectedTag("all")}
              className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all border outline-none ${
                scoutBookSelectedTag === "all"
                  ? "bg-[#5d4037] text-white border-transparent"
                  : "bg-stone-100 hover:bg-stone-200 text-stone-600 border-stone-300/60 cursor-pointer"
              }`}
            >
              All Topics
            </button>
            {uniqueTags.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => setScoutBookSelectedTag(tag === scoutBookSelectedTag ? "all" : tag)}
                className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all border outline-none ${
                  scoutBookSelectedTag === tag
                    ? "bg-amber-800 text-white border-transparent"
                    : "bg-[#f0ebd9]/80 hover:bg-[#e6debf] text-[#5d4037] border-[#5d4037]/25 cursor-pointer"
                }`}
              >
                #{getTagLabel(tag)}
              </button>
            ))}
          </div>

          {/* ACCORDION ACTIONS */}
          <div className="flex items-center justify-between text-[10px]">
            <button
              type="button"
              onClick={() => {
                const updated = {};
                if (Object.keys(expandedQuestions).length < chapterQuestions.length) {
                  chapterQuestions.forEach(q => { updated[q.id] = true; });
                }
                setExpandedQuestions(updated);
              }}
              className="text-[#5d4037] font-bold hover:underline bg-transparent border-none cursor-pointer flex items-center gap-1"
            >
              {Object.keys(expandedQuestions).length >= chapterQuestions.length ? "Collapse All Q&As" : "Expand All Q&As"}
            </button>
            <span className="text-stone-500 italic">
              * Click on any question to view its options & answers
            </span>
          </div>
        </div>

        {/* QUESTIONS ACCORDIONS LIST */}
        <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
          {chapterQuestions.length === 0 ? (
            <div className="text-center py-6 bg-stone-50 border border-stone-200 rounded-lg text-stone-400 font-mono text-xs">
              ⚠️ No matching questions found in this handbook chapter
            </div>
          ) : (
            chapterQuestions.map((q, qidx) => {
              const isExpanded = !!expandedQuestions[q.id];
              return (
                <div 
                  key={q.id}
                  className={`border-2 rounded-xl transition-all duration-200 overflow-hidden ${
                    isExpanded 
                      ? "border-[#5d4037] bg-white shadow-md" 
                      : "border-[#e0d6c1] bg-[#fdfdfb]/80 hover:border-[#5d4037]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedQuestions(prev => ({
                        ...prev,
                        [q.id]: !prev[q.id]
                      }));
                      playSound('click');
                    }}
                    className="w-full text-left p-3 flex justify-between items-start gap-2 bg-transparent border-none cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[8px] font-mono font-extrabold uppercase bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded border border-amber-200">
                          Q #{q.id}
                        </span>
                        {q.tags.map(t => (
                          <span key={t} className="text-[8px] font-mono text-stone-500 font-bold">
                            #{getTagLabel(t)}
                          </span>
                        ))}
                      </div>
                      <h5 className="font-serif font-black text-xs text-[#5d4037] leading-relaxed pr-2 mt-1">
                        {q.q}
                      </h5>
                    </div>
                    <span className="text-stone-400 font-mono text-xs pt-1 select-none">
                      {isExpanded ? "▲" : "▼"}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 bg-[#faf9f5] border-t border-[#e0d6c1]/60">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                        {q.opts.map((opt, optidx) => {
                          const isCorrect = opt === q.a;
                          return (
                            <div 
                              key={optidx}
                              className={`p-2 rounded-lg border-2 text-[11px] leading-snug flex items-center gap-2 font-mono ${
                                isCorrect 
                                  ? "bg-emerald-50 border-emerald-500 text-emerald-950 font-extrabold shadow-sm" 
                                  : "bg-white border-stone-200 text-stone-500"
                              }`}
                            >
                              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] ${
                                isCorrect ? "bg-emerald-500 text-white" : "bg-stone-100 text-stone-400"
                              }`}>
                                {isCorrect ? "⚜️" : String.fromCharCode(65 + optidx)}
                              </span>
                              <span className="flex-grow select-all">{opt}</span>
                              {isCorrect && (
                                <span className="text-[10px] font-sans font-black bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded border border-emerald-300">
                                  CORRECT ANSWER
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  const currentScoutLead = playerPatrol[activeLeaderIndex] || playerPatrol[0];
  const theme = TERRITORY_THEMES[mapType] || TERRITORY_THEMES.classic;

  return (
    <div className={`min-h-screen font-sans flex flex-col p-2 sm:p-4 md:p-6 lg:p-8 xl:p-12 select-none transition-colors duration-300 ${
      isLightMode 
        ? 'text-stone-900 bg-stone-100' 
        : 'text-[#e3dec9] bg-stone-950'
    }`} style={{ backgroundImage: isLightMode ? theme.gradientBg.light : theme.gradientBg.dark }}>
      
      {/* STANDARD APP INITIALIZATION LOADING PAGE */}
      <AnimatePresence>
        {isInitialLoading && (
          <motion.div
            key="initial-app-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="fixed inset-0 bg-stone-950 z-[200] flex flex-col items-center justify-center p-4 overflow-hidden"
          >
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="bg-stone-900 border border-emerald-500/20 p-6 sm:p-10 rounded-2xl shadow-3xl max-w-md w-full text-center relative overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mx-auto text-4xl mb-6 animate-spin">
                ⚜️
              </div>
              
              <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest block mb-1">
                BOY SCOUTS OF AMERICA
              </span>
              
              <h3 className="text-xl font-serif font-black text-stone-100 uppercase tracking-wider">
                Scout Trail Loading
              </h3>
              
              <p className="text-xs text-stone-400 mt-1 mb-6">
                Be Prepared! Constructing the ultimate high-adventure rogue-like trivia camp.
              </p>

              {/* Progress Value indicator */}
              <div className="my-5 bg-stone-950 border border-stone-850 py-3 rounded-xl">
                <span className="text-3xl font-mono font-extrabold text-[#ffd984]">
                  {Math.round(initialLoadingProgress)}%
                </span>
                <p className="text-[9px] font-mono text-stone-500 uppercase tracking-widest mt-0.5">
                  Pre-Loading Assets
                </p>
              </div>

              {/* Progress bar line */}
              <div className="w-full bg-stone-950 rounded-full h-3 border border-emerald-950 p-0.5 overflow-hidden shadow-inner mb-5">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-600 via-yellow-500 to-amber-500 rounded-full transition-all duration-75 animate-pulse"
                  style={{ width: `${initialLoadingProgress}%` }}
                />
              </div>

              {/* Step text */}
              <p className="text-xs font-mono text-[#e3dec9] bg-stone-950/60 border border-emerald-950/40 py-2.5 px-3 rounded-lg min-h-[44px] flex items-center justify-center">
                {initialLoadingStep}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* HEADER BAR */}
      <header className={`flex flex-col md:flex-row justify-between items-center gap-2 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8 ${isLightMode ? `${theme.primaryBgLight} text-stone-900 ${theme.borderColorLight}` : `${theme.primaryBgDark} text-[#e3dec9] ${theme.borderColorDark}`} border-2 p-3 sm:p-4 md:p-6 rounded-xl shadow-2xl relative transition-all duration-300`}>
        <div className={`absolute top-0 left-12 w-8 h-1 ${theme.headerDecoration}`} />
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className={`w-14 h-14 rounded-full border-4 border-[#e3dec9] flex items-center justify-center text-3xl shadow-inner select-none transition-colors duration-300`} style={{ backgroundColor: theme.accentColor }}>
            ⚜️
          </div>
          <div>
            <h1 className={`text-xl md:text-2xl font-bold tracking-tight uppercase flex items-center gap-2 ${isLightMode ? theme.headingTextColorLight : theme.headingTextColorDark}`}>
              Scout Camp Tower of Doom
            </h1>
            <p className={`text-[10px] uppercase tracking-[0.2em] font-mono ${isLightMode ? 'text-stone-500' : 'text-[#8a9a8a]'}`}>
              Thematic Rogue-like Trivia Challenge (Difficulty: <span className="font-extrabold text-[#b8860b]">{difficulty.toUpperCase()}</span>)
            </p>
            {/* Active Trek Base Display Badge */}
            <div className={`mt-1.5 flex items-center gap-2 text-[10px] font-bold font-mono transition-all duration-300 ${isLightMode ? 'text-stone-600' : 'text-stone-300'}`}>
              <span className="opacity-75">🗻 Active Trek Expedition Base:</span>
              <span className={`px-2 py-0.5 rounded uppercase tracking-wider text-[9px] font-sans font-extrabold border ${
                isLightMode ? theme.badgeBgLight : theme.badgeBgDark
              }`}>
                {mapType === 'classic' ? '🏕️ Classic Camporee Trail' :
                 mapType === 'philmont' ? '🏔️ Philmont Scout Ranch Trek' :
                 mapType === 'seabase' ? '⛵ Florida Sea Base Cruise' :
                 mapType === 'northern_tier' ? '🚣 Northern Tier Canoe Portage' :
                 mapType === 'bechtel' ? '⚡ Summit Bechtel Reserve Action' : 'Expedition Trail'}
              </span>
            </div>
          </div>
        </div>

        {/* Global Controls: Light/Dark Theme & Scout Study Handbook */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Loopable Ambient Soundtrack Player */}
          <div className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border text-[10px] font-mono font-bold transition-all relative ${
            isLightMode
              ? 'bg-[#f4efe1]/80 border-stone-300 text-stone-900'
              : 'bg-[#0d140d]/80 border-stone-800 text-[#e3dec9]'
          }`}>
            <button
              type="button"
              onClick={toggleSoundtrack}
              className={`flex items-center gap-1.5 focus:outline-none transition-all uppercase tracking-wider select-none cursor-pointer ${
                isMusicPlaying 
                  ? 'text-orange-500 hover:text-orange-400' 
                  : (isLightMode ? 'text-stone-500 hover:text-stone-800' : 'text-stone-400 hover:text-stone-200')
              }`}
              title={isMusicPlaying ? 'Stop Ambient Music' : 'Start Ambient Music loop'}
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-orange-500 animate-[bounce_1s_infinite]" />
                  <span className="text-orange-500 font-extrabold">📻 {musicStyle.toUpperCase()} ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-stone-500" />
                  <span>📻 MUSIC OFF</span>
                </>
              )}
            </button>

            {/* Soundtrack Style Dropdown Selector */}
            <div className="flex items-center gap-1 border-l pl-2 border-stone-500/20">
              <span className="text-[9px] opacity-70">STYLE:</span>
              <select
                value={musicStyle}
                onChange={(e) => changeMusicStyle(e.target.value)}
                className={`text-[9px] font-bold font-mono outline-none border-none py-0.5 px-1 rounded cursor-pointer ${
                  isLightMode 
                    ? 'bg-[#e7e1cb] text-stone-800 hover:bg-[#dbd4bb]' 
                    : 'bg-[#182318] text-amber-200 hover:bg-[#202f20]'
                }`}
              >
                <option value="campfire">🏕️ Campfire Whispers</option>
                <option value="mountain">🏔️ High Woodsy March</option>
                <option value="night">🌌 Mystic Wilderness</option>
                <option value="seabase">⛵ Calypso Reef</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 border-l pl-2 border-stone-500/20" title="Soundtrack Volume">
              <span className="text-[9px] opacity-70">VOL:</span>
              <input
                type="range"
                min="0"
                max="0.8"
                step="0.05"
                value={musicVolume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setMusicVolume(val);
                }}
                className="w-10 h-1 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsLightMode(!isLightMode);
              playSound('coin');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-mono font-bold transition-all uppercase tracking-wider select-none cursor-pointer ${
              isLightMode 
                ? 'bg-[#e2dfc5] text-stone-900 border-stone-400 hover:bg-[#d6d3b7]' 
                : 'bg-stone-900 text-amber-400 border-stone-800 hover:bg-stone-850'
            }`}
            title="Toggle Light / Dark mode layout style"
          >
            {isLightMode ? '🌙 DARK DESIGN' : '☀️ LIGHT DESIGN'}
          </button>
          
          <button
            type="button"
            onClick={() => {
              setScoutBookOpen(true);
              setScoutBookPage(0);
              playSound('coin');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white border border-[#faf6eb]/20 text-[10px] font-mono font-bold transition-all uppercase tracking-wider select-none cursor-pointer shadow-md"
            title="Open the Scout Handbook Study Guide"
          >
            📖 STUDY HANDBOOK
          </button>

          <button
            type="button"
            onClick={() => {
              setBaseChallengeOpen(true);
              playSound('coin');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-700 hover:bg-orange-600 text-white border border-[#faf6eb]/20 text-[10px] font-mono font-bold transition-all uppercase tracking-wider select-none cursor-pointer shadow-md"
            title="Play interactive outdoor base-specific action mini-games to earn extra scout rank rewards"
          >
            🌊 BASE SPORT MINI-GAMES
          </button>

          <button
            type="button"
            onClick={startPublishingProcess}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-700 hover:bg-red-650 text-white border border-yellow-450 text-[10px] font-sans font-black transition-all uppercase tracking-wider select-none cursor-pointer shadow-lg animate-pulse"
            title="Publish the official BSA Scout Adventure Log or Certificate in exactly 5 seconds"
          >
            📤 PUBLISH EXPEDITION
          </button>
        </div>

        {stage === 'adventure' && (
          <div className="flex flex-wrap items-center gap-6 justify-center md:justify-end">
            {/* Morale Stamina Bar */}
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-[#8a9a8a] mb-1 flex items-center gap-1">
                ❤️ Patrol Morale
              </span>
              <div className="w-36 md:w-44 h-4 bg-[#0a0f0a] border border-[#3d4d3d] rounded-full overflow-hidden p-0.5">
                <div 
                  className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-500 rounded-full transition-all duration-300" 
                  style={{ width: `${(userMorale / maxMorale) * 100}%` }}
                />
              </div>
              <span className="text-[9px] mt-1 font-mono text-right text-stone-300">
                {userMorale} / {maxMorale} Morale
              </span>
            </div>

            {/* Shield Armor Indicator */}
            {activeArmor > 0 && (
              <div className="flex flex-col items-center bg-[#514339]/60 border border-[#b59074] rounded px-2.5 py-1">
                <span className="text-[9px] uppercase font-bold text-stone-300">Poncho Shield</span>
                <span className="font-mono text-xs font-bold text-[#ffd3a8]">🛡️ +{activeArmor}</span>
              </div>
            )}

            {/* Camouflage Status Indicator */}
            {camouflageCount > 0 && (
              <div className="flex flex-col items-center bg-[#243324] border border-green-700 rounded px-2 my-1">
                <span className="text-[9px] uppercase font-bold text-green-400">Camouflage</span>
                <span className="font-mono text-xs text-green-300">Active (Skip {camouflageCount})</span>
              </div>
            )}

            {/* Badges Balance */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-[#8a9a8a] mb-1">Badges Earned</span>
              <div className="text-xl font-bold flex items-center gap-1 text-yellow-400 bg-[#0d140d] px-2.5 py-0.5 rounded border border-[#3d4d3d]">
                {meritBadges} <span className="text-xs">🎖️</span>
              </div>
            </div>

            {/* Backpack Slots capacity */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-[#8a9a8a] mb-1">Backpack Space</span>
              <div className="text-xs font-mono font-bold text-stone-300">
                {actionGear.length} / {backpackCapacity} Slots
              </div>
            </div>
          </div>
        )}
      </header>

      {/* VIEW STAGES */}
      <AnimatePresence mode="wait">
        
        {/* WELCOME / INDEX SCREEN */}
        {stage === 'welcome' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex-grow max-w-4xl mx-auto w-full flex flex-col items-center justify-center p-3 sm:p-6 md:p-10 xl:p-14 text-center"
          >
            {/* Immersive Badge Logo */}
            <div className="w-24 h-24 bg-gradient-to-b from-[#b8860b] to-[#8b6508] rounded-2xl border-4 border-[#e3dec9] flex items-center justify-center text-5xl shadow-2xl mb-6 select-none animate-bounce">
              ⛺
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mb-4 text-[#ffd984] font-serif">
              Whispering Woods Trail
            </h2>
            <p className="text-sm md:text-lg text-[#b0beae] max-w-xl mx-auto mb-8 font-mono leading-relaxed">
              Answer real Scouting & Merit Badge Trivia questions. Assemble a patrol, purchase backpack supplies, rest by campfire circles, and conquer tough challenges like <span className="text-[#f59e0b]">Rowdy Rick's Traps</span> and the ultimate <span className="text-red-400">Eagle Board Review</span>!
            </p>

            {/* Question Categories Focus - Collapsible using JS State */}
            <div className="mb-6 z-10">
              <button
                id="toggle-specialty-btn"
                onClick={() => {
                  setShowSpecialtyConfig(!showSpecialtyConfig);
                  playSound('coin');
                }}
                className="text-xs font-mono font-bold px-4 py-2.5 bg-[#122012]/85 hover:bg-[#1b301b] text-[#ffd984] hover:text-[#fff] rounded-lg border border-[#3d4d3d] flex items-center gap-2 cursor-pointer transition-all uppercase tracking-wider shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_15px_rgba(255,217,132,0.1)] hover:border-amber-600"
              >
                {showSpecialtyConfig ? "⚙️ Hide Specialty Quiz Focus" : "⚙️ Choose Specialty Focus (Optional)"}
              </button>
            </div>

            <AnimatePresence>
              {showSpecialtyConfig && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, scale: 0.95 }}
                  animate={{ opacity: 1, height: 'auto', scale: 1 }}
                  exit={{ opacity: 0, height: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="w-full max-w-lg bg-[#1a2b1a]/95 border-2 border-[#3d4d3d] p-3 sm:p-5 md:p-6 rounded-xl mb-4 sm:mb-6 overflow-hidden shadow-2xl"
                >
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-green-400 mb-3 flex items-center justify-center gap-1.5">
                    📖 Choose Your Patrol Quiz Specialty Focus
                  </h3>
                  <select 
                    value={questionFocus} 
                    onChange={(e) => setQuestionFocus(e.target.value)}
                    className="w-full text-sm font-mono p-2.5 bg-[#0d140d] border-2 border-[#3d4d3d] text-[#e3dec9] rounded-lg text-center outline-none cursor-pointer focus:border-[#b8860b]"
                  >
                    <option value="all">🌐 Universal Camporee (All Categories)</option>
                    <optgroup label="Ranks">
                      <option value="all-ranks">⭐ All Ranks</option>
                      <option value="scout-rank">⛺ Scout Rank</option>
                      <option value="tenderfoot">⛺ Tenderfoot</option>
                      <option value="second-class">⛺ Second Class</option>
                      <option value="first-class">⛺ First Class</option>
                      <option value="star">⛺ Star</option>
                      <option value="life">⛺ Life</option>
                      <option value="eagle">⛺ Eagle</option>
                    </optgroup>
                    <optgroup label="Scout Skills">
                      <option value="all-skills">⭐ All Scout Skills</option>
                      <option value="oath-law">🪢 Oath, Law, Motto</option>
                      <option value="outdoor-ethics">🪢 Outdoor Code / Leave No Trace</option>
                      <option value="camping">🪢 Camping</option>
                      <option value="cooking">🪢 Cooking</option>
                      <option value="tools">🪢 Tools / Totin Chip</option>
                      <option value="fire-safety">🪢 Fire Safety</option>
                      <option value="knots">🪢 Knots / Lashings</option>
                      <option value="navigation">🪢 Navigation</option>
                      <option value="nature">🪢 Nature / Plants</option>
                      <option value="first-aid">🪢 First Aid</option>
                      <option value="fitness">🪢 Fitness</option>
                      <option value="swimming">🪢 Swimming</option>
                      <option value="service-leadership">🪢 Service / Leadership</option>
                      <option value="personal-safety">🪢 Personal Safety</option>
                      <option value="citizenship">🪢 Citizenship</option>
                    </optgroup>
                    <optgroup label="Merit Badges">
                      <option value="all-merit-badges">⭐ All Merit Badges</option>
                      <option value="eagle-required-merit-badges">🎖️ Eagle-Required Merit Badges</option>
                      <option value="citizenship-community">🎖️ Citizenship in the Community</option>
                      <option value="citizenship-nation">🎖️ Citizenship in the Nation</option>
                      <option value="citizenship-society">🎖️ Citizenship in Society</option>
                      <option value="citizenship-world">🎖️ Citizenship in the World</option>
                      <option value="communication">🎖️ Communication</option>
                      <option value="cooking-mb">🎖️ Cooking Merit Badge</option>
                      <option value="personal-fitness">🎖️ Personal Fitness</option>
                      <option value="personal-management">🎖️ Personal Management</option>
                      <option value="camping-mb">🎖️ Camping Merit Badge</option>
                      <option value="family-life">🎖️ Family Life</option>
                      <option value="emergency-preparedness">🎖️ Emergency Preparedness</option>
                      <option value="lifesaving">🎖️ Lifesaving</option>
                      <option value="environmental-science">🎖️ Environmental Science</option>
                      <option value="sustainability">🎖️ Sustainability</option>
                      <option value="swimming-mb">🎖️ Swimming Merit Badge</option>
                      <option value="hiking">🎖️ Hiking</option>
                      <option value="cycling">🎖️ Cycling</option>
                    </optgroup>
                  </select>
                  <p className="text-[10px] text-stone-400 font-mono mt-2 italic">
                    (Your choice configures trivia questions loaded dynamically during draft checks and combat milestones!)
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expedition Route Map Selector */}
            <div className="my-4 sm:my-6 md:my-8 w-full max-w-2xl mx-auto bg-stone-900 border-2 border-[#3d4d3d] p-3 sm:p-5 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0" />
              <span className="text-xs uppercase font-mono font-black tracking-widest text-[#ffd984] block mb-2 sm:mb-4 text-center">
                🗺️ Select Expedition Territory Map
              </span>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-1.5 sm:gap-3">
                {[
                  { key: 'classic', label: "Classic Camporee", tag: "🏕️ Standard", count: "100 Floors", desc: "Procedural 100-segment survival test." },
                  { key: 'philmont', label: "Philmont Trek", tag: "🏔️ Rockies", count: "15 Landmarks", desc: "Rockies mountain hiking and mountain bears." },
                  { key: 'seabase', label: "Sea Base Cruise", tag: "⛵ Key West", count: "15 Landmarks", desc: "Coral reef sailing and aquatic predators." },
                  { key: 'northern_tier', label: "Northern Tier", tag: "🚣 Ely Lakes", count: "15 Landmarks", desc: "Canoe portaging and freshwater monsters." },
                  { key: 'bechtel', label: "Summit Bechtel", tag: "⚡ W. Virginia", count: "15 Landmarks", desc: "White-water sports and high zip lines." }
                ].map((mapItem) => (
                  <button
                    key={mapItem.key}
                    type="button"
                    onClick={() => {
                      setMapType(mapItem.key);
                      playSound('coin');
                    }}
                    style={mapType === mapItem.key ? { borderColor: (TERRITORY_THEMES[mapItem.key] || TERRITORY_THEMES.classic).accentColor, backgroundColor: `${(TERRITORY_THEMES[mapItem.key] || TERRITORY_THEMES.classic).accentColor}25` } : {}}
                    className={`p-3.5 rounded-xl border-2 text-left flex flex-col justify-between transition-all duration-200 h-[145px] cursor-pointer hover:shadow-lg col-span-1 last:col-span-2 md:last:col-span-1 ${
                      mapType === mapItem.key
                        ? 'scale-[1.03]'
                        : 'bg-[#0d140d]/60 border-[#3d4d3d] text-[#8a9a8a] hover:border-emerald-700 hover:text-stone-200 hover:bg-[#1a2b1a]/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5 mb-1.5">
                        <span className="text-xs font-mono font-bold tracking-tight text-stone-300 opacity-90 truncate">{mapItem.tag}</span>
                        <span 
                          style={mapType === mapItem.key ? { backgroundColor: (TERRITORY_THEMES[mapItem.key] || TERRITORY_THEMES.classic).accentColor } : {}}
                          className={`w-2 h-2 rounded-full ${mapType === mapItem.key ? 'animate-pulse' : 'bg-stone-600'}`} 
                        />
                      </div>
                      <h4 
                        style={mapType === mapItem.key ? { color: (TERRITORY_THEMES[mapItem.key] || TERRITORY_THEMES.classic).accentColor } : {}}
                        className="font-serif font-extrabold text-[12px] leading-tight transition-colors text-stone-300"
                      >
                        {mapItem.label}
                      </h4>
                      <p className="text-[9px] text-stone-400 font-mono mt-1.5 leading-tight line-clamp-3">
                        {mapItem.desc}
                      </p>
                    </div>
                    <div className="text-[9px] font-mono font-bold text-amber-500/90 tracking-tight mt-1.5 self-end">
                      {mapItem.count}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Level Selector */}
            <div className="my-4 sm:my-8 w-full max-w-lg mx-auto bg-stone-900 border border-[#3d4d3d] p-3 sm:p-5 md:p-6 rounded-2xl shadow-xl">
              <span className="text-xs uppercase font-black tracking-wider text-[#ffd984] block mb-2 sm:mb-3 text-center">
                🥾 Choose Expedition Difficulty Tier
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDifficulty('frontcountry');
                    playSound('coin');
                  }}
                  className={`py-3 px-3 rounded-xl text-xs font-bold leading-tight border-2 transition-all ${
                    difficulty === 'frontcountry'
                      ? 'bg-emerald-800 text-white border-emerald-400 font-extrabold shadow-md scale-102'
                      : 'bg-[#122012]/40 hover:bg-[#122012]/80 text-[#8a9a8a] border-[#3d4d3d] hover:text-stone-300'
                  }`}
                >
                  🟢 FRONTCOUNTRY
                  <span className="block text-[8.5px] opacity-90 font-normal mt-1.5 uppercase tracking-tight text-stone-350">
                    Easy • Starts w/ 120 HP, 55 Badges • Simpler Questions
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDifficulty('backcountry');
                    playSound('coin');
                  }}
                  className={`py-3 px-3 rounded-xl text-xs font-bold leading-tight border-2 transition-all ${
                    difficulty === 'backcountry'
                      ? 'bg-amber-600 text-stone-950 border-amber-300 font-extrabold shadow-md scale-102'
                      : 'bg-[#122012]/40 hover:bg-[#122012]/80 text-[#8a9a8a] border-[#3d4d3d] hover:text-stone-300'
                  }`}
                >
                  🟡 BACKCOUNTRY
                  <span className="block text-[8.5px] opacity-90 font-normal mt-1.5 uppercase tracking-tight text-stone-350">
                    Medium • Starts w/ 100 HP, 40 Badges • Standard Test
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDifficulty('backpacking');
                    playSound('coin');
                  }}
                  className={`py-3 px-3 rounded-xl text-xs font-bold leading-tight border-2 transition-all ${
                    difficulty === 'backpacking'
                      ? 'bg-rose-900 text-white border-rose-400 font-extrabold shadow-md scale-102'
                      : 'bg-[#122012]/40 hover:bg-[#122012]/80 text-[#8a9a8a] border-[#3d4d3d] hover:text-stone-300'
                  }`}
                >
                  🔴 BACKPACKING
                  <span className="block text-[8.5px] opacity-90 font-normal mt-1.5 uppercase tracking-tight text-stone-350">
                    Hard • Starts w/ 80 HP, 25 Badges • Expert Obstacles
                  </span>
                </button>
              </div>
            </div>

            {/* Trail to Eagle Mode Component */}
            <div className="my-4 sm:my-6 w-full max-w-lg mx-auto bg-stone-900 border-2 border-amber-900/40 p-4 rounded-xl shadow-xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between gap-4">
                <div className="text-left w-full">
                  <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest block mb-0.5 animate-pulse">
                    🏆 Trail to Eagle Mode Enabled
                  </span>
                  <h4 className="text-xs font-serif font-extrabold text-[#e3dec9] uppercase tracking-wide">
                    Rank-by-Rank Sequential Trivia
                  </h4>
                  <p className="text-[9.5px] text-stone-450 font-mono mt-1.5 leading-normal">
                    When active, questions progress in precise BSA order: Scout ➔ Tenderfoot ➔ Second Class ➔ First Class ➔ Star ➔ Life ➔ Eagle & required Merit Badges.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTrailToEagleMode(!trailToEagleMode);
                    setTrailToEagleIndex(0);
                    playSound('coin');
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    trailToEagleMode ? 'bg-[#b8860b]' : 'bg-stone-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      trailToEagleMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startNewCamporeeRun}
              className="px-8 py-4 rounded-xl font-mono text-base font-bold bg-[#b8860b] hover:bg-[#a07409] text-slate-950 flex items-center gap-3 border-4 border-[#e3dec9] shadow-[0_10px_20px_rgba(0,0,0,0.5)] uppercase tracking-wider cursor-pointer"
            >
              ▶️ Start Draft & Venture Forward
            </motion.button>
          </motion.div>
        )}

        {/* DRAFTING PHASE */}
        {stage === 'draft' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-grow max-w-5xl mx-auto w-full flex flex-col items-center"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black uppercase text-[#ffd984] tracking-wider mb-1">
                Patrol Selection Drafting (Muster {draftStep} / 3)
              </h2>
              <p className="text-[#8a9a8a] text-xs font-mono">
                Correctly solve a scouting check to enlist one of three specialized scouts into your troop!
              </p>
            </div>

            {/* Check quiz block */}
            {activeDraftTrivia && (
              <div className="w-full max-w-2xl bg-[#132013] border-4 border-[#3d4d3d] rounded-2xl p-3 sm:p-5 md:p-8 shadow-2xl mb-4 sm:mb-8 relative">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4 pb-2 border-b border-[#3d4d3d]/50">
                  <div className="text-xs font-mono text-[#b8860b] font-bold">
                    SKILL CHECK 🌲
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[#8a9a8a]">Category Focus:</span>
                    <select 
                      value={questionFocus} 
                      onChange={(e) => {
                        setQuestionFocus(e.target.value);
                        const nextTrivia = selectRandomQuestion(e.target.value);
                        setActiveDraftTrivia(nextTrivia);
                      }}
                      className="text-[10px] sm:text-xs font-mono bg-[#0d140d] border border-[#3d4d3d] text-[#e3dec9] rounded px-2 py-1 outline-none font-bold cursor-pointer hover:border-amber-500 max-w-[180px] sm:max-w-none"
                    >
                      <option value="all">🌐 Universal Camporee</option>
                      <optgroup label="Ranks">
                        <option value="all-ranks">⭐ All Ranks</option>
                        <option value="scout-rank">⛺ Scout Rank</option>
                        <option value="tenderfoot">⛺ Tenderfoot</option>
                        <option value="second-class">⛺ Second Class</option>
                        <option value="first-class">⛺ First Class</option>
                        <option value="star">⛺ Star</option>
                        <option value="life">⛺ Life</option>
                        <option value="eagle">⛺ Eagle</option>
                      </optgroup>
                      <optgroup label="Scout Skills">
                        <option value="all-skills">⭐ All Scout Skills</option>
                        <option value="oath-law">🪢 Oath, Law, Motto</option>
                        <option value="outdoor-ethics">🪢 Outdoor Code / Leave No Trace</option>
                        <option value="camping">🪢 Camping</option>
                        <option value="cooking">🪢 Cooking</option>
                        <option value="tools">🪢 Tools / Totin Chip</option>
                        <option value="fire-safety">🪢 Fire Safety</option>
                        <option value="knots">🪢 Knots / Lashings</option>
                        <option value="navigation">🪢 Navigation</option>
                        <option value="nature">🪢 Nature / Plants</option>
                        <option value="first-aid">🪢 First Aid</option>
                        <option value="fitness">🪢 Fitness</option>
                        <option value="swimming">🪢 Swimming</option>
                        <option value="service-leadership">🪢 Service / Leadership</option>
                        <option value="personal-safety">🪢 Personal Safety</option>
                        <option value="citizenship">🪢 Citizenship</option>
                      </optgroup>
                      <optgroup label="Merit Badges">
                        <option value="all-merit-badges">⭐ All Merit Badges</option>
                        <option value="eagle-required-merit-badges">🎖️ Eagle-Required Merit Badges</option>
                        <option value="citizenship-community">🎖️ Citizenship in the Community</option>
                        <option value="citizenship-nation">🎖️ Citizenship in the Nation</option>
                        <option value="citizenship-society">🎖️ Citizenship in Society</option>
                        <option value="citizenship-world">🎖️ Citizenship in the World</option>
                        <option value="communication">🎖️ Communication</option>
                        <option value="cooking-mb">🎖️ Cooking Merit Badge</option>
                        <option value="personal-fitness">🎖️ Personal Fitness</option>
                        <option value="personal-management">🎖️ Personal Management</option>
                        <option value="camping-mb">🎖️ Camping Merit Badge</option>
                        <option value="family-life">🎖️ Family Life</option>
                        <option value="emergency-preparedness">🎖️ Emergency Preparedness</option>
                        <option value="lifesaving">🎖️ Lifesaving</option>
                        <option value="environmental-science">🎖️ Environmental Science</option>
                        <option value="sustainability">🎖️ Sustainability</option>
                        <option value="swimming-mb">🎖️ Swimming Merit Badge</option>
                        <option value="hiking">🎖️ Hiking</option>
                        <option value="cycling">🎖️ Cycling</option>
                      </optgroup>
                    </select>
                  </div>
                </div>
                
                <h3 className="font-mono text-base text-stone-200 mb-6 font-bold leading-relaxed">
                  ❓ {activeDraftTrivia.q}
                </h3>

                {!draftFeedback ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3.5">
                    {activeDraftTrivia.opts.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleDraftAnswer(option)}
                        className="text-left font-mono font-medium text-xs md:text-sm p-2.5 sm:p-4 rounded-lg bg-[#1a2b1a] hover:bg-[#253f25] border border-[#3d4d3d] text-stone-200 hover:border-[#b8860b] transition-all duration-200 cursor-pointer hover:shadow-[0_0_10px_rgba(255,217,132,0.15)]"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#0b120b] border border-[#3d4d3d] rounded-xl p-5 text-center shadow-inner">
                    {draftFeedback.correct ? (
                      <div className="mb-4">
                        <span className="text-xl">☀️</span>
                        <h4 className="text-lg font-bold text-green-400 font-mono mt-1">SKILL CHECK PASSED!</h4>
                        <p className="text-xs font-mono text-stone-300 mt-2 max-w-md mx-auto">
                          Excellent job! You answered: <span className="text-green-300">"{draftFeedback.selectedAnswer}"</span>.
                        </p>
                        <p className="text-[11px] font-mono text-yellow-500 mt-2 italic font-bold">
                          🎖️ Reward Granted: +5 Merit Badges and your chosen recruit will receive a path bonus (+1 to all primary stats)!
                        </p>
                      </div>
                    ) : (
                      <div className="mb-4">
                        <span className="text-xl">🌧️</span>
                        <h4 className="text-lg font-bold text-red-400 font-mono mt-1">CHECK FAILED</h4>
                        <p className="text-xs font-mono text-stone-300 mt-2 max-w-lg mx-auto">
                          Incorrect. You chose: <span className="text-red-300">"{draftFeedback.selectedAnswer}"</span>.<br/>
                          The correct scouting answer was: <span className="text-green-400 font-semibold">"{activeDraftTrivia.a}"</span>.
                        </p>
                        <p className="text-[11px] font-mono text-red-500 mt-2 italic font-bold">
                          ⚠️ Penalty: Patrol lost 10 Morale (HP). Your chosen candidate will start with a random -1 stat attribute.
                        </p>
                      </div>
                    )}
                    <div className="text-xs text-amber-400 font-bold uppercase tracking-widest font-mono animate-pulse mt-4 border-t border-[#3d4d3d]/40 pt-4">
                      👇 Now, choose your Scout Card from the candidate pool below to draft them!
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Preview of drafted candidates */}
            <div className="w-full max-w-4xl bg-black/40 border border-[#3d4d3d]/50 rounded-xl p-3 sm:p-5 md:p-8 shadow-2xl">
              <h4 className="text-center font-bold text-xs font-mono text-green-400 uppercase tracking-widest mb-3 sm:mb-6">
                Available Candidate Pools
              </h4>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
                {draftChoices.map((choice, i) => {
                  const isLocked = !draftFeedback;
                  return (
                    <motion.div 
                      key={i} 
                      whileHover={isLocked ? {} : { scale: 1.05 }}
                      className={`relative flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-300 ${
                        isLocked 
                          ? 'border-dashed border-stone-800 opacity-60' 
                          : 'border-amber-700/60 bg-yellow-950/10 hover:border-amber-500 hover:shadow-[0_0_15px_rgba(217,160,32,0.25)] cursor-pointer'
                      }`}
                      onClick={() => {
                        if (!isLocked) {
                          selectDraftedScout(choice);
                        }
                      }}
                    >
                      <span className="text-[10px] uppercase font-bold text-[#b8860b] tracking-wider">
                        Scout Option {i+1}
                      </span>
                      
                      <ScoutCardView card={choice} showXp={false} isLightMode={isLightMode} />
                      
                      {isLocked ? (
                        <div className="mt-2 text-[9px] font-mono text-stone-500 bg-stone-900 border border-stone-800 px-2 py-1 rounded select-none">
                          🔒 Answer check to enlist
                        </div>
                      ) : (
                        <button className="mt-2 text-xs font-mono text-slate-950 bg-amber-500 hover:bg-amber-400 font-bold px-3 py-1 rounded shadow cursor-pointer transition-colors">
                          Enlist Scout
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* MAIN ADVENTURE / MAP & COMBAT ENGINE */}
        {stage === 'adventure' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-grow grid grid-cols-12 gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-10 min-h-0"
          >
            
            {/* LEFT 8 COLUMNS: Map scroll track, Active scenario (Trivia, Rest option, Shop post) */}
            <main className="col-span-12 lg:col-span-8 flex flex-col gap-3 sm:gap-4 md:gap-6 min-h-0">
              
              {/* Horizontal Map route segment */}
              <MapDisplay 
                currentFloor={currentFloor} 
                totalFloors={totalFloors} 
                mapNodes={mapNodes} 
                scoutedAheadCount={scoutedAheadCount}
                isLightMode={isLightMode}
              />

              {/* ACTIVE EVENT CONTAINER */}
              <div 
                className={`flex-grow border-4 rounded-2xl shadow-2xl p-3 sm:p-5 md:p-6 lg:p-8 relative flex flex-col justify-between overflow-y-auto transition-all duration-300 ${
                  isLightMode 
                    ? `${theme.primaryBgLight} ${theme.borderColorLight} text-stone-900 shadow-md` 
                    : `${theme.primaryBgDark} ${theme.borderColorDark} text-stone-200`
                }`}
                style={{
                  backgroundImage: isLightMode
                    ? `linear-gradient(to bottom, #ffffff, #fafafa)`
                    : `linear-gradient(to bottom, ${theme.accentColor}10, #0c140c)`
                }}
              >
                <div className={`absolute top-2 right-4 font-mono text-[9px] uppercase font-semibold tracking-widest ${isLightMode ? 'text-stone-500' : 'text-stone-300'}`}>
                  Stop Node Activity Tracker
                </div>

                {/* COMBAT BATTLE OR BOSS NODE VIEW */}
                {(currentNodeState === 'intro' || 
                  currentNodeState === 'active_trial' || 
                  currentNodeState === 'correct_pending_action' || 
                  currentNodeState === 'wrong_strike_pending') && (
                  <div className="flex-1 flex flex-col justify-between gap-6">
                    
                    {/* Versus Visual Arena */}
                    {activeNode?.type === 'minigame' ? (
                      <div className={`flex flex-col items-center justify-center border-b pb-4 gap-2 text-center ${
                        isLightMode ? 'border-stone-300/40' : 'border-[#3d4d3d]/40'
                      }`}>
                        <div className="flex items-center gap-3">
                          <span className="text-4xl animate-bounce">
                            {activeNode.emoji}
                          </span>
                        </div>
                        <div>
                          <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                            isLightMode ? 'text-orange-900 bg-orange-100 border-orange-200' : 'text-orange-400 bg-orange-950/30 border-orange-850/30'
                          }`}>
                            ⚡ ACTION TRIAL NODE ⚡
                          </span>
                          <h3 className="font-serif font-black text-sm sm:text-base uppercase tracking-wider text-amber-800 mt-1.5">
                            {activeNode.label}
                          </h3>
                        </div>
                        <p className={`max-w-md text-[10px] sm:text-xs font-mono ${isLightMode ? 'text-stone-600' : 'text-stone-400'} px-2 leading-relaxed`}>
                          Clear this high-adventure skill milestone! Achieve the target score to earn badges, expand morale, and proceed safely down the camporee trail.
                        </p>
                      </div>
                    ) : (
                      <div className={`flex justify-around items-center border-b pb-4 ${isLightMode ? 'border-stone-300/40' : 'border-[#3d4d3d]/40'}`}>
                        {/* Left: Active Scout Guard */}
                        <div className="flex flex-col items-center text-center">
                          <span className={`text-[9px] uppercase font-bold mb-1.5 tracking-wider ${isLightMode ? 'text-emerald-800' : 'text-green-400'}`}>
                            Patrol Combat Lead
                          </span>
                          {currentScoutLead ? (
                            <ScoutCardView card={currentScoutLead} isActive={true} isLightMode={isLightMode} />
                          ) : (
                            <div className={`w-24 h-24 border ${isLightMode ? 'bg-[#efe6d5]/45 border-stone-300' : 'bg-stone-900 border-stone-800'}`} />
                          )}
                          {appliedStoriesBuff && (
                            <span className={`text-[10px] font-bold mt-1.5 px-2 py-0.5 rounded-full ${isLightMode ? 'text-amber-900 bg-amber-100' : 'text-yellow-400 bg-yellow-950/60'}`}>
                              🔥 Campfire Buff +3 All Stats
                            </span>
                          )}
                        </div>

                        <div className={`text-center font-bold font-serif italic select-none ${isLightMode ? 'text-stone-500' : 'text-stone-400'}`}>
                          <span className={`block text-2xl uppercase font-black not-italic ${isLightMode ? 'text-[#8c6508]' : 'text-[#ffd984]'}`}>VS</span>
                          <span className={`text-[10px] uppercase font-serif tracking-widest ${isLightMode ? 'text-stone-600' : 'text-stone-300'}`}>Level {currentFloor} Duel</span>
                        </div>

                        {/* Right: Active Obstacle */}
                        <div className="flex flex-col items-center text-center">
                          <span className={`text-[9px] uppercase font-bold mb-1.5 tracking-wider ${isLightMode ? 'text-red-700' : 'text-red-400'}`}>
                            Whispering Woods Hazard
                          </span>
                          {activeObstacle && (
                            <EnemyCardView 
                              card={activeObstacle} 
                              isRevealed={isObstacleRevealed} 
                              hp={obstacleHp} 
                              isLightMode={isLightMode}
                            />
                          )}
                        </div>
                      </div>
                    )}

                    {/* Question Box & Submission Arena */}
                    <div className="flex-1 my-2 flex flex-col justify-center">
                      {(isActionMiniGameActive || activeNode?.type === 'minigame') ? (
                        <div className="w-full flex flex-col" id="active-action-minigame-container">
                          <div className="flex justify-between items-center mb-2 px-1 border-b border-stone-500/10 pb-2">
                            <span className="text-[10px] sm:text-xs font-mono text-orange-400 uppercase tracking-widest font-extrabold flex items-center gap-1">
                              ⚡ Active Game Challenge: {mapType === 'classic' ? 'Camporee Match-Strike' : mapType === 'philmont' ? 'Tooth Peak Balance' : mapType === 'seabase' ? 'Keys Scuba Grab' : mapType === 'bechtel' ? 'Whitewater Current' : 'Boundary Portage'}
                            </span>
                            {activeNode?.type === 'minigame' ? (
                              <span className="text-[9px] font-mono font-bold text-amber-500 bg-amber-950/40 border border-amber-800/40 px-2.5 py-0.5 rounded uppercase tracking-wider">
                                🔒 Dedicated Field Trial
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setIsActionMiniGameActive(false);
                                  playSound('coin');
                                }}
                                className="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 font-mono text-[9px] text-stone-300 uppercase font-black cursor-pointer transition-all border border-stone-700"
                              >
                                ⬅ STUDY TRIVIA INSTEAD
                              </button>
                            )}
                          </div>
                          
                          <ActionMinigames
                            key={minigameKey}
                            mapType={mapType}
                            userMorale={userMorale}
                            setUserMorale={setUserMorale}
                            meritBadges={meritBadges}
                            setMeritBadges={setMeritBadges}
                            playerPatrol={playerPatrol}
                            setPlayerPatrol={setPlayerPatrol}
                            isLightMode={isLightMode}
                            isEmbedded={true}
                            onClose={() => setIsActionMiniGameActive(false)}
                            onComplete={(didWin) => {
                              if (didWin) {
                                setIsActionMiniGameActive(false);
                                resolveVictoryLoot();
                              } else {
                                const lossAmt = difficulty === 'frontcountry' ? 10 : difficulty === 'backcountry' ? 15 : 20;
                                applyPatrolMoraleLoss(lossAmt);
                                if (activeNode?.type === 'minigame') {
                                  setMinigameKey(prev => prev + 1);
                                  setCombatLog(`⚠️ ACTION PERFORMANCE OVER: Your patrol took -${lossAmt} Morale damage from physical strain. Cleanse and try again!`);
                                } else {
                                  setIsActionMiniGameActive(false);
                                  setCombatLog(`⚠️ ACTION PERFORMANCE OVER: Your patrol took -${lossAmt} Morale damage from physical strain. You might want to study trivia or try again!`);
                                }
                              }
                            }}
                          />
                        </div>
                      ) : (
                        currentTrivia && (
                          <div>
                            <div className={`flex flex-wrap items-center justify-between gap-2 mb-3 p-2 rounded-lg border ${
                              isLightMode 
                                ? 'bg-[#f4efe1]/80 border-[#c0b393]/40 text-stone-950' 
                                : 'bg-[#0d140d]/60 border-[#3d4d3d]/50 text-[#e3dec9]'
                            }`}>
                            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider border px-2 rounded ${
                              isLightMode 
                                ? 'text-amber-900 bg-amber-100 border-amber-300' 
                                : 'text-amber-500 bg-orange-950/80 border-orange-900'
                            }`}>
                              TRIVIA QUESTION
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[10px] font-mono ${isLightMode ? 'text-stone-600' : 'text-stone-400'}`}>Focus:</span>
                              <select 
                                value={questionFocus} 
                                onChange={(e) => {
                                  setQuestionFocus(e.target.value);
                                  const nextTrivia = selectRandomQuestion(e.target.value);
                                  setCurrentTrivia(nextTrivia);
                                }}
                                className={`text-[10px] sm:text-xs font-mono rounded px-2 py-1 outline-none font-bold cursor-pointer max-w-[180px] sm:max-w-none border transition-all duration-200 ${
                                  isLightMode 
                                    ? 'bg-[#faf6eb] border-[#c0b393] text-emerald-950 hover:border-amber-600' 
                                    : 'bg-[#0d140d] border-[#3d4d3d] text-[#e3dec9] hover:border-amber-500'
                                }`}
                              >
                                <option value="all">🌐 Universal Camporee</option>
                                <optgroup label="Ranks">
                                  <option value="all-ranks">⭐ All Ranks</option>
                                  <option value="scout-rank">⛺ Scout Rank</option>
                                  <option value="tenderfoot">⛺ Tenderfoot</option>
                                  <option value="second-class">⛺ Second Class</option>
                                  <option value="first-class">⛺ First Class</option>
                                  <option value="star">⛺ Star</option>
                                  <option value="life">⛺ Life</option>
                                  <option value="eagle">⛺ Eagle</option>
                                </optgroup>
                                <optgroup label="Scout Skills">
                                  <option value="all-skills">⭐ All Scout Skills</option>
                                  <option value="oath-law">🪢 Oath, Law, Motto</option>
                                  <option value="outdoor-ethics">🪢 Outdoor Code / Leave No Trace</option>
                                  <option value="camping">🪢 Camping</option>
                                  <option value="cooking">🪢 Cooking</option>
                                  <option value="tools">🪢 Tools / Totin Chip</option>
                                  <option value="fire-safety">🪢 Fire Safety</option>
                                  <option value="knots">🪢 Knots / Lashings</option>
                                  <option value="navigation">🪢 Navigation</option>
                                  <option value="nature">🪢 Nature / Plants</option>
                                  <option value="first-aid">🪢 First Aid</option>
                                  <option value="fitness">🪢 Fitness</option>
                                  <option value="swimming">🪢 Swimming</option>
                                  <option value="service-leadership">🪢 Service / Leadership</option>
                                  <option value="personal-safety">🪢 Personal Safety</option>
                                  <option value="citizenship">🪢 Citizenship</option>
                                </optgroup>
                                <optgroup label="Merit Badges">
                                  <option value="all-merit-badges">⭐ All Merit Badges</option>
                                  <option value="eagle-required-merit-badges">🎖️ Eagle-Required Merit Badges</option>
                                  <option value="citizenship-community">🎖️ Citizenship in the Community</option>
                                  <option value="citizenship-nation">🎖️ Citizenship in the Nation</option>
                                  <option value="citizenship-society">🎖️ Citizenship in Society</option>
                                  <option value="citizenship-world">🎖️ Citizenship in the World</option>
                                  <option value="communication">🎖️ Communication</option>
                                  <option value="cooking-mb">🎖️ Cooking Merit Badge</option>
                                  <option value="personal-fitness">🎖️ Personal Fitness</option>
                                  <option value="personal-management">🎖️ Personal Management</option>
                                  <option value="camping-mb">🎖️ Camping Merit Badge</option>
                                  <option value="family-life">🎖️ Family Life</option>
                                  <option value="emergency-preparedness">🎖️ Emergency Preparedness</option>
                                  <option value="lifesaving">🎖️ Lifesaving</option>
                                  <option value="environmental-science">🎖️ Environmental Science</option>
                                  <option value="sustainability">🎖️ Sustainability</option>
                                  <option value="swimming-mb">🎖️ Swimming Merit Badge</option>
                                  <option value="hiking">🎖️ Hiking</option>
                                  <option value="cycling">🎖️ Cycling</option>
                                </optgroup>
                              </select>
                            </div>
                          </div>
                          
                          <h3 className={`font-mono text-[14px] md:text-base rounded-xl p-4 border shadow-inner mb-4 leading-relaxed font-bold transition-all duration-300 ${
                            isLightMode 
                              ? 'bg-white text-stone-900 border-[#a3b899] shadow-sm' 
                              : 'bg-[#0d140d]/80 text-stone-200 border-[#3d4d3d]/60'
                          }`}>
                            ❓ {currentTrivia.q}
                          </h3>

                          {/* Options grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {currentTrivia.opts.map((option, idx) => {
                              const isSelected = feedbackAnswerOption === option;
                              const isCorrectAnswer = option === currentTrivia.a;
                              
                              let btnClass = isLightMode 
                                ? "bg-white text-stone-800 border-stone-300 hover:border-amber-600 hover:bg-amber-50" 
                                : "bg-[#142314] text-stone-300 border-[#3d4d3d] hover:border-[#b8860b] hover:bg-[#1a2d1a]";
                              if (feedbackAnswerOption) {
                                if (isCorrectAnswer) {
                                  btnClass = isLightMode
                                    ? "bg-emerald-50 text-emerald-800 border-emerald-500 font-extrabold"
                                    : "bg-emerald-950/80 text-emerald-300 border-emerald-500";
                                } else if (isSelected) {
                                  btnClass = isLightMode
                                    ? "bg-red-50 text-red-800 border-red-500 font-extrabold"
                                    : "bg-red-950/80 text-red-300 border-red-500";
                                } else {
                                  btnClass = isLightMode
                                    ? "bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed"
                                    : "bg-stone-900/40 text-stone-500 border-stone-800 cursor-not-allowed";
                                }
                              }

                              return (
                                <button
                                  key={idx}
                                  disabled={feedbackAnswerOption !== null}
                                  onClick={() => handleAnswerSubmit(option)}
                                  className={`text-left font-mono font-bold text-xs md:text-sm p-3.5 rounded-lg border-2 transition-all duration-200 cursor-pointer ${btnClass}`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                    {currentNodeState === 'correct_pending_action' && (
                      <div className={`p-4 rounded-xl shadow-lg mt-3 text-center border-2 ${
                        isLightMode 
                          ? 'bg-emerald-50 border-emerald-400 text-stone-900 shadow-sm' 
                          : 'bg-[#142614] border-emerald-500/80 text-[#e1fbdf]'
                      }`}>
                        <p className={`text-xs font-mono font-bold uppercase tracking-widest mb-3 ${isLightMode ? 'text-emerald-800' : 'text-emerald-400'}`}>
                          ✓ Correct! Select which scout attribute check to test against the adversary:
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          <button 
                            onClick={() => executeCombatStatCheck('str')}
                            className={`font-mono font-bold py-2.5 px-3 rounded text-xs tracking-wider cursor-pointer transition text-center border-2 ${
                              isLightMode 
                                ? 'bg-red-50 border-red-400 text-red-950 font-extrabold hover:bg-red-100' 
                                : 'bg-[#2a1212] border-red-900 text-stone-200 hover:border-red-500 hover:bg-red-950'
                            }`}
                          >
                            🧘 FITNESS CHECK (FIT)
                          </button>
                          <button 
                            onClick={() => executeCombatStatCheck('wis')}
                            className={`font-mono font-bold py-2.5 px-3 rounded text-xs tracking-wider cursor-pointer transition text-center border-2 ${
                              isLightMode 
                                ? 'bg-blue-50 border-blue-400 text-blue-950 font-extrabold hover:bg-blue-100' 
                                : 'bg-[#0d223a] border-blue-900 text-stone-200 hover:border-blue-500 hover:bg-blue-950'
                            }`}
                          >
                            📖 KNOWLEDGE CHECK (KNOW)
                          </button>
                          <button 
                            onClick={() => executeCombatStatCheck('cha')}
                            className={`font-mono font-bold py-2.5 px-3 rounded text-xs tracking-wider cursor-pointer transition text-center border-2 ${
                              isLightMode 
                                ? 'bg-amber-50 border-amber-400 text-amber-950 font-extrabold hover:bg-amber-100' 
                                : 'bg-[#261f0d] border-amber-900 text-stone-200 hover:border-amber-500 hover:bg-amber-950'
                            }`}
                          >
                            🫡 LEADERSHIP CHECK (LEAD)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SHOP STOP VIEW */}
                {currentNodeState === 'shop_interact' && (
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="text-center mb-6">
                      <span className="text-4xl">⛺</span>
                      <h3 className={`text-xl font-serif font-black uppercase tracking-wider mb-1 mt-2 ${
                        isLightMode ? 'text-amber-800' : 'text-amber-400'
                      }`}>
                        Camporee Trading Post & Supplies
                      </h3>
                      <p className={`text-xs font-mono max-w-md mx-auto ${
                        isLightMode ? 'text-stone-600' : 'text-[#8a9a8a]'
                      }`}>
                        Invest your accumulated merit badges 🎖️ in top-tier camping and navigation gears to support the trial journey.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      
                      {/* Durable Backpack */}
                      <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center border-2 transition-all duration-350 ${
                        isLightMode ? 'bg-white border-[#c0b393] shadow-sm' : 'bg-stone-900/80 border-[#5d4037]'
                      }`}>
                        <span className="text-3xl filter drop-shadow">🎒</span>
                        <h4 className={`font-bold text-xs uppercase tracking-tight mt-1 ${isLightMode ? 'text-stone-950' : 'text-amber-100'}`}>Durable Backpack</h4>
                        <p className={`text-[10px] font-mono mt-1 min-h-[40px] ${isLightMode ? 'text-stone-600 font-medium' : 'text-stone-400'}`}>
                          Increases maximum action backpack slot capacity by +2 permanently.
                        </p>
                        <button
                          disabled={meritBadges < 25}
                          onClick={() => handlePurchaseTradingStoreItem('backpack')}
                          className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer ${
                            isLightMode ? 'bg-[#a0522d] hover:bg-[#854120] text-white' : 'bg-[#5d4037] text-white hover:bg-stone-800'
                          }`}
                        >
                          Buy: 🪙 25 Badges
                        </button>
                      </div>

                      {/* Emergency Rations */}
                      <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center border-2 transition-all duration-350 ${
                        isLightMode ? 'bg-white border-[#c0b393] shadow-sm' : 'bg-stone-900/80 border-[#5d4037]'
                      }`}>
                        <span className="text-3xl filter drop-shadow">🍞</span>
                        <h4 className={`font-bold text-xs uppercase tracking-tight mt-1 ${isLightMode ? 'text-stone-950' : 'text-green-100'}`}>Emergency Rations</h4>
                        <p className={`text-[10px] font-mono mt-1 min-h-[40px] ${isLightMode ? 'text-stone-600 font-medium' : 'text-stone-400'}`}>
                          Instantly heals Patrol Morale (HP) by +35 stamina points.
                        </p>
                        <button
                          disabled={meritBadges < 15}
                          onClick={() => handlePurchaseTradingStoreItem('rations')}
                          className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer ${
                            isLightMode ? 'bg-[#a0522d] hover:bg-[#854120] text-white' : 'bg-[#5d4037] text-white hover:bg-stone-800'
                          }`}
                        >
                          Buy: 🪙 15 Badges
                        </button>
                      </div>

                      {/* Navigation Compass */}
                      <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center border-2 transition-all duration-350 ${
                        isLightMode ? 'bg-white border-[#c0b393] shadow-sm' : 'bg-stone-900/80 border-[#5d4037]'
                      }`}>
                        <span className="text-3xl filter drop-shadow">🧭</span>
                        <h4 className={`font-bold text-xs uppercase tracking-tight mt-1 ${isLightMode ? 'text-stone-950' : 'text-blue-100'}`}>Navigation Compass</h4>
                        <p className={`text-[10px] font-mono mt-1 min-h-[40px] ${isLightMode ? 'text-stone-600 font-medium' : 'text-stone-400'}`}>
                          Re-charts and shifts the upcoming trail node to a non-battle rest or cache stop.
                        </p>
                        <button
                          disabled={meritBadges < 20}
                          onClick={() => handlePurchaseTradingStoreItem('compass')}
                          className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer ${
                            isLightMode ? 'bg-[#a0522d] hover:bg-[#854120] text-white' : 'bg-[#5d4037] text-white hover:bg-stone-800'
                          }`}
                        >
                          Buy: 🪙 20 Badges
                        </button>
                      </div>

                      {/* Hire New Scout */}
                      <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center border-2 transition-all duration-350 ${
                        isLightMode ? 'bg-white border-[#c0b393] shadow-sm' : 'bg-stone-900/80 border-[#5d4037]'
                      }`}>
                        <span className="text-3xl filter drop-shadow">🧑‍🚀</span>
                        <h4 className={`font-bold text-xs uppercase tracking-tight mt-1 ${isLightMode ? 'text-stone-950' : 'text-[#ffd984]'}`}>Recruit New Hand</h4>
                        <p className={`text-[10px] font-mono mt-1 min-h-[40px] ${isLightMode ? 'text-stone-600 font-medium' : 'text-stone-400'}`}>
                          Recruits another random Scout with specialized attribute values.
                        </p>
                        <button
                          disabled={meritBadges < 35}
                          onClick={() => handlePurchaseTradingStoreItem('scout_card')}
                          className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer ${
                            isLightMode ? 'bg-[#a0522d] hover:bg-[#854120] text-white' : 'bg-[#5d4037] text-white hover:bg-stone-800'
                          }`}
                        >
                          Buy: 🪙 35 Badges
                        </button>
                      </div>

                    </div>

                    {/* Seen/Visible Cards Showcase Shelf */}
                    <div className={`border-t pt-4 mt-4 ${isLightMode ? 'border-stone-300/60' : 'border-[#3d4d3d]/35'}`}>
                      <div className="mb-3 text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xl">🎪</span>
                          <div>
                            <h4 className={`text-xs uppercase font-serif font-black tracking-wider ${
                              isLightMode ? 'text-amber-900' : 'text-amber-200'
                            }`}>
                              Front-Counter Seen Cards (Direct Buy)
                            </h4>
                            <p className={`text-[9px] font-mono leading-none ${isLightMode ? 'text-stone-600' : 'text-[#8a9a8a]'}`}>
                              No random luck. See exactly whom or what you are purchasing for your current squad!
                            </p>
                          </div>
                        </div>
                      </div>

                      {seenShopCards && seenShopCards.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-5 justify-items-center">
                          {seenShopCards.map((item, idx) => (
                            <div 
                              key={`${item.type}-${idx}`}
                              className={`p-4 rounded-xl flex flex-col items-center justify-between shadow-inner w-56 relative overflow-hidden border transition-all duration-300 ${
                                isLightMode 
                                  ? 'bg-[#fcfaf2] border-[#c0b393] text-stone-900 shadow-sm' 
                                  : 'bg-stone-900/50 border-amber-800/40'
                              }`}
                            >
                              <div className={`absolute top-1 right-2 text-[8px] font-mono border px-1.5 rounded-full uppercase ${
                                isLightMode 
                                  ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold' 
                                  : 'bg-[#b8860b]/20 border-[#b8860b]/40 text-amber-300'
                              }`}>
                                {item.type}
                              </div>

                              {item.type === 'scout' ? (
                                <div className="scale-95 my-2">
                                  <ScoutCardView card={item.data} showXp={false} isLightMode={isLightMode} />
                                </div>
                              ) : (
                                <div className="scale-90 my-2">
                                  <ActionCardView effect={item.data} showUseButton={false} isLightMode={isLightMode} />
                                </div>
                              )}

                              <div className={`w-full mt-3 pt-2 text-center border-t ${isLightMode ? 'border-stone-200' : 'border-stone-800/80'}`}>
                                <span className={`block text-[10px] font-mono mb-1.5 ${isLightMode ? 'text-stone-700 font-bold' : 'text-stone-400'}`}>
                                  Price: <span className="text-yellow-600 font-extrabold">🪙 {item.cost} Badges</span>
                                </span>
                                <button
                                  disabled={meritBadges < item.cost}
                                  onClick={() => handleBuySeenCard(item, idx)}
                                  className={`w-full py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all disabled:opacity-40 uppercase tracking-wider cursor-pointer border ${
                                    isLightMode 
                                      ? 'bg-amber-500 hover:bg-amber-600 text-amber-950 border-amber-600' 
                                      : 'bg-[#b8860b]/90 hover:bg-[#b8860b] text-slate-950 border-transparent'
                                  }`}
                                >
                                  {meritBadges >= item.cost ? '🪙 Purchase Card' : '❌ Insufficient Badges'}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className={`text-center py-6 border-dashed border rounded-xl mb-5 ${
                          isLightMode ? 'bg-[#efe6d5]/30 border-stone-300' : 'bg-stone-900/20 border-[#3d4d3d]'
                        }`}>
                          <span className={`text-xs font-mono italic ${isLightMode ? 'text-stone-600' : 'text-stone-500'}`}>
                            All showcase cards purchased at this trading post stop!
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Themed Booster Packs shelf */}
                    <div className={`border-t pt-4 mt-3 ${isLightMode ? 'border-stone-300/60' : 'border-[#3d4d3d]/35'}`}>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xl">✨</span>
                          <div>
                            <h4 className={`text-xs uppercase font-serif font-black tracking-wider ${isLightMode ? 'text-amber-900' : 'text-amber-200'}`}>
                              Specialty Scout & Gear Booster Packs
                            </h4>
                            <p className={`text-[9px] font-mono leading-none ${isLightMode ? 'text-stone-600' : 'text-[#8a9a8a]'}`}>
                              Tear open sealed card packs for rare attributes and gear cards.
                            </p>
                          </div>
                        </div>
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full select-none shadow border ${
                          isLightMode 
                            ? 'text-stone-800 bg-[#efe6d5] border-[#c0b393]/30' 
                            : 'text-[#e3dec9] bg-stone-900 border-stone-800'
                        }`}>
                          Current Wallet: <span className="text-amber-600 font-extrabold">🪙 {meritBadges} Badges</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        
                        {/* Option A: Wilderness Scout Pack */}
                        <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center transition-all duration-300 group shadow-lg border-2 ${
                          isLightMode 
                            ? 'bg-gradient-to-br from-white to-[#edf7ed] border-[#c8e6c9] hover:border-green-600' 
                            : 'bg-gradient-to-br from-stone-950 via-stone-900 to-[#122212] border-[#3d4d3d] hover:border-green-700/60'
                        }`}>
                          <div className="relative">
                            <span className="text-4xl filter drop-shadow group-hover:scale-110 transition duration-300 block">🌲📦</span>
                            <span className={`absolute -top-1 -right-2 text-[8px] font-mono font-bold uppercase px-1 rounded-full scale-90 border ${
                              isLightMode ? 'bg-green-100 text-green-800 border-green-300' : 'bg-green-950 text-green-300 border-green-800'
                            }`}>SCOUT</span>
                          </div>
                          <h5 className={`font-serif font-bold text-xs uppercase tracking-tight mt-2 ${isLightMode ? 'text-green-950' : 'text-green-100'}`}>Wilderness Recruit Pack</h5>
                          <p className={`text-[10px] font-mono mt-1 min-h-[44px] leading-tight ${isLightMode ? 'text-stone-600' : 'text-stone-400'}`}>
                            Draws 1 themed Scout with guaranteed <span className="text-green-600 font-bold">Forestry Specialty</span> (+2 bonus to FIT, KNOW, or LEAD).
                          </p>
                          <button
                            disabled={meritBadges < 30}
                            onClick={() => handleBuyThemedPack('wilderness_pack')}
                            className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer border ${
                              isLightMode 
                                ? 'bg-green-700 hover:bg-green-800 text-white border-green-500' 
                                : 'bg-[#2d4d2d] hover:bg-green-800 text-white border-[#3d4d3d]'
                            }`}
                          >
                            Buy Pack: 🪙 30 Badges
                          </button>
                        </div>

                        {/* Option B: Packmaster Gear Pack */}
                        <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center transition-all duration-300 group shadow-lg border-2 ${
                          isLightMode 
                            ? 'bg-gradient-to-br from-white to-[#faf3e0] border-[#f0c39a] hover:border-amber-600' 
                            : 'bg-gradient-to-br from-stone-950 via-stone-900 to-[#2c1d12] border-[#5d4037] hover:border-amber-700/60'
                        }`}>
                          <div className="relative">
                            <span className="text-4xl filter drop-shadow group-hover:scale-110 transition duration-300 block">🎒⚙️</span>
                            <span className={`absolute -top-1 -right-2 text-[8px] font-mono font-bold uppercase px-1 rounded-full scale-90 border ${
                              isLightMode ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-amber-950 text-amber-300 border-amber-800'
                            }`}>GEAR</span>
                          </div>
                          <h5 className={`font-serif font-bold text-xs uppercase tracking-tight mt-2 ${isLightMode ? 'text-amber-950' : 'text-amber-100'}`}>Packmaster Action Gear Bag</h5>
                          <p className={`text-[10px] font-mono mt-1 min-h-[44px] leading-tight ${isLightMode ? 'text-stone-600' : 'text-stone-400'}`}>
                            Includes <span className="text-amber-600 font-bold">2 random action gear cards</span> drawn directly into your survival backpack pouch.
                          </p>
                          <button
                            disabled={meritBadges < 20}
                            onClick={() => handleBuyThemedPack('gear_pack')}
                            className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer border ${
                              isLightMode ? 'bg-[#a0522d] hover:bg-[#854120] text-white border-[#cd853f]' : 'bg-[#5d4037] hover:bg-amber-900 text-white border-[#7d5045]'
                            }`}
                          >
                            Buy Pack: 🪙 20 Badges
                          </button>
                        </div>

                        {/* Option C: Order of the Arrow Combo */}
                        <div className={`p-4 rounded-xl flex flex-col justify-between items-center text-center transition-all duration-300 group shadow-lg border-2 ${
                          isLightMode 
                            ? 'bg-gradient-to-br from-white to-[#fbf7eb] border-[#ffd54f] hover:border-yellow-600' 
                            : 'bg-gradient-to-br from-stone-950 via-stone-900 to-[#30250b] border-[#b8860b] hover:border-yellow-500/60'
                        }`}>
                          <div className="relative">
                            <span className="text-4xl filter drop-shadow group-hover:scale-110 transition duration-300 block">⚜️🔮</span>
                            <span className={`absolute -top-1 -right-2 text-[8px] font-mono font-bold uppercase px-1 rounded-full scale-90 border font-bold ${
                              isLightMode ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-yellow-950 text-yellow-400 border border-yellow-700'
                            }`}>COMBO</span>
                          </div>
                          <h5 className={`font-serif font-bold text-xs uppercase tracking-tight mt-2 ${isLightMode ? 'text-[#8c6508] font-extrabold' : 'text-amber-200'}`}>Order of Arrow Elite Pack</h5>
                          <p className={`text-[10px] font-mono mt-1 min-h-[44px] leading-tight ${isLightMode ? 'text-stone-600' : 'text-stone-400'}`}>
                            Guarantees <span className="text-yellow-600 font-bold font-semibold">1 Veteran Scout</span> starting with +3 XP, plus <span className="text-yellow-600 font-semibold font-bold">1 extra action card</span>!
                          </p>
                          <button
                            disabled={meritBadges < 45}
                            onClick={() => handleBuyThemedPack('jamboree_pack')}
                            className={`mt-3 w-full py-1.5 rounded-lg font-mono text-[10px] font-black disabled:opacity-40 uppercase tracking-widest cursor-pointer border ${
                              isLightMode 
                                ? 'bg-amber-600 hover:bg-amber-700 text-amber-950 border-amber-700' 
                                : 'bg-[#4c3912] text-yellow-100 hover:bg-[#b8860b] hover:text-[#0d140d] border-[#b8860b]'
                            }`}
                          >
                            Buy Pack: 🪙 45 Badges
                          </button>
                        </div>

                      </div>
                    </div>

                    <div className={`text-center mt-2 pb-1 border-t pt-3 ${isLightMode ? 'border-stone-200' : 'border-[#3d4d3d]/30'}`}>
                      <button
                        onClick={handleNextFloorTravel}
                        className={`py-2.5 px-6 font-mono text-xs font-black rounded-xl border-2 shadow-md uppercase tracking-widest cursor-pointer ${
                          isLightMode 
                            ? 'bg-stone-800 text-white hover:bg-stone-900 border-stone-700' 
                            : 'bg-[#b8860b] text-slate-950 hover:bg-[#a07409] border-[#faf5f0]'
                        }`}
                      >
                        Leave Trading Post & Move Forward
                      </button>
                    </div>
                  </div>
                )}

                {/* REST STOP VIEW */}
                {currentNodeState === 'rest_interact' && (
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="text-center mb-6">
                      <span className="text-4xl">🔥</span>
                      <h3 className={`text-xl font-serif font-black uppercase tracking-wider mb-1 mt-2 ${
                        isLightMode ? 'text-orange-750 font-black' : 'text-orange-400'
                      }`}>
                        Fireside Camp Stop
                      </h3>
                      <p className={`text-xs font-mono max-w-sm mx-auto ${
                        isLightMode ? 'text-stone-600 font-medium' : 'text-[#8a9a8a]'
                      }`}>
                        Rest and gather around the campfire. Stabilize your patrol or swap survival stories to boost confidence.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto w-full mb-6">
                      
                      {/* Option 1: Pitch Camp */}
                      <button 
                        onClick={() => handleRestActionChoice('set_camp')}
                        className={`p-6 rounded-xl border-4 text-left cursor-pointer group transition-all duration-300 ${
                          isLightMode 
                            ? 'bg-white border-[#a3b899] hover:border-green-650 hover:bg-green-50/50' 
                            : 'bg-stone-900/90 border-[#3d4d3d] hover:border-green-500 hover:bg-[#1a2d1a]'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-3xl">🏕️</span>
                          <span className={`text-[9px] uppercase font-bold px-2 rounded ${
                            isLightMode ? 'text-green-800 bg-green-100' : 'text-green-400 bg-[#243324]'
                          }`}>Safe Space</span>
                        </div>
                        <h4 className={`font-serif font-bold text-sm transition ${
                          isLightMode ? 'text-stone-950 font-extrabold group-hover:text-green-700' : 'text-[#ffd984] group-hover:text-amber-300'
                        }`}>Setting Up Camp</h4>
                        <p className={`text-[11px] font-mono mt-2 leading-relaxed ${isLightMode ? 'text-stone-600' : 'text-stone-400'}`}>
                          Pitch tents and relax. Fully restores Patrol Morale (HP) to max and cleanses debuffs.
                        </p>
                      </button>

                      {/* Option 2: Campfire Stories */}
                      <button 
                        onClick={() => handleRestActionChoice('share_stories')}
                        className={`p-6 rounded-xl border-4 text-left cursor-pointer group transition-all duration-300 ${
                          isLightMode 
                            ? 'bg-white border-[#a3b899] hover:border-yellow-650 hover:bg-amber-50/40' 
                            : 'bg-stone-900/90 border-[#3d4d3d] hover:border-yellow-500 hover:bg-[#2c2617]'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-3xl">💬</span>
                          <span className={`text-[9px] uppercase font-bold px-2 rounded ${
                            isLightMode ? 'text-amber-800 bg-amber-100' : 'text-yellow-400 bg-amber-950/60'
                          }`}>Mental Strength</span>
                        </div>
                        <h4 className={`font-serif font-bold text-sm transition ${
                          isLightMode ? 'text-stone-950 font-extrabold group-hover:text-amber-700' : 'text-[#ffd984] group-hover:text-amber-300'
                        }`}>Sharing Stories</h4>
                        <p className={`text-[11px] font-mono mt-2 leading-relaxed ${isLightMode ? 'text-stone-600' : 'text-stone-400'}`}>
                          Exchange hiking tips and scouting guides. Gain constant +3 boost for the next trial check.
                        </p>
                      </button>

                    </div>

                    {restActionLogs && (
                      <div className={`max-w-md mx-auto border p-3 rounded text-center text-xs font-mono mt-2 italic animate-pulse ${
                        isLightMode 
                          ? 'bg-amber-50 border-amber-300 text-stone-700' 
                          : 'bg-stone-950/80 border-amber-900 text-stone-200'
                      }`}>
                        {restActionLogs}
                      </div>
                    )}

                    <div className={`text-center mt-3 pt-3 border-t ${isLightMode ? 'border-dt-200 border-stone-200' : 'border-[#3d4d3d]/30'}`}>
                      <button
                        onClick={handleNextFloorTravel}
                        className={`py-2.5 px-6 font-mono text-xs font-black rounded-xl border-2 shadow-md uppercase tracking-widest cursor-pointer ${
                          isLightMode 
                            ? 'bg-stone-850 text-white bg-slate-900 hover:bg-stone-950 border-stone-700' 
                            : 'bg-[#b8860b] text-slate-950 hover:bg-[#a07409] border-stone-200'
                        }`}
                      >
                        Pack Up & Venture Forward
                      </button>
                    </div>
                  </div>
                )}

                {/* CHANCE STOP VIEW */}
                {currentNodeState === 'chance_interact' && currentChanceEvent && (
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="text-center mb-4">
                      <span className="text-4xl filter drop-shadow">{currentChanceEvent.emoji}</span>
                      <h3 className={`text-xl font-serif font-black uppercase tracking-wider mb-1 mt-2 ${
                        isLightMode ? 'text-purple-800' : 'text-purple-400'
                      }`}>
                        {currentChanceEvent.title}
                      </h3>
                      <p className={`text-[13px] font-mono max-w-md mx-auto mt-2 leading-relaxed p-3.5 rounded-lg border ${
                        isLightMode 
                          ? 'bg-white border-purple-200 text-stone-900 shadow-sm' 
                          : 'bg-black/40 border-[#3d4d3d]/40 text-[#e3dec9]'
                      }`}>
                        {currentChanceEvent.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 max-w-lg mx-auto w-full mb-6">
                      {currentChanceEvent.options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => resolveChanceChoiceOption(idx)}
                          className={`text-left font-mono font-bold text-xs md:text-sm p-4 rounded-xl transition cursor-pointer border-2 ${
                            isLightMode 
                              ? 'bg-white hover:bg-purple-50/50 border-stone-300 text-stone-800 hover:border-purple-600 shadow-sm' 
                              : 'bg-[#1a2b1a] hover:bg-[#223922] border-[#3d4d3d] text-[#e3dec9] hover:border-purple-400'
                          }`}
                        >
                          🔸 {option.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* EVENT COMPLETE CLAIMED NODE */}
                {currentNodeState === 'complete_claimed' && (
                  <div className="flex-grow flex flex-col justify-center items-center text-center py-8">
                    <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl mb-4 animate-pulse ${
                      isLightMode 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-600' 
                        : 'bg-[#1a331a] border-emerald-500 text-emerald-400'
                    }`}>
                      ✓
                    </div>
                    <h3 className={`text-lg font-serif font-bold uppercase tracking-widest mb-2 ${
                      isLightMode ? 'text-emerald-800 font-extrabold' : 'text-emerald-400'
                    }`}>
                      Trial Milestone Secured
                    </h3>
                    <p className={`text-xs font-mono max-w-sm mb-6 leading-relaxed ${
                      isLightMode ? 'text-stone-600 font-semibold' : 'text-stone-300'
                    }`}>
                      Your Patrol successfully handled this camping trail segment. Ready your backpack gear and prepare the checklist.
                    </p>
                    <button
                      onClick={handleNextFloorTravel}
                      className="py-3 px-8 font-mono text-sm font-black bg-gradient-to-r from-emerald-600 to-green-500 text-slate-950 rounded-xl hover:from-emerald-500 hover:to-green-400 border-2 border-stone-200 shadow-lg uppercase tracking-wider cursor-pointer font-bold"
                    >
                      Travel to Next Trail Stop
                    </button>
                  </div>
                )}

                {/* Bottom Status Comm Logs text line */}
                <div className={`mt-4 pt-3 border-t text-center font-mono text-[10px] md:text-xs transition-all duration-300 ${
                  isLightMode 
                    ? 'border-stone-200 text-stone-600' 
                    : 'border-[#3d4d3d]/30 text-[#8a9a8a]'
                }`}>
                  💬 {combatLog}
                </div>
              </div>

            </main>

            {/* RIGHT 4 COLUMNS: Patrol Checklist advancement & Roster team management */}
            <aside className="col-span-12 lg:col-span-4 flex flex-col gap-3 sm:gap-4 md:gap-6 min-h-0">
              
              {/* Obstacle Specialty Stats description Panel */}
              <div className={`border-2 rounded-xl p-2.5 sm:p-4 md:p-6 shadow-lg flex-grow flex flex-col justify-between min-h-[220px] relative overflow-hidden transition-all duration-300 ${
                isLightMode 
                  ? 'bg-red-50/90 border-red-300 text-stone-900 shadow-sm' 
                  : 'bg-[#2a1a1a]/95 border-red-900 text-[#e3dec9]'
              }`}>
                <div className="absolute top-1 right-2 text-[#461717]/30 text-6xl select-none rotate-12">
                  👹
                </div>
                
                <div>
                  <h3 className={`font-mono font-black uppercase tracking-wider text-xs mb-3 border-b pb-2 ${
                    isLightMode ? 'text-rose-800 border-rose-300/60' : 'text-red-550 border-red-900/50'
                  }`}>
                    Current Trails adversary
                  </h3>

                  {activeObstacle ? (
                    <div className="flex items-center gap-3">
                      <div className="text-4xl filter drop-shadow">{activeObstacle.avatar}</div>
                      <div>
                        <p className={`text-sm font-bold ${isLightMode ? 'text-red-950' : 'text-[#ffd3a8]'}`}>{activeObstacle.name}</p>
                        <p className={`text-[10px] font-mono uppercase tracking-widest ${isLightMode ? 'text-red-700 font-extrabold' : 'text-red-400'}`}>
                          Target Grit: {obstacleHp} HP
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className={`text-[11px] font-mono italic ${isLightMode ? 'text-stone-500' : 'text-stone-400'}`}>
                      No trial active. Proceed to map nodes.
                    </p>
                  )}

                  {activeObstacle && (
                    <div className={`mt-3 p-2.5 rounded border text-[11px] font-mono leading-relaxed italic ${
                      isLightMode 
                        ? 'bg-rose-100/40 border-rose-200 text-stone-800' 
                        : 'bg-black/30 border-red-950 text-stone-300'
                    }`}>
                      💡 {activeObstacle.description}
                    </div>
                  )}
                </div>

                <div className={`mt-4 pt-2 border-t ${isLightMode ? 'border-rose-200' : 'border-red-950/60'}`}>
                  <div className={`flex justify-between text-[10px] uppercase font-mono mb-1 ${isLightMode ? 'text-stone-500 font-bold' : 'text-[#8a9a8a]'}`}>
                    <span>Duel streak status</span>
                    <span>Multi-factor: {streakCount}x</span>
                  </div>
                  <div className={`text-[10px] font-mono ${isLightMode ? 'text-amber-805 font-extrabold' : 'text-amber-500'}`}>
                    {streakOwner === 'player' ? '🔥 Patrol Advantage Active!' : streakOwner === 'enemy' ? '⚠️ Obstacle Strike Streak!' : 'Stable Trial.'}
                  </div>
                </div>
              </div>

              {/* Advancement checklist panel */}
              <div className={`border-2 rounded-xl p-2.5 sm:p-4 md:p-6 shadow-lg flex-grow flex flex-col justify-between min-h-[200px] transition-all duration-300 ${isLightMode ? `${theme.primaryBgLight} ${theme.borderColorLight}` : `${theme.primaryBgDark} ${theme.borderColorDark}`}`}>
                <div>
                  <h3 className={`font-mono font-bold uppercase text-xs mb-2 pb-1.5 border-b tracking-wider transition-colors duration-300 ${isLightMode ? 'border-stone-200' : 'border-stone-800/40'}`} style={{ color: theme.accentColor }}>
                    Merit Checklists
                  </h3>
                  <ul className="text-[11px] font-mono space-y-2 opacity-90">
                    <li className="flex items-center gap-2">
                      <span className={currentFloor >= 20 ? "text-green-500 font-bold" : "text-stone-500 font-bold"}>
                        {currentFloor >= 20 ? "✔" : "☐"}
                      </span> 
                      <span>Acquire Totin' Chip badge (F20)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={currentFloor >= 30 ? "text-green-500 font-bold" : "text-stone-500 font-bold"}>
                        {currentFloor >= 30 ? "✔" : "☐"}
                      </span> 
                      <span>Resolve Woodland Watcher (F30)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={currentFloor >= 60 ? "text-green-500 font-bold" : "text-stone-500 font-bold"}>
                        {currentFloor >= 60 ? "✔" : "☐"}
                      </span> 
                      <span>Practice Wilderness Triage (F60)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-stone-500 font-bold">☐</span> 
                      <span>Advance to Eagle Rank (F100)</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-4 border-t border-green-800/40 pt-2 text-[9px] font-mono text-stone-400">
                  Total Questions Checked: {triviaAnswersHistory.length + selectedAnswersHistoryLogs.length} attempts
                </div>
              </div>

            </aside>

            {/* BOTTOM: Patrol Roster and backpack action gear deck */}
            <section className="col-span-12 grid grid-cols-12 gap-3 sm:gap-4 md:gap-6 mt-2">
              
              {/* Patrol Roster details */}
              <div className={`col-span-12 xl:col-span-7 border-2 p-2.5 sm:p-4 md:p-6 rounded-xl shadow-xl transition-all duration-300 ${
                isLightMode 
                  ? `${theme.primaryBgLight} ${theme.borderColorLight}` 
                  : `${theme.primaryBgDark} ${theme.borderColorDark}`
              }`}>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-mono text-xs uppercase font-bold tracking-widest transition-colors duration-300" style={{ color: theme.accentColor }}>
                    🎒 Active Patrol Roster
                  </h4>
                  <p className="text-[10px] font-mono text-stone-400 italic">
                    (Click a card to nominate leading Scout for upcoming attribute tests)
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4 overflow-x-auto py-1">
                  {playerPatrol.map((scout, i) => (
                    <ScoutCardView 
                      key={scout.id}
                      card={scout} 
                      isActive={i === activeLeaderIndex} 
                      isLightMode={isLightMode}
                      onSelect={() => {
                        setActiveLeaderIndex(i);
                        playSound('correct');
                        setCombatLog(`Selected ${scout.name} to lead upcoming scouting challenge.`);
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Backpack Deck action items */}
              <div className={`col-span-12 xl:col-span-5 border-2 p-2.5 sm:p-4 md:p-6 rounded-xl shadow-xl flex flex-col justify-between transition-all duration-300 ${
                isLightMode 
                  ? `${theme.primaryBgLight} ${theme.borderColorLight}` 
                  : `${theme.primaryBgDark} ${theme.borderColorDark}`
              }`}>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-mono text-xs uppercase font-bold transition-colors duration-300" style={{ color: theme.accentColor }}>
                    📦 Backpack Action Items
                  </h4>
                  <span className="text-[10px] font-mono text-stone-400">
                    Max Capacity: {backpackCapacity} Slots
                  </span>
                </div>

                {actionGear.length === 0 ? (
                  <p className="text-[10px] text-stone-400 font-mono italic text-center py-6 border border-dashed border-stone-800 rounded-lg flex-grow flex items-center justify-center">
                    Backpack is empty. Purchase adventure cards or find tools at the Camp Trading Post!
                  </p>
                ) : (
                  <div className="flex gap-4 overflow-x-auto py-1.5 flex-grow">
                    {actionGear.map((effect, idx) => (
                      <ActionCardView 
                        key={`${effect.id}-${idx}`}
                        effect={effect}
                        isLightMode={isLightMode}
                        onUse={() => handleApplyBackpackActionGear(effect, idx)}
                        canUse={
                          effect.id === 'ghost_scare' ? activeObstacle !== null : true
                        }
                      />
                    ))}
                  </div>
                )}
              </div>

            </section>

          </motion.div>
        )}

        {/* TERMINAL GAME OVER */}
        {stage === 'game_over' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-grow max-w-2xl mx-auto w-full flex flex-col items-center justify-center text-center p-3 sm:p-6 md:p-10"
          >
            <div className="w-20 h-20 bg-red-950 rounded-full border-4 border-red-500 flex items-center justify-center text-4xl mb-6 shadow-xl text-red-100 animate-pulse animate-bounce">
              🩹
            </div>
            
            <h2 className="text-3xl font-serif font-black uppercase text-red-500 tracking-wider mb-2">
              Patrol Needs A Rest Stop
            </h2>
            <p className="text-sm font-mono text-stone-300 mb-8 max-w-md leading-relaxed">
              Your Patrol ran out of Morale (HP) at camp trial floor {currentFloor} of {totalFloors}. Review the handbook, adjust your question focus tags, and venture back into the Whispering Woods with a better strategy!
            </p>

            <button
              onClick={startNewCamporeeRun}
              className="py-3 px-8 font-mono text-sm font-black bg-red-800 text-stone-100 rounded-xl hover:bg-red-700 border-2 border-stone-100 uppercase tracking-widest cursor-pointer shadow-lg font-bold"
            >
              Start New Scout Patrol Run
            </button>
          </motion.div>
        )}

        {/* VICTORY COMPLETED SCREEN */}
        {stage === 'victory' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-grow max-w-2xl mx-auto w-full flex flex-col items-center justify-center text-center p-3 sm:p-6 md:p-10"
          >
            <div className="w-24 h-24 bg-[#b8860b] rounded-full border-4 border-[#e3dec9] flex items-center justify-center text-5xl mb-6 shadow-2xl animate-spin select-none">
              🥇
            </div>

            <h2 className="text-3xl md:text-5xl font-serif font-black text-amber-400 uppercase tracking-widest mb-2">
              Camporee Champion ADVANCE!
            </h2>
            <p className="text-sm md:text-base font-mono text-green-300 mb-8 max-w-lg leading-relaxed">
              Incredible work, Commander! Your active patrol completed all {totalFloors} camp milestones, surpassed mini-boss challenges, scored the Eagle Scout rank, and finished with a robust stash of <span className="font-bold text-yellow-400">{meritBadges} Merit Badges</span>!
            </p>

            <button
              onClick={() => {
                setStage('welcome');
                setPlayerPatrol([]);
                setActionGear([]);
              }}
              className="py-3 px-8 font-mono text-sm font-black bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl border-2 border-[#e3dec9] uppercase tracking-wider cursor-pointer shadow-xl duration-150 font-bold"
            >
              Start Another Expedition Trail
            </button>
          </motion.div>
        )}

        {/* INTERACTIVE UNBOXING SIMULATOR FOR THEMED CARD PACKS */}
        {openedPack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md"
          >
            <div className="bg-[#0f190f] border-4 border-[#3d4d3d] rounded-2xl p-3 sm:p-6 md:p-8 max-w-xl w-full text-center shadow-[0_0_40px_rgba(34,197,94,0.15)] relative overflow-hidden">
              <div className="absolute top-2 left-3 text-stone-500 font-mono text-[8px] tracking-widest uppercase select-none opacity-40">
                Camp Jamboree Booster Opening System v1.5
              </div>

              {!openedPack.isOpened ? (
                <div className="py-8 flex flex-col items-center">
                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                      rotate: [0, -1.5, 1.5, -1.5, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "easeInOut"
                    }}
                    onClick={() => {
                      setOpenedPack(prev => ({ ...prev, isOpened: true }));
                      playSound('correct');
                    }}
                    className="w-48 h-68 bg-gradient-to-br from-[#1b3d1b] via-[#091109] to-[#254425] border-4 border-[#ffd984] hover:border-yellow-400 rounded-2xl flex flex-col justify-between p-4 shadow-2xl select-none cursor-pointer relative group transition-all"
                  >
                    {/* Sealed Crimped Ridges top/bottom */}
                    <div className="absolute top-0 inset-x-0 h-3 bg-stone-950 border-b border-[#3d4d3d] flex items-center justify-between px-1 overflow-hidden">
                      {[...Array(20)].map((_, i) => <div key={i} className="w-1 h-3 bg-stone-700 rounded-sm" />)}
                    </div>
                    
                    <div className="my-auto flex flex-col items-center">
                      <span className="text-6xl drop-shadow filter mb-1 group-hover:scale-110 duration-200">{openedPack.emoji}</span>
                      <span className="text-[9px] bg-[#3d4d3d] text-amber-200 px-2 py-0.5 rounded-full uppercase tracking-widest font-mono font-bold mt-2 shadow border border-stone-800">
                        Sealed Booster Pack
                      </span>
                      <h4 className="font-serif font-black text-xs text-[#ffd984] mt-3 uppercase tracking-wider text-center px-1">
                        {openedPack.name}
                      </h4>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 h-3 bg-stone-950 border-t border-[#3d4d3d] flex items-center justify-between px-1 overflow-hidden">
                      {[...Array(20)].map((_, i) => <div key={i} className="w-1 h-3 bg-stone-700 rounded-sm" />)}
                    </div>
                  </motion.div>

                  <h3 className="text-[#ffd984] font-serif font-black text-base mt-6 uppercase tracking-widest">
                    {openedPack.name} Sealed!
                  </h3>
                  <p className="text-[#8a9a8a] text-xs font-mono max-w-sm mt-1.5 leading-relaxed">
                    Tear open the sealed envelope to roll random scout recruits or survival action cards.
                  </p>

                  <button
                    onClick={() => {
                      setOpenedPack(prev => ({ ...prev, isOpened: true }));
                      playSound('correct');
                    }}
                    className="mt-6 py-2.5 px-8 font-mono text-xs font-black bg-[#ffd984] text-slate-950 rounded-xl hover:bg-yellow-400 border-2 border-stone-200 uppercase tracking-widest cursor-pointer shadow-md duration-75 animate-bounce"
                  >
                    ✂️ RIP & TEAR PACK OPEN
                  </button>
                </div>
              ) : (
                <div className="py-4">
                  <h3 className="text-xl font-serif font-black text-[#ffd984] tracking-widest uppercase mb-1">
                    🎉 PACK DRAW REVEALED 🎉
                  </h3>
                  <p className="text-stone-400 text-xs font-mono mb-6">
                    Congratulations! These active assets have been awarded to your camp register:
                  </p>

                  {/* Render drawn cards list with nice layout */}
                  <div className="flex flex-wrap items-center justify-center gap-6 my-6 min-h-[220px]">
                    {openedPack.drawnCards.map((c, idx) => {
                      return (
                        <motion.div
                          key={idx}
                          initial={{ scale: 0, rotate: -25, opacity: 0 }}
                          animate={{ scale: 1, rotate: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.25, type: "spring", stiffness: 90 }}
                          className="flex flex-col items-center"
                        >
                          {c.type === 'scout' ? (
                            <div className="flex flex-col items-center">
                              <span className="text-[9px] font-mono font-bold text-green-300 bg-[#162a16] px-2 py-0.5 rounded-full border border-green-800/60 uppercase tracking-wider mb-2">
                                🌲 Scout Card Draw
                              </span>
                              <ScoutCardView card={c.data} showXp={true} isLightMode={isLightMode} />
                              {c.data.specialty_bonus && (
                                <span className="text-[9px] font-mono italic text-amber-300 mt-2 bg-stone-900/90 text-center max-w-[124px] px-1.5 py-0.5 rounded border border-[#3d4d3d]">
                                  {c.data.specialty_bonus}
                                </span>
                              )}
                            </div>
                          ) : (
                            <div className="flex flex-col items-center">
                              <span className="text-[9px] font-mono font-bold text-amber-300 bg-[#352516] px-2 py-0.5 rounded-full border border-amber-800 uppercase tracking-wider mb-2">
                                🎒 Backpack Item Draw
                              </span>
                              <ActionCardView effect={c.data} showUseButton={false} isLightMode={isLightMode} />
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="mt-8 border-t border-[#3d4d3d]/30 pt-4 flex flex-col items-center">
                    <button
                      onClick={handleClaimOpenedPackCards}
                      className="py-3 px-8 font-mono text-xs font-black bg-[#ffd984] text-slate-950 hover:bg-[#a07409] rounded-xl border-2 border-stone-100 shadow-md uppercase tracking-widest cursor-pointer hover:scale-105 duration-75"
                    >
                      💼 OK, CLAIM AND DISPATCH ASSETS
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>



      {/* SCOUT BOOK / STUDY HANDBOOK OVERLAY */}
      <AnimatePresence>
        {scoutBookOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-[#fcfaf2] border-[4px] sm:border-[8px] md:border-[12px] border-[#5d4037] text-stone-900 rounded-2xl sm:rounded-3xl w-full max-w-3xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row min-h-[500px]"
            >
              {/* Spine Accent */}
              <div className="absolute top-0 bottom-0 left-1/2 w-1.5 bg-[#4a3229]/30 hidden md:block" />
              <div className="absolute top-0 bottom-0 left-0 width-4 bg-[#7d5244] pointer-events-none" />

              {/* HANDBOOK SIDEBAR (TABLE OF CONTENTS) */}
              <div className="w-full md:w-52 bg-[#f0ebd9] border-b md:border-b-0 md:border-r border-[#5d4037]/20 p-5 flex flex-col justify-between">
                <div>
                  <div className="text-center pb-4 mb-4 border-b border-[#5d4037]/20">
                    <span className="text-4xl">⚜️</span>
                    <h3 className="font-serif font-black text-xs uppercase tracking-wider text-[#5d4037] mt-1">
                      Scout Handbook
                    </h3>
                    <p className="text-[8px] font-mono text-stone-500 uppercase tracking-widest mt-0.5">
                      Expedition Field Guide
                    </p>
                  </div>

                  <nav className="space-y-1.5">
                    {[
                      { idx: 0, label: "📔 Field Guide Index", emoji: "📌" },
                      { idx: 1, label: "Ranks, Camping & LNT", emoji: "⛺" },
                      { idx: 2, label: "Knots, Ropes & Tools", emoji: "🪢" },
                      { idx: 3, label: "First Aid & Fitness", emoji: "❤️" },
                      { idx: 4, label: "High Adventure & MBs", emoji: "🏔️" },
                      { idx: 5, label: "Citizenship in Society", emoji: "🤝" },
                      { idx: 6, label: "🤖 AI Scoutmaster", emoji: "🎓" },
                    ].map((pg) => (
                      <button
                        key={pg.idx}
                        type="button"
                        onClick={() => {
                          setScoutBookPage(pg.idx);
                          playSound('coin');
                        }}
                        className={`w-full text-left py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                          scoutBookPage === pg.idx
                            ? 'bg-[#5d4037] text-[#fcfaf2] border-none'
                            : 'hover:bg-[#e7e1cb] text-stone-700 bg-transparent border-none cursor-pointer'
                        }`}
                      >
                        <span>{pg.emoji}</span>
                        <span>{pg.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="pt-4 border-t border-[#5d4037]/10 text-center">
                  <span className="text-[8.5px] font-mono text-stone-500 uppercase">
                    BSA Study Reference v2.6
                  </span>
                </div>
              </div>

              {/* HANDBOOK MAIN PAGE CONTAINER */}
              <div className="flex-grow p-3 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[600px] bg-[#fbfaf5]">
                {/* Close Button top-right */}
                <button
                  type="button"
                  onClick={() => {
                    setScoutBookOpen(false);
                    playSound('heal');
                  }}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold flex items-center justify-center cursor-pointer transition-all border border-stone-300"
                  title="Close Handbook"
                >
                  ✕
                </button>

                {/* ACTIVE PAGE CONTENTS */}
                <div className="flex-grow mb-6">
                  {scoutBookPage === 0 && (
                    <div className="space-y-4">
                      <div className="text-center py-4">
                        <span className="text-5xl">🧭</span>
                        <h2 className="text-2xl font-serif font-black text-[#5d4037] mt-2">Welcome to your Outdoor Field Guide!</h2>
                        <p className="text-xs italic text-stone-500 max-w-sm mx-auto mt-1">
                          "Be Prepared." This guide contains the dynamic knowledge needed to conquer intermediate trial sentinel obstacles and correct trivia puzzles.
                        </p>
                      </div>

                      <div className="bg-[#f0ebd9]/60 p-4 rounded-xl border border-[#5d4037]/10">
                        <h4 className="text-xs font-mono font-bold uppercase text-[#5d4037] mb-2">🧭 Trivia Survival Strategy:</h4>
                        <ul className="space-y-1.5 text-xs text-stone-700 list-disc list-inside">
                          <li>Review <strong>Camping Rules & LNT ethics</strong> to device a quick campsite layout.</li>
                          <li>Master <strong>Knots & Lashings</strong> to answer knot tests, increasing your KNOW stats.</li>
                          <li>Read <strong>Emergency First Aid</strong> to handle heat emergencies and bleeding checks immediately.</li>
                          <li>Memorize crucial <strong>High Adventure Bases</strong> trivia to answer high-difficulty questions and claim advanced badges.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {scoutBookPage === 1 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-serif font-black text-[#5d4037] border-b border-[#5d4037]/15 pb-1 flex items-center gap-1.5">
                        ⛺ Camping, Hiking & Leave No Trace Ethics
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Scouts carry a shared duty to guard and care for the environments they traverse. The <strong>Outdoor Code</strong> and the seven principles of <strong>Leave No Trace (LNT)</strong> are our core law:
                      </p>

                      <div className="space-y-2.5">
                        <div className="bg-[#eef3ee] p-3 rounded-lg border border-emerald-205 text-xs text-stone-700">
                          <strong className="text-emerald-800">1. Plan Ahead and Prepare:</strong> Understand trail regulations, check local weather, pack essential maps & rain gear, and travel in small groups to limit path impact.
                        </div>
                        <div className="bg-[#fcfcf0] p-3 rounded-lg border border-yellow-250 text-xs text-[#5d4037]">
                          <strong className="text-[#5c4033]">2. Travel & Camp on Durable Surfaces:</strong> Stay strictly on marked trails. Avoid cutting switchbacks which causes erosion problems. Setup camp at least <strong>200 feet</strong> back from fresh lakes or riverways to safeguard shoreline habitats.
                        </div>
                        <div className="bg-[#eef3ee] p-3 rounded-lg border border-emerald-205 text-xs text-stone-700">
                          <strong className="text-emerald-800">3. Dispose of Waste Properly (Pack It In, Pack It Out):</strong> Carry out all food bags, trash, and litter. Bury human waste in catholes dug <strong>6 to 8 inches deep</strong>, and located at least 200 feet from camp streams.
                        </div>
                        <div className="bg-[#fcfcf0] p-3 rounded-lg border border-yellow-250 text-xs text-[#5d4037]">
                          <strong className="text-[#5d4037]">4. Minimize Campfire Impacts:</strong> Use light portable camp stoves instead of open fire pits. If building a fire, use existing fire rings. Burn wood to complete white ash, then douse with water completely.
                        </div>
                      </div>
                    </div>
                  )}

                  {scoutBookPage === 2 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-serif font-black text-[#5d4037] border-b border-[#5d4037]/15 pb-1 flex items-center gap-1.5">
                        🪢 Pioneer Knots & Ropes Masterclass
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Knowing which knot to apply is critical to safety on the trail, pioneering structural setups, and secure camp structures:
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                        <div className="bg-[#f0ebd9]/40 p-3 rounded-lg border border-[#5d4037]/20 text-xs text-stone-750">
                          <h4 className="font-bold text-[#5d4037] flex items-center gap-1">🪢 Square Knot</h4>
                          <p className="text-[11px] leading-tight text-stone-600 mt-1">
                            The simple "joining knot." Ideal for tying packages, bandaging slings, and joining two ropes of equal diameter. <em>Mnemonic rule:</em> Right over Left and under, Left over Right and under!
                          </p>
                        </div>

                        <div className="bg-[#f0ebd9]/40 p-3 rounded-lg border border-[#5d4037]/20 text-xs text-stone-750">
                          <h4 className="font-bold text-[#5d4037] flex items-center gap-1">🪢 Taut-Line Hitch</h4>
                          <p className="text-[11px] leading-tight text-stone-600 mt-1">
                            An adjustable loop knot for ropes under tension. Excellent for securing and tightening tent guidelines and adjusting tarp ropes. It slides easily but locks firmly under tension!
                          </p>
                        </div>

                        <div className="bg-[#f0ebd9]/40 p-3 rounded-lg border border-[#5d4037]/20 text-xs text-stone-750">
                          <h4 className="font-bold text-[#5d4037] flex items-center gap-1">🪢 Bowline ("King of Knots")</h4>
                          <p className="text-[11px] leading-tight text-stone-600 mt-1">
                            Creates a secure, non-slip loop at the end of a line. Often used for mountain rescue rigging, hoisting heavy gears, and securing boats. <em>The rabbit sequence:</em> Rabbit comes out of the hole, runs around the tree, and jumps back into the hole!
                          </p>
                        </div>

                        <div className="bg-[#f0ebd9]/40 p-3 rounded-lg border border-[#5d4037]/20 text-xs text-stone-750">
                          <h4 className="font-bold text-[#5d4037] flex items-center gap-1">🪢 Clove Hitch</h4>
                          <p className="text-[11px] leading-tight text-stone-600 mt-1">
                            The standard binding hitch. Perfect for starting and ending almost all pioneering lashings (like square or diagonal lashing) on wooden spars. Simple to untie, even after a heavy load!
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {scoutBookPage === 3 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-serif font-black text-[#5d4037] border-b border-[#5d4037]/15 pb-1 flex items-center gap-1.5">
                        ❤️ Emergency First Aid Essentials
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        Knowing how to respond during high adventure emergencies keeps medical situations from escalating on the trail:
                      </p>

                      <div className="space-y-3">
                        <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                          <h4 className="font-bold text-red-900 text-xs uppercase tracking-tight">🚨 The 4 "Hurried Cases" (Immediate Action):</h4>
                          <ol className="list-decimal list-inside text-[11px] text-stone-700 mt-1 space-y-1">
                            <li><strong>Stop Severe Bleeding:</strong> Apply immediate, direct pressure over the source using clean dressings.</li>
                            <li><strong>Clear Blocked Airway (Choking):</strong> Perform abdominal thrusts (Heimlich Maneuver) if victim is unable to speak or breathe.</li>
                            <li><strong>Rescue Breathing / CPR:</strong> Issue breaths and automated chest compressions if heartbeat or breathing stops.</li>
                            <li><strong>Treat Poisoning:</strong> Identify ingested toxicity, call Poison Control directly, and follow fast emergency instructions.</li>
                          </ol>
                        </div>

                        <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                          <h4 className="font-bold text-amber-900 text-xs uppercase tracking-tight">☀️ Heat Exhaustion vs. Heat Stroke:</h4>
                          <p className="text-[11px] text-stone-700 mt-1 leading-normal">
                            • <strong>Heat Exhaustion (Milder):</strong> Pale skin, heavy sweating, nausea, pale body chills, and dizziness. <em>Action:</em> Move victim to shade, apply cool wet cloths, and sip cool water.
                          </p>
                          <p className="text-[11px] text-stone-700 mt-1 leading-normal">
                            • <strong>Heat Stroke (LIFE THREATENING):</strong> Red, hot, completely dry skin (sweating has shut down), rapid pulse, and confusion. <em>Action:</em> Call 911 immediately! Immerse or douse the body with cold water or ice bags to reduce core temperature immediately.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {scoutBookPage === 4 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-serif font-black text-[#5d4037] border-b border-[#5d4037]/15 pb-1 flex items-center gap-1.5">
                        🏔️ BSA High Adventure National Bases
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        These four legendary wilderness bases represent the absolute pinnacle of high-intensity scouting adventure programs:
                      </p>

                      <div className="space-y-3">
                        <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-250 text-xs">
                          <h4 className="font-bold text-emerald-950">🏔️ Philmont Scout Ranch (Cimarron, New Mexico)</h4>
                          <p className="text-[11px] text-stone-700 mt-0.5">
                            Spanning over 140,000 rugged acres in the Sangre de Cristo Mountains of the Rockies. Famously known for mountain wilderness trekking, packing burros, rock climbing, and summiting Mount Baldy (elevation <strong>12,441 feet</strong>).
                          </p>
                        </div>

                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-250 text-xs">
                          <h4 className="font-bold text-blue-950">⛵ Florida National High Adventure Sea Base (Florida Keys)</h4>
                          <p className="text-[11px] text-stone-700 mt-0.5">
                            BSA's premier ocean water program centered in Islamorada, FL. Renowned for multi-day blue-water sailing charters, scuba certification courses, open-ocean keys kayaking, coral reef exploration, and deep-sea eco-conservation.
                          </p>
                        </div>

                        <div className="bg-teal-50 p-3 rounded-lg border border-teal-200 text-xs">
                          <h4 className="font-bold text-teal-900">🚣 Northern Tier Wilderness Canoe Base (Ely, Minnesota / Ontario)</h4>
                          <p className="text-[11px] text-stone-700 mt-0.5">
                            The oldest High Adventure base. Specializes in extensive wilderness canoe portaging trips across the pristine Boundary Waters Canoe Area and Canada, plus extreme cold winter camping and cabin dogsledding.
                          </p>
                        </div>

                        <div className="bg-[#fcf7ee] p-3 rounded-lg border border-yellow-300 text-xs">
                          <h4 className="font-bold text-amber-900">⚡ Summit Bechtel Reserve (West Virginia)</h4>
                          <p className="text-[11px] text-stone-700 mt-0.5">
                            Home of the National Scout Jamboree and world-class actions sports. Adjacent to the New River Gorge, offering white-water rafting, long canopy canopy ziplining trails, massive BMX tracks, skateboarding, and advanced leadership academies.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {scoutBookPage === 5 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 border-b border-[#5d4037]/15 pb-1">
                        <span className="text-2xl">🤝</span>
                        <h3 className="text-lg font-serif font-black text-[#5d4037]">
                          Citizenship in Society Merit Badge (Eagle Required)
                        </h3>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        This merit badge guides Scouts to foster a culture of inclusion, diversity, ethical leadership, and a sense of shared belonging in our troops, schools, and communities. Here is the official checklist of core lessons:
                      </p>

                      <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                        <div className="bg-[#fcfefc] p-2.5 rounded-lg border border-emerald-100 text-xs text-stone-700">
                          <strong className="text-emerald-800">Req 1: Key Ethical Definitions:</strong>
                          <ul className="list-disc list-inside mt-1 pl-1 space-y-0.5 text-[11px] text-stone-600">
                            <li><strong>Identity:</strong> The combination of characteristics, experiences, and backgrounds that make you who you are.</li>
                            <li><strong>Inclusion:</strong> Actively welcoming, respecting, and valuing everyone so they can fully contribute.</li>
                            <li><strong>Diversity:</strong> The presence and celebrating of differences (race, age, abilities, backgrounds).</li>
                            <li><strong>Equity vs. Equality:</strong> Equality is treating everyone the exact same; Equity is tailoring support so everyone has equivalent opportunities to succeed.</li>
                            <li><strong>Upstander:</strong> A person who speaks out or acts to support someone being excluded or mistreated.</li>
                          </ul>
                        </div>

                        <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-xs text-stone-700">
                          <strong className="text-amber-800">Req 2 & 4: Compassion & Lived Experiences:</strong>
                          <p className="text-[11px] text-stone-600 mt-1">
                            Scouts study their own backgrounds and interview individuals of other cultural or distinct lived backgrounds to build deep, respectful understanding of other viewpoints. Empathy bridges divides!
                          </p>
                        </div>

                        <div className="bg-blue-50 p-2.5 rounded-lg border border-blue-200 text-xs text-stone-700">
                          <strong className="text-blue-800">Req 3: Historical Underrepresented Leaders:</strong>
                          <p className="text-[11px] text-stone-600 mt-1">
                            Research inclusive ethical leaders who fought for civil rights against great adversity. Pioneers like <strong>Dr. Martin Luther King Jr.</strong>, <strong>Rosa Parks</strong>, <strong>César Chávez</strong>, and <strong>Wilma Mankiller</strong> inspire scouts to use their voices for active inclusion.
                          </p>
                        </div>

                        <div className="bg-[#fdfcf7] p-2.5 rounded-lg border border-[#5d4037]/20 text-xs text-stone-700">
                          <strong className="text-[#5d4037]">Req 6: The Barrier Analogy (Equity):</strong>
                          <p className="text-[11px] text-stone-600 mt-1">
                            Think of spectators watching a game behind a tall fence. <em>Equality</em> gives everyone a 1-foot box to stand on, but the shortest spectator still can't see. <em>Equity</em> gives blocks of different heights, ensuring every single person gets the proper elevation to enjoy the game.
                          </p>
                        </div>

                        <div className="bg-red-50 p-2.5 rounded-lg border border-red-200 text-xs text-stone-700">
                          <strong className="text-red-800">Req 7: Bystander to Upstander Transition:</strong>
                          <p className="text-[11px] text-stone-600 mt-1">
                            A bystander sits silently while someone is bullied or ignored. An <strong>Upstander</strong> intervenes safely, redirects conversations constructively, reports misconduct, and checks-in with the impacted person to ensure they feel safe and valued.
                          </p>
                        </div>

                        <div className="bg-[#4d3a31]/5 p-2.5 rounded-lg border border-indigo-250 text-xs text-stone-700">
                          <strong className="text-indigo-800">Req 8: Inclusive Professional Careers:</strong>
                          <p className="text-[11px] text-stone-600 mt-1">
                            DEI principles exist in all professional spheres. Careers dedicated directly to this including <strong>Chief Diversity Officers (CDO)</strong>, <strong>Human Resources leaders</strong>, and <strong>Civil Rights Attorneys</strong> who guarantee equal access and fair treatment for employees of all kinds.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {scoutBookPage === 6 && (
                    <div className="flex flex-col h-[400px] md:h-[450px]">
                      {/* Inner Header */}
                      <div className="border-b border-[#5d4037]/15 pb-2 mb-3 flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-serif font-black text-[#5d4037] flex items-center gap-1.5 uppercase tracking-wide">
                            🤖 Scoutmaster Sentry AI Scoutmaster
                          </h3>
                          <p className="text-[10px] font-mono text-stone-500 uppercase">
                            Personal AI Merit Badge & Skill Guide
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleResetTutorChat}
                          className="px-2 py-1 text-[9px] font-mono font-bold bg-[#8c6b53] hover:bg-[#5d4037] text-white rounded cursor-pointer border-none shadow-sm uppercase tracking-wider"
                          title="Clear conversation history and start fresh"
                        >
                          🔄 Reset Chat
                        </button>
                      </div>

                      {/* Chat messages viewport */}
                      <div className="flex-grow overflow-y-auto pr-1 space-y-3 mb-3 bg-[#ede6d4]/40 p-3 rounded-xl border border-[#5d4037]/10 flex flex-col">
                        {tutorMessages.map((msg, index) => (
                          <div
                            key={index}
                            className={`flex flex-col max-w-[85%] ${
                              msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'
                            }`}
                          >
                            <span className="text-[9px] font-mono font-bold text-stone-505 mb-0.5">
                              {msg.role === 'user' ? '👤 YOU' : '⚜️ SENTRY SCOUTMASTER'}
                            </span>
                            <div
                              className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-sm border ${
                                msg.role === 'user'
                                  ? 'bg-[#5d4037] text-[#fcfaf2] rounded-tr-none border-[#4e362e]'
                                  : 'bg-[#fdfcf7] text-stone-800 rounded-tl-none border-[#e8dfc7]'
                              }`}
                            >
                              {msg.content}
                            </div>
                          </div>
                        ))}
                        {isTutorLoading && (
                          <div className="self-start flex flex-col items-start max-w-[85%]">
                            <span className="text-[9px] font-mono font-bold text-stone-505 mb-0.5">
                              ⚜️ SENTRY SCOUTMASTER
                            </span>
                            <div className="p-3 bg-[#fdfcf7]/60 text-stone-500 rounded-2xl text-xs rounded-tl-none border border-dashed border-[#e8dfc7] flex items-center gap-2">
                              <span className="animate-pulse">Thinking and preparing educational guide...</span>
                            </div>
                          </div>
                        )}
                        {tutorError && (
                          <div className="bg-red-50 text-red-800 text-xs p-3 rounded-lg border border-red-200 mt-2">
                            <strong>⚠️ Chat Error:</strong> {tutorError}
                          </div>
                        )}
                      </div>

                      {/* Input form */}
                      <form onSubmit={handleSendTutorMessage} className="flex gap-2">
                        <input
                          type="text"
                          value={tutorInput}
                          onChange={(e) => setTutorInput(e.target.value)}
                          placeholder="Ask about Knots, First Aid, Citizenship, Camping..."
                          className="flex-grow bg-[#fdfcf7] border-2 border-[#5d4037]/20 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-[#5d4037] placeholder-stone-400 font-mono"
                          disabled={isTutorLoading}
                        />
                        <button
                          type="submit"
                          disabled={isTutorLoading || !tutorInput.trim()}
                          className={`px-4 py-2 text-xs font-mono font-bold bg-[#5d4037] text-[#fcfaf2] rounded-xl hover:bg-[#422e27] transition-all cursor-pointer border-none shadow-sm flex items-center gap-1.5 uppercase ${
                            (isTutorLoading || !tutorInput.trim()) ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          Send ➔
                        </button>
                      </form>
                    </div>
                  )}
                  {renderScoutBookQuizMaster(scoutBookPage)}
                </div>

                {/* Home/Cover Navigation button */}
                <div className="flex justify-between items-center border-t border-[#5d4037]/10 pt-4 text-xs font-mono">
                  {scoutBookPage > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setScoutBookPage(scoutBookPage - 1);
                        playSound('coin');
                      }}
                      className="text-[#5d4037] hover:underline cursor-pointer bg-transparent border-none font-bold"
                    >
                      ← Previous Chapter
                    </button>
                  ) : (
                    <span className="text-stone-400 font-bold">First Chapter</span>
                  )}

                  {scoutBookPage < 6 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setScoutBookPage(scoutBookPage + 1);
                        playSound('coin');
                      }}
                      className="text-[#5d4037] hover:underline cursor-pointer font-bold bg-transparent border-none"
                    >
                      Next Chapter →
                    </button>
                  ) : (
                    <span className="text-stone-400 font-bold">End of Field Guide</span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BASE ACTION MINIGAME PLAYGROUND MODAL */}
      <AnimatePresence>
        {baseChallengeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-2xl"
            >
              <ActionMinigames
                mapType={mapType}
                userMorale={userMorale}
                setUserMorale={setUserMorale}
                meritBadges={meritBadges}
                setMeritBadges={setMeritBadges}
                playerPatrol={playerPatrol}
                setPlayerPatrol={setPlayerPatrol}
                isLightMode={isLightMode}
                onClose={() => setBaseChallengeOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5-SECOND EXPEDITION PUBLISHING COUNTDOWN MODAL */}
      <AnimatePresence>
        {isPublishing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-950 z-[100] flex flex-col items-center justify-center p-4 overflow-hidden"
          >
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="bg-stone-900 border border-emerald-500/20 p-6 sm:p-10 rounded-2xl shadow-3xl max-w-md w-full text-center relative overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mx-auto text-4xl mb-6 animate-spin">
                ⚜️
              </div>
              
              <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest block mb-1">
                BOY SCOUTS OF AMERICA
              </span>
              
              <h3 className="text-xl font-serif font-black text-stone-100 uppercase tracking-wider">
                Publishing Adventure Log
              </h3>
              
              <p className="text-xs text-stone-400 mt-1 mb-6">
                Please wait while we verify requirements, merit badges, and sign the official scroll.
              </p>

              {/* Progress Value indicator */}
              <div className="my-5 bg-stone-950 border border-stone-850 py-3 rounded-xl">
                <span className="text-3xl font-mono font-extrabold text-[#ffd984]">
                  {Math.round(publishProgress)}%
                </span>
                <p className="text-[9px] font-mono text-stone-500 uppercase tracking-widest mt-0.5">
                  Publishing Progress
                </p>
              </div>

              {/* Progress bar line */}
              <div className="w-full bg-stone-950 rounded-full h-3 border border-emerald-950 p-0.5 overflow-hidden shadow-inner mb-5">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-600 via-yellow-500 to-amber-500 rounded-full transition-all duration-75 animate-pulse"
                  style={{ width: `${publishProgress}%` }}
                />
              </div>

              {/* Step text */}
              <p className="text-xs font-mono text-[#e3dec9] bg-stone-950/60 border border-emerald-950/40 py-2.5 px-3 rounded-lg min-h-[44px] flex items-center justify-center mb-5 animate-pulse">
                {publishStep}
              </p>

              {/* Instant bypass speed button */}
              <button
                type="button"
                onClick={skipPublishing}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-700 hover:from-emerald-700 hover:to-emerald-600 border border-emerald-600 text-[#e3dec9] text-xs font-mono font-black uppercase tracking-wider transition-all select-none cursor-pointer shadow-md"
              >
                ⚡ INSTANTLY LAUNCH CERTIFICATE NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OFFICIAL ADVANCEMENT CERTIFICATE / EXPORT DIPLOMA MODAL */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-950/85 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, rotate: -0.5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.95, rotate: -0.5 }}
              className="w-full max-w-3xl my-8"
            >
              {/* Main Certificate Sheet */}
              <div id="bsa-adventure-certificate" className="bg-[#fdfaf2] text-stone-900 p-6 sm:p-12 rounded-2xl shadow-2xl border-8 border-double border-[#855e37] relative overflow-hidden select-text text-center">
                
                {/* Vintage Corner Brackets */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-[#855e37]/40 pointer-events-none" />
                <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-[#855e37]/40 pointer-events-none" />
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-[#855e37]/40 pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-[#855e37]/40 pointer-events-none" />

                {/* Subtle Background Watermark */}
                <div className="absolute inset-0 opacity-[0.03] flex items-center justify-center pointer-events-none">
                  <span className="text-[250px] select-none">⚜️</span>
                </div>

                {/* Top Headers */}
                <div className="mb-6 relative">
                  <div className="text-2xl sm:text-3xl font-serif font-black tracking-widest text-[#5d4037] flex items-center justify-center gap-3">
                    <span>⚜️</span> BOY SCOUTS OF AMERICA <span>⚜️</span>
                  </div>
                  <div className="h-[2px] bg-gradient-to-r from-[#855e37]/10 via-[#855e37] to-[#855e37]/10 w-3/4 mx-auto my-2" />
                  <span className="text-[10px] font-mono tracking-[0.25em] font-extrabold text-stone-500 uppercase block">
                    NATIONAL COUNCIL ADVANCEMENT REGISTRY
                  </span>
                </div>

                {/* Award Title Header */}
                <div className="my-8">
                  <span className="text-xs font-serif font-extrabold italic text-[#855e37]/85 uppercase tracking-widest">
                    This prestigious scroll of achievement certifies that
                  </span>
                  
                  {/* Name of Candidate */}
                  <h2 className="text-2xl sm:text-4xl font-serif font-bold text-stone-950 border-b-2 border-stone-300 w-fit mx-auto px-6 py-2 tracking-wide uppercase mt-2 select-all">
                    {playerPatrol.length > 0 ? "ROGER KRONE & THE TOWER PATROL" : "ROGER KRONE (CHIEF SCOUT EXECUTIVE)"}
                  </h2>
                </div>

                {/* Body Citation */}
                <p className="max-w-xl mx-auto text-xs sm:text-sm font-sans leading-relaxed text-stone-700 italic">
                  "Has successfully traversed the wilderness paths, conquered hazardous territory trails, answered rigorous BSA Scouting core curriculum trivia, demonstrated proper timber knots, and maintained peak campfire morale, achieving elite status in clinical survival and leadership."
                </p>

                {/* Large Title badge achieved */}
                <div className="my-8 bg-[#855e37]/5 border-2 border-dashed border-[#855e37]/30 p-4 rounded-xl max-w-md mx-auto relative">
                  <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest block mb-1">
                    Honorary Certificate Gained
                  </span>
                  <h3 className="text-lg sm:text-2xl font-serif font-black text-[#855e37] tracking-wider uppercase select-all">
                    EAGLE ADVANCEMENT CHAMPION
                  </h3>
                  <div className="absolute top-1/2 -translate-y-1/2 right-4 text-3xl opacity-30">
                    🦅
                  </div>
                </div>

                {/* Details grid stat breakdown to make it feel deeply customized */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-stone-100/85 border border-[#855e37]/10 p-3.5 rounded-xl text-left font-mono text-[10px] text-stone-600 max-w-2xl mx-auto my-8">
                  <div>
                    <span className="text-[9px] text-[#855e37] block uppercase font-bold">Active Trek Base</span>
                    <span className="font-bold text-stone-950 uppercase block mt-1">
                      {mapType === 'classic' ? '🏕️ Camporee' :
                       mapType === 'philmont' ? '🏔️ Philmont' :
                       mapType === 'seabase' ? '⛵ Sea Base' :
                       mapType === 'northern_tier' ? '🚣 Nor. Tier' : '⚡ Summit'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#855e37] block uppercase font-bold">Floor Altitude</span>
                    <span className="font-bold text-stone-950 block mt-1">
                      🏡 Level {currentFloor} / 100
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#855e37] block uppercase font-bold">Earned Merit Coins</span>
                    <span className="font-bold text-stone-950 block mt-1">
                      🪙 {meritBadges} Coins
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#855e37] block uppercase font-bold">Trained Patrol Size</span>
                    <span className="font-bold text-stone-950 block mt-1">
                      👥 {playerPatrol.length || 1} Active Scouts
                    </span>
                  </div>
                </div>

                {/* Signatures & Seal section */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-12 px-4">
                  {/* Left Signature */}
                  <div className="text-center w-36">
                    <p className="font-serif italic text-emerald-800 font-medium text-lg leading-none select-none">
                      Scoutmaster Sentry
                    </p>
                    <div className="h-[1px] bg-stone-400 w-full my-1.5" />
                    <span className="text-[8px] font-mono text-stone-500 uppercase tracking-widest block">
                      SCOUTMASTER SENTRY
                    </span>
                  </div>

                  {/* Gold Seal Graphic */}
                  <div className="w-20 h-20 rounded-full bg-amber-400 border-[3px] border-amber-600 shadow-xl flex items-center justify-center flex-col select-none relative animate-[pulse_3s_infinite]">
                    <div className="absolute inset-1 rounded-full border border-dashed border-amber-700 flex items-center justify-center flex-col text-[#855e37]">
                      <span className="text-base font-bold">⚜️</span>
                      <span className="text-[6px] font-mono font-extrabold tracking-tighter">BSA OFFICIAL</span>
                      <span className="text-[5px] font-mono font-extrabold">2026</span>
                    </div>
                  </div>

                  {/* Right Signature */}
                  <div className="text-center w-36">
                    <p className="font-serif italic text-blue-800 font-medium text-lg leading-none select-none">
                      Roger Krone
                    </p>
                    <div className="h-[1px] bg-stone-400 w-full my-1.5" />
                    <span className="text-[8px] font-mono text-stone-500 uppercase tracking-widest block">
                      CHIEF SCOUT EXECUTIVE
                    </span>
                  </div>
                </div>

              </div>

              {/* Outside buttons to print or close */}
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    playSound('coin');
                    window.print();
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all select-none cursor-pointer shadow-lg border border-amber-400"
                >
                  🖨️ PDF PRINT CERTIFICATE
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound('heal');
                    setShowCertificate(false);
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-[#e3dec9] border border-stone-700 font-mono font-bold text-xs uppercase tracking-wider transition-all select-none cursor-pointer shadow-md"
                >
                  🚪 RETURN TO TRAILS
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
