import {
  SiPython,
  SiJavascript,
  SiDjango,
  SiReact,
  SiHtml5,
  SiMysql,
  SiSqlite,
  SiFirebase,
  SiGit,
  SiGithub,
  SiLeetcode,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import {
  Database,
  Code2,
  Blocks,
  GitBranch,
  Lightbulb,
  ShieldCheck,
  RefreshCw,
  Bug,
  Layers,
  Webhook,
  Table2,
  ClipboardCheck,
  GraduationCap,
  Calendar,
  Award,
  Terminal,
  Sparkles,
  BrainCircuit,
  Compass,
  Presentation,
  TrendingUp,
  Users,
  Cpu,
  Globe,
  Wrench,
} from 'lucide-react';

export function TechIcon({ name, size = 16 }) {
  switch (name) {
    case 'python':
      return <SiPython size={size} style={{ color: '#3776ab' }} aria-hidden="true" />;
    case 'sql':
      return <Database size={size} style={{ color: '#38bdf8' }} aria-hidden="true" />;
    case 'javascript':
      return <SiJavascript size={size} style={{ color: '#f7df1e' }} aria-hidden="true" />;
    case 'django':
      return <SiDjango size={size} style={{ color: '#44b78b' }} aria-hidden="true" />;
    case 'drf':
      return <Webhook size={size} style={{ color: '#ef4444' }} aria-hidden="true" />;
    case 'react':
      return <SiReact size={size} style={{ color: '#61dafb' }} aria-hidden="true" />;
    case 'html5':
      return <SiHtml5 size={size} style={{ color: '#e34f26' }} aria-hidden="true" />;
    case 'css3':
      return <FaCss3Alt size={size} style={{ color: '#2965f1' }} aria-hidden="true" />;
    case 'mysql':
      return <SiMysql size={size} style={{ color: '#00758f' }} aria-hidden="true" />;
    case 'sqlite':
      return <SiSqlite size={size} style={{ color: '#38bdf8' }} aria-hidden="true" />;
    case 'firebase':
      return <SiFirebase size={size} style={{ color: '#ffca28' }} aria-hidden="true" />;
    case 'git':
      return <SiGit size={size} style={{ color: '#f05032' }} aria-hidden="true" />;
    case 'github':
      return <SiGithub size={size} aria-hidden="true" />;
    case 'vscode':
      return <VscVscode size={size} style={{ color: '#007acc' }} aria-hidden="true" />;
    case 'leetcode':
      return <SiLeetcode size={size} style={{ color: '#ffa116' }} aria-hidden="true" />;
    case 'oop':
      return <Blocks size={size} aria-hidden="true" />;
    case 'dsa':
      return <GitBranch size={size} aria-hidden="true" />;
    case 'problem':
      return <Lightbulb size={size} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={size} aria-hidden="true" />;
    case 'sdlc':
      return <RefreshCw size={size} aria-hidden="true" />;
    case 'bug':
      return <Bug size={size} aria-hidden="true" />;
    case 'layers':
      return <Layers size={size} aria-hidden="true" />;
    case 'database':
      return <Database size={size} aria-hidden="true" />;
    case 'api':
      return <Webhook size={size} aria-hidden="true" />;
    case 'schema':
      return <Table2 size={size} aria-hidden="true" />;
    case 'test':
      return <ClipboardCheck size={size} aria-hidden="true" />;
    default:
      return <Code2 size={size} aria-hidden="true" />;
  }
}

export function CategoryIcon({ id, size = 20 }) {
  switch (id) {
    case 'languages':
      return <Code2 size={size} aria-hidden="true" />;
    case 'frameworks':
      return <Layers size={size} aria-hidden="true" />;
    case 'frontend':
      return <Globe size={size} aria-hidden="true" />;
    case 'databases':
      return <Database size={size} aria-hidden="true" />;
    case 'core-cs':
      return <Cpu size={size} aria-hidden="true" />;
    case 'tools':
      return <Wrench size={size} aria-hidden="true" />;
    case 'dev-practices':
      return <ShieldCheck size={size} aria-hidden="true" />;
    default:
      return <Code2 size={size} aria-hidden="true" />;
  }
}

export function MetaIcon({ name, size = 20 }) {
  switch (name) {
    case 'graduation':
      return <GraduationCap size={size} aria-hidden="true" />;
    case 'calendar':
      return <Calendar size={size} aria-hidden="true" />;
    case 'award':
      return <Award size={size} aria-hidden="true" />;
    case 'code':
      return <Code2 size={size} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit size={size} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={size} aria-hidden="true" />;
    case 'terminal':
      return <Terminal size={size} aria-hidden="true" />;
    case 'compass':
      return <Compass size={size} aria-hidden="true" />;
    case 'presentation':
      return <Presentation size={size} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp size={size} aria-hidden="true" />;
    case 'users':
      return <Users size={size} aria-hidden="true" />;
    default:
      return <Code2 size={size} aria-hidden="true" />;
  }
}
