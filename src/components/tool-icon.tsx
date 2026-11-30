// Tool icons (Lucide). Rendered as inline SVG on the server, so no icon JavaScript ships to the browser.
import { AlignLeft, HeartPulse, Apple, ArrowDownAZ, ArrowLeftRight, Baby, Banknote, Binary, Bot, Box, Braces, Briefcase, Cake, Calculator, CalendarCheck, CalendarDays, Car, CaseSensitive, ChartLine, ChartNoAxesCombined, CircleDollarSign, Clock, Clock3, Code, CodeXml, Coins, Copy, Dices, Droplet, Earth, Eraser, FileCode, FileCode2, FileJson, FileText, Fingerprint, Flame, Gauge, GitCompareArrows, Globe, Globe2, HandCoins, Hash, Heading, Hourglass, House, Image, Key, KeyRound, Landmark, Lightbulb, Link, Link2, ListChecks, ListTodo, Lock, Mail, Map, Megaphone, Paintbrush, Palette, Percent, PiggyBank, Pilcrow, Puzzle, QrCode, Quote, Receipt, Regex, Repeat, Replace, Ruler, Scale, ScanText, Search, Share2, Shield, ShieldCheck, Shuffle, Square, Sunset, Table, Tag, Tags, TextSearch, Thermometer, Timer, TrendingUp, Type, UserRound, Wallet, Weight, WrapText, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { AlignLeft, HeartPulse, Apple, ArrowDownAZ, ArrowLeftRight, Baby, Banknote, Binary, Bot, Box, Braces, Briefcase, Cake, Calculator, CalendarCheck, CalendarDays, Car, CaseSensitive, ChartLine, ChartNoAxesCombined, CircleDollarSign, Clock, Clock3, Code, CodeXml, Coins, Copy, Dices, Droplet, Earth, Eraser, FileCode, FileCode2, FileJson, FileText, Fingerprint, Flame, Gauge, GitCompareArrows, Globe, Globe2, HandCoins, Hash, Heading, Hourglass, House, Image, Key, KeyRound, Landmark, Lightbulb, Link, Link2, ListChecks, ListTodo, Lock, Mail, Map, Megaphone, Paintbrush, Palette, Percent, PiggyBank, Pilcrow, Puzzle, QrCode, Quote, Receipt, Regex, Repeat, Replace, Ruler, Scale, ScanText, Search, Share2, Shield, ShieldCheck, Shuffle, Square, Sunset, Table, Tag, Tags, TextSearch, Thermometer, Timer, TrendingUp, Type, UserRound, Wallet, Weight, WrapText };

export function ToolIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Calculator;
  return <Icon size={size} strokeWidth={1.9} aria-hidden="true" focusable="false" />;
}

export const ICON_NAMES = Object.keys(ICONS);
