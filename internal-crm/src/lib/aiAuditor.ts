export interface AuditResult {
  score: number;
  badge: 'safe' | 'moderate' | 'audacious';
  feedback: string;
  color: string;
  warTactic: string;
  tacticDescription: string;
}

// Added VAGUE_KEYWORDS to catch small, non-strategic goals
const VAGUE_KEYWORDS = [
  'improve', 'better', 'skills', 'communication', 'soft skills', 
  'confidence', 'happy', 'trying', 'maybe', 'help', 'learn'
];

const SAFE_KEYWORDS = [
  'small', 'minor', 'slight', 'modest', 'little', 'incremental',
  '5%', '10%', '15%', 'raise', 'promotion', 'local', 'team lead'
];

const AUDACIOUS_KEYWORDS = [
  'global', 'ceo', 'board', 'president', 'revolutionary',
  'million', 'billion', 'international', 'world', 'industry', 'empire',
  'executive', 'c-suite', 'founding', 'unicorn', '10x', '100x'
];

const MODERATE_KEYWORDS = [
  'director', 'manager', 'regional', 'vp', 'senior', 'department',
  '25%', '50%', 'double', 'expand', 'grow', 'develop'
];

const POWER_VERBS = [
  'command', 'dominate', 'conquer', 'transform', 'revolutionize',
  'lead', 'pioneer', 'architect', 'build', 'create', 'establish',
  'launch', 'scale', 'accelerate', 'disrupt', 'innovate'
];

export function auditBHAG(bhag: string): AuditResult {
  const lowerBhag = bhag.toLowerCase();

  let vagueCount = 0;
  let safeCount = 0;
  let audaciousCount = 0;
  let moderateCount = 0;
  let powerVerbCount = 0;

  // Check for vague/soft skill keywords
  VAGUE_KEYWORDS.forEach(keyword => {
    if (lowerBhag.includes(keyword)) vagueCount++;
  });

  SAFE_KEYWORDS.forEach(keyword => {
    if (lowerBhag.includes(keyword)) safeCount++;
  });

  AUDACIOUS_KEYWORDS.forEach(keyword => {
    if (lowerBhag.includes(keyword)) audaciousCount++;
  });

  MODERATE_KEYWORDS.forEach(keyword => {
    if (lowerBhag.includes(keyword)) moderateCount++;
  });

  POWER_VERBS.forEach(verb => {
    if (lowerBhag.includes(verb)) powerVerbCount++;
  });

  const words = bhag.split(/\s+/).filter(w => w.length > 0);
  const goalLength = words.length;
  const hasSpecifics = /\d+/.test(bhag);

  let baseScore = 5;

  // Logic Change: If it contains Vague keywords or is very short, start much lower
  if (vagueCount > 0 || goalLength < 6) {
    baseScore = 2; 
  } else if (audaciousCount > 0) {
    baseScore = 7 + Math.min(audaciousCount, 3);
  } else if (moderateCount > 0) {
    baseScore = 5 + Math.min(moderateCount, 2);
  } else if (safeCount > 0) {
    baseScore = 3 + Math.min(safeCount, 1);
  }

  // Bonus for Power Verbs
  baseScore += Math.min(powerVerbCount * 1.5, 3);

  // Bonus for details and specifics
  if (goalLength > 15) baseScore += 1;
  if (hasSpecifics) baseScore += 1.5;

  // STRIKE: If it's a "soft goal" without a power verb or specific metric, hard cap it at 3
  if (vagueCount > 0 && powerVerbCount === 0 && !hasSpecifics) {
    baseScore = Math.min(baseScore, 3);
  }

  const score = Math.max(1, Math.min(10, baseScore));

  let badge: 'safe' | 'moderate' | 'audacious';
  let feedback: string;
  let color: string;
  let warTactic: string;
  let tacticDescription: string;

  if (score <= 4) {
    badge = 'safe';
    color = '#EF4444';
    feedback = '⚠️ THINKING SMALL - This goal lacks the scale required for a breakthrough. It resembles a task rather than a strategic B-HAG.';
    warTactic = 'The Expansion Tactic';
    tacticDescription = '10X THE NUMBERS: Transform this incremental task into a major milestone. If aiming for "better communication," pivot to "Commanding global stages as a keynote leader." Force a 10x scale change.';
  } else if (score <= 7) {
    badge = 'moderate';
    color = '#F59E0B';
    feedback = '⚡ MODERATE AMBITION - This is a solid professional target, but it lacks the "Audacious" element. Push for a global or industry-level impact.';
    warTactic = 'The Network Leverage Tactic';
    tacticDescription = 'IDENTIFY 3 BOARD-LEVEL MENTORS: Accelerate this goal by connecting with leaders already at the target level. Move from "Manager" thinking to "Executive" networking.';
  } else {
    badge = 'audacious';
    color = '#D4AF37';
    feedback = '🏆 AUDACIOUS GOAL - Exceptional breakthrough thinking. This goal has the magnitude and clarity to redefine your career trajectory.';
    warTactic = 'The C-Suite Warfare Tactic';
    tacticDescription = 'GLOBAL EXECUTIVE ROADMAP: Construct a 36-month blueprint for the C-suite. Execute with a personal board of advisors and focus on global-scale industry disruption.';
  }

  return { score, badge, feedback, color, warTactic, tacticDescription };
}