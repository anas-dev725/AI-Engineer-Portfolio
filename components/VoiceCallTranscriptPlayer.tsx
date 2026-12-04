import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  RotateCcw,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Calendar,
  CheckCircle2,
  Check,
  Loader2,
  Sparkles,
  Copy,
  Clock,
  SkipForward,
  Headphones
} from 'lucide-react';
import { Project } from '../types';

export interface TranscriptLine {
  id: number;
  time: number;
  speaker: 'AGENT' | 'CALLER';
  text: string;
}

export interface SlotOption {
  id: string;
  label: string;
  sublabel?: string;
  status: 'unavailable' | 'open';
}

export interface ConfirmationField {
  label: string;
  value: string;
}

export interface FollowUpAction {
  id: string;
  label: string;
}

export interface CallLogEntry {
  id: string;
  caller: string;
  detail: string;
  timeLabel: string;
  status: string;
  isCurrent?: boolean;
}

export interface StageThresholds {
  intentAt: number;
  checkingAt: number;
  slotsAt: number;
  slotSelectedAt: number;
  confirmedAt: number;
  actionsAt: number;
}

export interface VoiceDemoConfig {
  agentName: string;
  businessName: string;
  stackLabel: string;
  callerRoleLabel: string;
  intentLabel: string;
  extractedHint: string;
  checkingLabel: string;
  slotsTitle: string;
  slots: SlotOption[];
  selectedSlotId: string;
  confirmationTitle: string;
  confirmationFields: ConfirmationField[];
  followUpActions: FollowUpAction[];
  priorCallLogs: CallLogEntry[];
  completedCallLog: CallLogEntry;
  hasFullSyncedAudio: boolean;
  simulationLines: TranscriptLine[];
  simulationThresholds: StageThresholds;
  fullAudioLines?: TranscriptLine[];
  fullAudioDuration?: number;
  fullAudioThresholds?: StageThresholds;
}

const VOICE_DEMO_CONFIGS: Record<string, VoiceDemoConfig> = {
  'AI Booking Voice Receptionist for Restaurants': {
    agentName: 'Lucas',
    businessName: 'Sonder Copenhagen',
    stackLabel: 'Retell AI · n8n · Airtable',
    callerRoleLabel: 'Guest',
    intentLabel: 'Table reservation',
    extractedHint: 'Party of 3 · Sept 16 · Requested 5:00 PM',
    checkingLabel: 'Checking Airtable floor plan & table capacity...',
    slotsTitle: 'Available tables · Tue, Sept 16 (Party of 3)',
    slots: [
      { id: '1700', label: '5:00 PM', sublabel: 'Fully booked', status: 'unavailable' },
      { id: '1630', label: '4:30 PM', sublabel: 'Main dining', status: 'open' },
      { id: '1830', label: '6:30 PM', sublabel: 'Main dining', status: 'open' }
    ],
    selectedSlotId: '1630',
    confirmationTitle: 'Reservation confirmed',
    confirmationFields: [
      { label: 'Guest', value: 'Alex' },
      { label: 'Party Size', value: '3 Guests' },
      { label: 'Time', value: 'Tue, Sept 16 · 4:30 PM' },
      { label: 'Contact', value: 'anas@gmail.com' }
    ],
    followUpActions: [
      { id: 'email', label: 'Confirmation email sent via Gmail' },
      { id: 'airtable', label: 'Table locked in Airtable & Google Calendar' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: 'Mads Jensen', detail: 'Party of 4 · 7:00 PM', timeLabel: '14m ago', status: 'Booked' },
      { id: 'prev-2', caller: 'Freja Lind', detail: 'Party of 2 · 6:00 PM', timeLabel: '42m ago', status: 'Booked' }
    ],
    completedCallLog: {
      id: 'curr-sonder',
      caller: 'Alex',
      detail: 'Party of 3 · Sept 16, 4:30 PM',
      timeLabel: 'Just now',
      status: 'Booked',
      isCurrent: true
    },
    hasFullSyncedAudio: true,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Hi there, thank you for calling Sonder. This is Lucas, how can I help you today?' },
      { id: 1, time: 4, speaker: 'CALLER', text: 'Hey Lucas, I would like to book a table for three on September 16th around 5:00 PM.' },
      { id: 2, time: 9, speaker: 'AGENT', text: 'Let me check our availability for September 16th around 5:00 PM right now.' },
      { id: 3, time: 14, speaker: 'AGENT', text: '5:00 PM and 5:30 PM are fully booked, but we do have tables open at 4:30 PM and 6:30 PM. Would either of those work?' },
      { id: 4, time: 20, speaker: 'CALLER', text: '4:30 PM works great for us. You can put it under Alex.' },
      { id: 5, time: 24, speaker: 'AGENT', text: 'Wonderful, Alex. Could I get your email address and phone number so I can send over your confirmation?' },
      { id: 6, time: 29, speaker: 'CALLER', text: 'Sure, it is anas@gmail.com and my phone number is 45 55 44 21.' },
      { id: 7, time: 34, speaker: 'AGENT', text: 'All set! Your reservation for three is confirmed for September 16th at 4:30 PM, and your confirmation email is on the way.' },
      { id: 8, time: 39, speaker: 'CALLER', text: 'Awesome, thank you so much Lucas!' }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 2,
      slotsAt: 3,
      slotSelectedAt: 4,
      confirmedAt: 7,
      actionsAt: 7
    },
    fullAudioDuration: 181,
    fullAudioThresholds: {
      intentAt: 13,
      checkingAt: 28,
      slotsAt: 47,
      slotSelectedAt: 82,
      confirmedAt: 154,
      actionsAt: 162
    },
    fullAudioLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Hi there, thank you for calling Sonder. This is Lucas, how can I help you today?' },
      { id: 1, time: 8, speaker: 'CALLER', text: 'Hey Lucas, how are you?' },
      { id: 2, time: 10, speaker: 'AGENT', text: "I'm doing great, thanks for asking. How can I help you out today?" },
      { id: 3, time: 13, speaker: 'CALLER', text: 'Actually, I want to book a table for three people.' },
      { id: 4, time: 16, speaker: 'AGENT', text: "Awesome! I'd be happy to help you with that. What date and time were you thinking?" },
      { id: 5, time: 20, speaker: 'CALLER', text: 'Let us do it on September 16th.' },
      { id: 6, time: 24, speaker: 'AGENT', text: 'Got it, September 16th. And what time would you like to come in?' },
      { id: 7, time: 28, speaker: 'CALLER', text: '5 PM.' },
      { id: 8, time: 30, speaker: 'AGENT', text: "Let me check if we have a table for three on September 16th at 5 PM. Just a moment, please." },
      { id: 9, time: 35, speaker: 'CALLER', text: 'Yeah, sure.' },
      { id: 10, time: 47, speaker: 'AGENT', text: "Looks like we're fully booked at 5 PM on September 16th, but we do have tables available at 4:30 PM or 6:30 PM. Would either of those times work for you?" },
      { id: 11, time: 57, speaker: 'CALLER', text: 'Can you check 5:30 PM?' },
      { id: 12, time: 59, speaker: 'AGENT', text: "Sure, I'll check 5:30 PM for you right now. Hang on a second." },
      { id: 13, time: 64, speaker: 'CALLER', text: 'Sure.' },
      { id: 14, time: 72, speaker: 'AGENT', text: "Sorry, 5:30 PM isn't available either. We still have 4:30 PM and 6:30 PM open. Would you like to go with one of those?" },
      { id: 15, time: 82, speaker: 'CALLER', text: "Let's go with 4:30 PM." },
      { id: 16, time: 84, speaker: 'AGENT', text: "Sounds good, 4:30 PM it is. Could I get your name for the reservation?" },
      { id: 17, time: 89, speaker: 'CALLER', text: 'My name is Alex.' },
      { id: 18, time: 92, speaker: 'AGENT', text: "Great, Alex. And what's your email address so we can send you a confirmation?" },
      { id: 19, time: 97, speaker: 'CALLER', text: "It's anas@gmail.com." },
      { id: 20, time: 101, speaker: 'AGENT', text: 'Thanks. Just to make sure I got that right, is it A-N-A-S at gmail dot com?' },
      { id: 21, time: 108, speaker: 'CALLER', text: 'Yes, A-N-A-S.' },
      { id: 22, time: 112, speaker: 'AGENT', text: "Awesome. And what's a good phone number to reach you?" },
      { id: 23, time: 115, speaker: 'CALLER', text: '45 55 44 21.' },
      { id: 24, time: 120, speaker: 'AGENT', text: 'Got it, 45 55 44 21. Let me just double-check all the details: a table for three on September 16th at 4:30 PM under Alex, with email anas@gmail.com. Does everything sound right?' },
      { id: 25, time: 135, speaker: 'CALLER', text: 'Yes, it does.' },
      { id: 26, time: 138, speaker: 'AGENT', text: "Hold on just a moment while I confirm your booking." },
      { id: 27, time: 142, speaker: 'CALLER', text: 'Okay.' },
      { id: 28, time: 154, speaker: 'AGENT', text: "You're all set, Alex! Your reservation for three on September 16th at 4:30 PM is confirmed. You'll receive a confirmation email shortly." },
      { id: 29, time: 164, speaker: 'CALLER', text: 'Yeah, can you tell me about the timing of the restaurant?' },
      { id: 30, time: 168, speaker: 'AGENT', text: "We're open Tuesday through Sunday from 4:00 PM to 11:00 PM, and we're closed on Mondays. Is there anything else I can help you with?" },
      { id: 31, time: 177, speaker: 'CALLER', text: "No, that's all. Thank you." }
    ]
  },

  '24/7 Emergency Trade Dispatcher Agent': {
    agentName: 'Jason',
    businessName: 'Apex Emergency Dispatch',
    stackLabel: 'Retell AI · Twilio · Cal.com',
    callerRoleLabel: 'Caller',
    intentLabel: 'Emergency plumbing dispatch',
    extractedHint: 'Active water leak · Shut-off advised · $99 CAD agreed',
    checkingLabel: 'Querying Cal.com live technician dispatch board...',
    slotsTitle: 'Emergency arrival windows · Toronto GTA',
    slots: [
      { id: '1900', label: '7:00 PM', sublabel: 'Tech assigned', status: 'unavailable' },
      { id: '2000', label: '8:00 – 9:00 PM', sublabel: 'Earliest open', status: 'open' },
      { id: '2130', label: '9:30 – 10:30 PM', sublabel: 'Backup slot', status: 'open' }
    ],
    selectedSlotId: '2000',
    confirmationTitle: 'Emergency dispatch booked',
    confirmationFields: [
      { label: 'Address', value: '145 King Street, Toronto' },
      { label: 'Emergency', value: 'Burst Kitchen Pipe' },
      { label: 'Arrival Window', value: 'Tonight · 8:00 – 9:00 PM' },
      { label: 'Call-Out Fee', value: '$99 CAD (Agreed)' }
    ],
    followUpActions: [
      { id: 'cal', label: 'Job locked on Cal.com dispatch board' },
      { id: 'tech-sms', label: 'On-call plumber alerted via Twilio SMS' },
      { id: 'caller-sms', label: 'Confirmation sent to 416-555-0142' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: 'David Chen', detail: 'Furnace No-Heat · 6:00 PM', timeLabel: '22m ago', status: 'Dispatched' },
      { id: 'prev-2', caller: 'Sarah Patel', detail: 'Breaker Panel Trip · 5:15 PM', timeLabel: '1h ago', status: 'Dispatched' }
    ],
    completedCallLog: {
      id: 'curr-apex',
      caller: '145 King St (Emergency)',
      detail: 'Burst Pipe · 8:00–9:00 PM',
      timeLabel: 'Just now',
      status: 'Dispatched',
      isCurrent: true
    },
    hasFullSyncedAudio: true,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Apex Emergency Dispatch, this is Jason. Are you calling about an urgent plumbing, HVAC, or electrical issue?' },
      { id: 1, time: 4, speaker: 'CALLER', text: 'Yes! A pipe burst under my kitchen sink and water is spraying everywhere.' },
      { id: 2, time: 9, speaker: 'AGENT', text: 'First, turn the shut-off valve under the sink clockwise to stop the flow. Once that is off, what is your street address and callback number?' },
      { id: 3, time: 15, speaker: 'CALLER', text: 'Got it turned off. I am at 145 King Street and my number is 416-555-0142.' },
      { id: 4, time: 20, speaker: 'AGENT', text: 'Got it, 145 King Street. Our emergency call-out fee is $99 CAD, applied toward the repair. Checking our live technician board now.' },
      { id: 5, time: 26, speaker: 'AGENT', text: '7:00 PM is already assigned, so our earliest emergency arrival window is 8:00 to 9:00 PM tonight. Should I lock that in?' },
      { id: 6, time: 32, speaker: 'CALLER', text: 'Yes, please book the 8:00 to 9:00 PM window.' },
      { id: 7, time: 36, speaker: 'AGENT', text: 'You are booked for 8:00 to 9:00 PM tonight at 145 King Street. Our plumber has been dispatched and will text you when en route.' },
      { id: 8, time: 41, speaker: 'CALLER', text: 'Thank you so much, appreciate the fast help.' }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 4,
      slotsAt: 5,
      slotSelectedAt: 6,
      confirmedAt: 7,
      actionsAt: 7
    },
    fullAudioDuration: 223,
    fullAudioThresholds: {
      intentAt: 10,
      checkingAt: 155,
      slotsAt: 178,
      slotSelectedAt: 196,
      confirmedAt: 209,
      actionsAt: 215
    },
    fullAudioLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Apex Emergency Dispatch, this is Jason. Are you calling about an urgent plumbing, HVAC, or electrical issue?' },
      { id: 1, time: 10, speaker: 'CALLER', text: "Yeah, I'm calling about an urgent plumbing issue. Actually, a pipe burst under my kitchen sink, and water is spraying everywhere." },
      { id: 2, time: 18, speaker: 'AGENT', text: "Got it, let's get that water stopped right away. Can you see the shut-off valve under the sink? Turn it clockwise to close it. If you can't reach it, locate your main water shut-off in the basement or utility room." },
      { id: 3, time: 34, speaker: 'CALLER', text: "Okay, I'm looking under the sink... yeah, I see the valve. Turning it off right now." },
      { id: 4, time: 45, speaker: 'AGENT', text: 'Good work. Did the spraying stop?' },
      { id: 5, time: 48, speaker: 'CALLER', text: 'Yes, it stopped completely.' },
      { id: 6, time: 51, speaker: 'AGENT', text: "Great, now let's get a plumber out to you. What is your full street address?" },
      { id: 7, time: 56, speaker: 'CALLER', text: "It's 145 King Street." },
      { id: 8, time: 62, speaker: 'AGENT', text: 'Just to confirm, is that 1-4-5 King Street in Toronto?' },
      { id: 9, time: 67, speaker: 'CALLER', text: 'Yes, 145 King Street, Toronto.' },
      { id: 10, time: 72, speaker: 'AGENT', text: 'Got it. And what is the best 10-digit phone number for our technician to reach you?' },
      { id: 11, time: 79, speaker: 'CALLER', text: "It's 416-555-014." },
      { id: 12, time: 86, speaker: 'AGENT', text: 'That came through as nine digits — could you repeat the full 10-digit number for me?' },
      { id: 13, time: 92, speaker: 'CALLER', text: 'Sorry about that, 416-555-0142.' },
      { id: 14, time: 101, speaker: 'AGENT', text: 'Perfect, 416-555-0142. Before I pull up the schedule, our emergency dispatch fee is $99 CAD, which goes toward the repair if you proceed. Are you okay with that?' },
      { id: 15, time: 118, speaker: 'CALLER', text: "Yes, that's fine. Please get someone out as soon as possible." },
      { id: 16, time: 127, speaker: 'AGENT', text: 'Checking live technician availability for your area right now.' },
      { id: 17, time: 138, speaker: 'CALLER', text: 'Can anyone make it by 7:00 PM?' },
      { id: 18, time: 155, speaker: 'AGENT', text: 'Let me verify the 7:00 PM emergency dispatch slot on our live schedule...' },
      { id: 19, time: 178, speaker: 'AGENT', text: '7:00 PM is already assigned to another emergency call, but we have an 8:00 to 9:00 PM arrival window open tonight. Would you like me to lock that in?' },
      { id: 20, time: 196, speaker: 'CALLER', text: 'Yes, 8:00 to 9:00 PM works. Book it please.' },
      { id: 21, time: 204, speaker: 'AGENT', text: 'Booking your emergency plumbing dispatch now...' },
      { id: 22, time: 209, speaker: 'AGENT', text: 'You are confirmed for 8:00 to 9:00 PM tonight at 145 King Street. Our technician will text 416-555-0142 when heading your way.' },
      { id: 23, time: 219, speaker: 'CALLER', text: 'Thank you Jason, really appreciate it.' }
    ]
  },

  'Inbound Dispatch Voice Agent': {
    agentName: 'Alex',
    businessName: 'Ufound Mechanical · Austin',
    stackLabel: 'Retell AI · Make.com · OSRM',
    callerRoleLabel: 'Homeowner',
    intentLabel: 'HVAC diagnostic triage',
    extractedHint: 'AC warm air + compressor rattle · Austin, TX',
    checkingLabel: 'Geocoding address & computing OSRM transit (<15 min)...',
    slotsTitle: 'Geo-fenced HVAC windows · Wed (Tech #3)',
    slots: [
      { id: '0800', label: '8:00 – 10:00 AM', sublabel: '24 min drive', status: 'unavailable' },
      { id: '1000', label: '10:00 AM – 12:00 PM', sublabel: '11.4 min drive', status: 'open' },
      { id: '1300', label: '1:00 – 3:00 PM', sublabel: '9.8 min drive', status: 'open' }
    ],
    selectedSlotId: '1000',
    confirmationTitle: 'Dispatch handoff ready',
    confirmationFields: [
      { label: 'Address', value: '2410 S Congress Ave, Austin' },
      { label: 'Trade & Unit', value: 'HVAC · Outdoor Condenser' },
      { label: 'Arrival Window', value: 'Wed · 10:00 AM – 12:00 PM' },
      { label: 'OSRM Transit', value: '11.4 min (Under 15-min cap)' }
    ],
    followUpActions: [
      { id: 'osrm', label: 'OSRM road-network route verified (11.4 min)' },
      { id: 'valtown', label: 'Val.town 2-hour window rule passed' },
      { id: 'queue', label: 'Structured ticket queued for human dispatch' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: '1104 Barton Springs Rd', detail: 'Plumbing · 1:00–3:00 PM', timeLabel: '18m ago', status: 'Queued' },
      { id: 'prev-2', caller: '3820 Lamar Blvd', detail: 'Electrical · Thu 9:00 AM', timeLabel: '51m ago', status: 'Queued' }
    ],
    completedCallLog: {
      id: 'curr-ufound',
      caller: '2410 S Congress Ave',
      detail: 'HVAC · Wed 10:00 AM–12:00 PM',
      timeLabel: 'Just now',
      status: 'Queued',
      isCurrent: true
    },
    hasFullSyncedAudio: false,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Thank you for calling Ufound Mechanical in Austin, this is Alex. Are you calling about an HVAC, plumbing, or electrical issue?' },
      { id: 1, time: 6, speaker: 'CALLER', text: "Hi, it's our AC unit. It stopped blowing cold air about an hour ago and the outdoor unit is making a rattling noise." },
      { id: 2, time: 13, speaker: 'AGENT', text: "Got it — AC not cooling with rattling from the outdoor condenser. What is the full street address so I can check our technician routes?" },
      { id: 3, time: 20, speaker: 'CALLER', text: "We're at 2410 South Congress Avenue, Austin, Texas." },
      { id: 4, time: 26, speaker: 'AGENT', text: 'Checking our HVAC technician schedule and drive times near South Congress now...' },
      { id: 5, time: 33, speaker: 'AGENT', text: 'Our closest HVAC tech is 11 minutes away tomorrow morning. We have two-hour windows open at 10:00 AM to 12:00 PM or 1:00 PM to 3:00 PM. Which works best?' },
      { id: 6, time: 42, speaker: 'CALLER', text: '10:00 AM to 12:00 PM tomorrow would be great.' },
      { id: 7, time: 47, speaker: 'AGENT', text: "Perfect. I've logged your HVAC details and preferred 10:00 AM to 12:00 PM window for our dispatch team — you'll get a confirmation text shortly." }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 4,
      slotsAt: 5,
      slotSelectedAt: 6,
      confirmedAt: 7,
      actionsAt: 7
    }
  },

  'Multilingual Real Estate Voice Agent': {
    agentName: 'Sophia',
    businessName: 'Nordic Living · Dubai',
    stackLabel: 'Retell AI · Supabase · Cal.com',
    callerRoleLabel: 'Buyer',
    intentLabel: 'Property qualification & viewing',
    extractedHint: '3-Bed Sea View · Dubai Marina · 3.5M AED',
    checkingLabel: 'Searching Supabase listings & Cal.com advisor slots...',
    slotsTitle: 'Private viewing slots · Marina Gate (3.4M AED)',
    slots: [
      { id: 'sat11', label: 'Sat · 11:00 AM', sublabel: 'Booked', status: 'unavailable' },
      { id: 'sat14', label: 'Sat · 2:00 PM', sublabel: 'Advisor open', status: 'open' },
      { id: 'sun16', label: 'Sun · 4:00 PM', sublabel: 'Advisor open', status: 'open' }
    ],
    selectedSlotId: 'sat14',
    confirmationTitle: 'Private viewing scheduled',
    confirmationFields: [
      { label: 'Listing Match', value: 'Marina Gate · 3BR Sea View' },
      { label: 'Price / Budget', value: '3.4M AED (Under 3.5M)' },
      { label: 'Viewing Time', value: 'Saturday · 2:00 PM GST' },
      { label: 'Language', value: 'English / Arabic / Hindi' }
    ],
    followUpActions: [
      { id: 'cal', label: 'Viewing booked in Cal.com calendar' },
      { id: 'sms', label: 'Property brochure & map pin sent via SMS' },
      { id: 'db', label: 'Buyer profile synced to Supabase CRM' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: 'Tariq Al-Sayed', detail: 'Palm Jumeirah · Fri 4:00 PM', timeLabel: '31m ago', status: 'Booked' },
      { id: 'prev-2', caller: 'Priya Nair', detail: 'Creek Harbour · Sun 11:00 AM', timeLabel: '1h ago', status: 'Booked' }
    ],
    completedCallLog: {
      id: 'curr-nordic',
      caller: 'Marina Gate Buyer',
      detail: '3BR Sea View · Sat 2:00 PM',
      timeLabel: 'Just now',
      status: 'Booked',
      isCurrent: true
    },
    hasFullSyncedAudio: false,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Hello, this is Sophia calling from Nordic Living Properties in Dubai. Are you still exploring luxury apartments in Dubai Marina?' },
      { id: 1, time: 6, speaker: 'CALLER', text: 'Yes, I am looking for a three-bedroom apartment with a sea view, ideally around 3.5 million AED.' },
      { id: 2, time: 13, speaker: 'AGENT', text: 'Let me search our live Dubai Marina inventory and check viewing availability for you right now.' },
      { id: 3, time: 19, speaker: 'AGENT', text: 'We have a 3-bedroom sea-view unit at Marina Gate listed at 3.4 million AED. We have private viewings open Saturday at 2:00 PM or Sunday at 4:00 PM.' },
      { id: 4, time: 27, speaker: 'CALLER', text: 'Saturday at 2:00 PM works nicely for me.' },
      { id: 5, time: 31, speaker: 'AGENT', text: "You're confirmed for Saturday at 2:00 PM at Marina Gate. I've sent the calendar invite and property brochure directly to your phone." }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 2,
      slotsAt: 3,
      slotSelectedAt: 4,
      confirmedAt: 5,
      actionsAt: 5
    }
  },

  'Lead-Generation Voice Agent': {
    agentName: 'Maya',
    businessName: 'Apex Outbound SDR',
    stackLabel: 'Vapi · ElevenLabs · HubSpot',
    callerRoleLabel: 'Prospect',
    intentLabel: 'Outbound B2B qualification',
    extractedHint: '45-seat ops team · High CRM manual friction',
    checkingLabel: 'Scoring prospect & querying AE discovery calendar...',
    slotsTitle: 'AE discovery call slots · EST',
    slots: [
      { id: 'thu10', label: 'Thu · 10:00 AM', sublabel: 'Unavailable', status: 'unavailable' },
      { id: 'thu1430', label: 'Thu · 2:30 PM', sublabel: 'AE Available', status: 'open' },
      { id: 'fri11', label: 'Fri · 11:00 AM', sublabel: 'AE Available', status: 'open' }
    ],
    selectedSlotId: 'thu1430',
    confirmationTitle: 'Qualified demo booked',
    confirmationFields: [
      { label: 'Prospect', value: 'Marcus Vance · ScaleOps' },
      { label: 'Team Size', value: '45 Seats (Decision Maker)' },
      { label: 'Demo Time', value: 'Thursday · 2:30 PM EST' },
      { label: 'Lead Score', value: '94 / 100 · Hot SQL' }
    ],
    followUpActions: [
      { id: 'hubspot', label: 'HubSpot deal moved to SQL stage' },
      { id: 'invite', label: 'Calendar invite sent to marcus@scaleops.io' },
      { id: 'slack', label: 'Account Executive notified in Slack' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: 'Elena Rostova', detail: 'FinCore · Fri 1:00 PM', timeLabel: '19m ago', status: 'Qualified' },
      { id: 'prev-2', caller: 'Jordan Blake', detail: 'CloudGrid · Callback Req', timeLabel: '48m ago', status: 'Follow-up' }
    ],
    completedCallLog: {
      id: 'curr-sdr',
      caller: 'Marcus Vance',
      detail: 'ScaleOps · Thu 2:30 PM Demo',
      timeLabel: 'Just now',
      status: 'Qualified',
      isCurrent: true
    },
    hasFullSyncedAudio: false,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Hi Marcus, this is Maya calling from Apex Automation. I saw your team at ScaleOps is expanding ops — quick question, how are you handling inbound lead routing right now?' },
      { id: 1, time: 6, speaker: 'CALLER', text: 'Honestly our reps are spending two hours a day updating HubSpot manually and calling back web leads too late.' },
      { id: 2, time: 13, speaker: 'AGENT', text: 'That is exactly what our voice and CRM pipeline eliminates. Let me pull up our solutions architect calendar to show you a 15-minute live walkthrough.' },
      { id: 3, time: 19, speaker: 'AGENT', text: 'Thursday morning is packed, but we have Thursday at 2:30 PM EST or Friday at 11:00 AM EST open. Which fits better?' },
      { id: 4, time: 26, speaker: 'CALLER', text: 'Thursday at 2:30 PM works well.' },
      { id: 5, time: 30, speaker: 'AGENT', text: 'Locked in for Thursday at 2:30 PM EST. Your invite is in your inbox and our AE has all your notes ready.' }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 2,
      slotsAt: 3,
      slotSelectedAt: 4,
      confirmedAt: 5,
      actionsAt: 5
    }
  },

  'Property Inbound Voice Agent': {
    agentName: 'Layla',
    businessName: 'Downtown Dubai Advisory',
    stackLabel: 'Vapi · n8n · Twilio',
    callerRoleLabel: 'Buyer',
    intentLabel: 'Inbound apartment viewing',
    extractedHint: '2-Bed Downtown · 3.5M AED budget',
    checkingLabel: 'Matching Downtown listings & advisor slots...',
    slotsTitle: 'Private tour availability · Boulevard Plaza',
    slots: [
      { id: 'thu10', label: 'Thu · 10:00 AM', sublabel: 'Tour open', status: 'open' },
      { id: 'thu15', label: 'Thu · 3:00 PM', sublabel: 'Tour open', status: 'open' },
      { id: 'fri11', label: 'Fri · 11:00 AM', sublabel: 'Booked', status: 'unavailable' }
    ],
    selectedSlotId: 'thu10',
    confirmationTitle: 'Property tour booked',
    confirmationFields: [
      { label: 'Buyer', value: 'Omar Al-Mansoor' },
      { label: 'Residence', value: 'Boulevard Plaza · 2BR' },
      { label: 'Tour Time', value: 'Thursday · 10:00 AM GST' },
      { label: 'Budget', value: '3.5M AED Verified' }
    ],
    followUpActions: [
      { id: 'gcal', label: 'Viewing synced to advisor Google Calendar' },
      { id: 'wa', label: 'Floor plan & location pin sent via SMS' },
      { id: 'crm', label: 'Buyer preferences logged via n8n webhook' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: 'Nadia Karim', detail: 'Address Downtown · Wed 5 PM', timeLabel: '26m ago', status: 'Booked' },
      { id: 'prev-2', caller: 'Liam Mercer', detail: 'Business Bay · Fri 2 PM', timeLabel: '1h ago', status: 'Booked' }
    ],
    completedCallLog: {
      id: 'curr-prop',
      caller: 'Omar Al-Mansoor',
      detail: 'Boulevard Plaza · Thu 10 AM',
      timeLabel: 'Just now',
      status: 'Booked',
      isCurrent: true
    },
    hasFullSyncedAudio: false,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Thank you for calling Downtown Dubai Advisory, this is Layla. Are you calling to inquire about a specific property or schedule a viewing?' },
      { id: 1, time: 6, speaker: 'CALLER', text: 'Hi Layla, I am Omar. I am looking for a 2-bedroom apartment in Downtown Dubai around 3.5 million AED.' },
      { id: 2, time: 13, speaker: 'AGENT', text: 'Lovely — let me match your criteria against our active Downtown residences and pull our open viewing windows.' },
      { id: 3, time: 19, speaker: 'AGENT', text: 'We have a prime 2-bedroom unit in Boulevard Plaza right at 3.5 million AED. Our advisor has tours open Thursday at 10:00 AM or 3:00 PM.' },
      { id: 4, time: 26, speaker: 'CALLER', text: 'Thursday morning at 10:00 AM is perfect.' },
      { id: 5, time: 30, speaker: 'AGENT', text: 'Confirmed for Thursday at 10:00 AM, Omar. I have just texted you the floor plan and building entrance details.' }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 2,
      slotsAt: 3,
      slotSelectedAt: 4,
      confirmedAt: 5,
      actionsAt: 5
    }
  },

  'Healthcare Voice Agent': {
    agentName: 'MediVoice',
    businessName: 'Northside Family Health',
    stackLabel: 'Twilio · n8n · Calendly',
    callerRoleLabel: 'Patient',
    intentLabel: 'Appointment reschedule',
    extractedHint: 'Follow-up with Dr. Miller · HIPAA verified',
    checkingLabel: 'Verifying DOB & checking Dr. Miller’s calendar...',
    slotsTitle: 'Available appointments · Dr. Miller',
    slots: [
      { id: 'tue09', label: 'Tue · 9:00 AM', sublabel: 'Booked', status: 'unavailable' },
      { id: 'tue1030', label: 'Tue · 10:30 AM', sublabel: 'Available', status: 'open' },
      { id: 'wed14', label: 'Wed · 2:00 PM', sublabel: 'Available', status: 'open' }
    ],
    selectedSlotId: 'tue1030',
    confirmationTitle: 'Appointment confirmed',
    confirmationFields: [
      { label: 'Patient', value: 'Verified (DOB 04/12/88)' },
      { label: 'Visit Type', value: 'Follow-Up Consultation' },
      { label: 'Time', value: 'Tuesday · 10:30 AM' },
      { label: 'Provider', value: 'Dr. Miller' }
    ],
    followUpActions: [
      { id: 'sms', label: 'Confirmation SMS sent to patient' },
      { id: 'emr', label: 'Synced to clinic calendar & EMR' },
      { id: 'reminder', label: '24-hour pre-visit reminder queued' }
    ],
    priorCallLogs: [
      { id: 'prev-1', caller: 'Sarah M.', detail: 'Annual Checkup · Mon 9:15 AM', timeLabel: '16m ago', status: 'Booked' },
      { id: 'prev-2', caller: 'David K.', detail: 'Lab Review · Wed 11:00 AM', timeLabel: '38m ago', status: 'Booked' }
    ],
    completedCallLog: {
      id: 'curr-health',
      caller: 'Verified Patient',
      detail: 'Dr. Miller · Tue 10:30 AM',
      timeLabel: 'Just now',
      status: 'Booked',
      isCurrent: true
    },
    hasFullSyncedAudio: false,
    simulationLines: [
      { id: 0, time: 0, speaker: 'AGENT', text: 'Northside Family Health, this is MediVoice. How can I assist you with your care today?' },
      { id: 1, time: 5, speaker: 'CALLER', text: 'Hi, I need to reschedule my follow-up appointment with Dr. Miller to next week.' },
      { id: 2, time: 11, speaker: 'AGENT', text: 'I can help with that. Could you please confirm your date of birth so I can pull up your chart?' },
      { id: 3, time: 16, speaker: 'CALLER', text: 'Sure, it is April 12th, 1988.' },
      { id: 4, time: 21, speaker: 'AGENT', text: 'Thank you, your identity is verified. Dr. Miller has openings Tuesday at 10:30 AM or Wednesday at 2:00 PM. Which works best?' },
      { id: 5, time: 28, speaker: 'CALLER', text: 'Tuesday at 10:30 AM works great.' },
      { id: 6, time: 32, speaker: 'AGENT', text: "You're all set for Tuesday at 10:30 AM with Dr. Miller. A confirmation text and calendar reminder have been sent." }
    ],
    simulationThresholds: {
      intentAt: 1,
      checkingAt: 3,
      slotsAt: 4,
      slotSelectedAt: 5,
      confirmedAt: 6,
      actionsAt: 6
    }
  }
};

const DEFAULT_DEMO_CONFIG: VoiceDemoConfig = VOICE_DEMO_CONFIGS['AI Booking Voice Receptionist for Restaurants'];

const formatTime = (seconds: number) => {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const VoiceCallTranscriptPlayer: React.FC<{ project: Project }> = ({ project }) => {
  const config = useMemo<VoiceDemoConfig>(
    () => VOICE_DEMO_CONFIGS[project.title] || DEFAULT_DEMO_CONFIG,
    [project.title]
  );

  // Mode: 'simulation' (fast crisp Skimmy-style live walkthrough) vs 'audio' (full synced production audio)
  const [mode, setMode] = useState<'simulation' | 'audio'>('simulation');
  const [simStep, setSimStep] = useState<number>(0);
  const [typedChars, setTypedChars] = useState<number>(0);
  const [isSimPlaying, setIsSimPlaying] = useState<boolean>(false);
  const [isSimCompleted, setIsSimCompleted] = useState<boolean>(false);
  const [hasAutoStarted, setHasAutoStarted] = useState<boolean>(false);

  // Real audio state (either full synced audio or standalone voice sample)
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(config.fullAudioDuration || 0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const transcriptScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Reset cleanly when switching projects
  useEffect(() => {
    setMode('simulation');
    setSimStep(0);
    setTypedChars(0);
    setIsSimPlaying(false);
    setIsSimCompleted(false);
    setHasAutoStarted(false);
    setIsAudioPlaying(false);
    setAudioCurrentTime(0);
    setAudioDuration(config.fullAudioDuration || 0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [project.title, config.fullAudioDuration]);

  // Auto-start the live walkthrough smoothly when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAutoStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAutoStarted(true);
          setIsSimPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAutoStarted, project.title]);

  // Simulation typing & turn progression engine
  useEffect(() => {
    if (mode !== 'simulation' || !isSimPlaying || isSimCompleted) return;

    const lines = config.simulationLines;
    const currentLine = lines[simStep];
    if (!currentLine) {
      setIsSimCompleted(true);
      setIsSimPlaying(false);
      return;
    }

    const totalLen = currentLine.text.length;

    // Agent lines stream in smoothly character-by-character; caller lines appear crisply with a natural reading pause
    if (currentLine.speaker === 'AGENT' && typedChars < totalLen) {
      const charTimer = window.setTimeout(() => {
        setTypedChars((prev) => Math.min(totalLen, prev + 3));
      }, 24);
      return () => window.clearTimeout(charTimer);
    }

    // If caller line just appeared, reveal it immediately
    if (currentLine.speaker === 'CALLER' && typedChars < totalLen) {
      setTypedChars(totalLen);
      return;
    }

    // Natural beat between turns before advancing
    const isCheckingBeat = simStep === config.simulationThresholds.checkingAt;
    const pauseMs = isCheckingBeat
      ? 1850
      : currentLine.speaker === 'CALLER'
        ? 1350
        : 1200;

    const nextTimer = window.setTimeout(() => {
      if (simStep < lines.length - 1) {
        setSimStep((prev) => prev + 1);
        setTypedChars(0);
      } else {
        setIsSimCompleted(true);
        setIsSimPlaying(false);
      }
    }, pauseMs);

    return () => window.clearTimeout(nextTimer);
  }, [mode, isSimPlaying, isSimCompleted, simStep, typedChars, config]);

  // Real audio event synchronization
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setAudioCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setAudioDuration(audio.duration);
      }
    };
    const handleEnded = () => setIsAudioPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [project.audioUrl]);

  // Compute active lines and progress depending on mode
  const activeLines = useMemo(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio && config.fullAudioLines) {
      return config.fullAudioLines;
    }
    return config.simulationLines;
  }, [mode, config]);

  const activeAudioLineIndex = useMemo(() => {
    if (mode !== 'audio' || !config.fullAudioLines) return 0;
    let idx = 0;
    for (let i = 0; i < config.fullAudioLines.length; i++) {
      if (audioCurrentTime >= config.fullAudioLines[i].time) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }, [mode, config.fullAudioLines, audioCurrentTime]);

  const visibleLines = useMemo(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio && config.fullAudioLines) {
      if (audioCurrentTime === 0 && !isAudioPlaying) {
        return config.fullAudioLines.slice(0, 1);
      }
      return config.fullAudioLines.slice(0, activeAudioLineIndex + 1);
    }
    return config.simulationLines.slice(0, simStep + 1);
  }, [mode, config, audioCurrentTime, isAudioPlaying, activeAudioLineIndex, simStep]);

  // Smooth internal scroll of transcript pane ONLY (never scrolls window!)
  useEffect(() => {
    const el = transcriptScrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: 'smooth'
    });
  }, [visibleLines.length, simStep, mode]);

  // Determine live backend execution stage flags
  const stageState = useMemo(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio && config.fullAudioThresholds) {
      const t = audioCurrentTime;
      const th = config.fullAudioThresholds;
      const ended = audioDuration > 0 && t >= audioDuration - 1.5;
      return {
        showIntent: t >= th.intentAt,
        isChecking: t >= th.checkingAt && t < th.slotsAt,
        showSlots: t >= th.slotsAt,
        slotSelected: t >= th.slotSelectedAt,
        showConfirmed: t >= th.confirmedAt,
        showActions: t >= th.actionsAt,
        callEnded: ended
      };
    }

    const s = simStep;
    const th = config.simulationThresholds;
    const lineComplete =
      isSimCompleted ||
      (config.simulationLines[s] && typedChars >= config.simulationLines[s].text.length * 0.45);

    return {
      showIntent: s >= th.intentAt,
      isChecking: s >= th.checkingAt && s < th.slotsAt,
      showSlots: s >= th.slotsAt,
      slotSelected: s >= th.slotSelectedAt,
      showConfirmed: s > th.confirmedAt || (s === th.confirmedAt && lineComplete),
      showActions: s > th.actionsAt || (s === th.actionsAt && lineComplete),
      callEnded: isSimCompleted
    };
  }, [mode, config, audioCurrentTime, audioDuration, simStep, typedChars, isSimCompleted]);

  // Keep right activity pane scrolled gently to newest action card
  useEffect(() => {
    const el = rightScrollRef.current;
    if (!el) return;
    if (stageState.showConfirmed || stageState.showSlots) {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [stageState.showSlots, stageState.slotSelected, stageState.showConfirmed, stageState.showActions]);

  // Progress bar percentage
  const progressPercent = useMemo(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio) {
      const total = audioDuration || config.fullAudioDuration || 1;
      return Math.min(100, Math.max(0, (audioCurrentTime / total) * 100));
    }
    if (isSimCompleted) return 100;
    const totalSteps = config.simulationLines.length;
    const currentLine = config.simulationLines[simStep];
    const intra = currentLine ? typedChars / Math.max(1, currentLine.text.length) : 0;
    return Math.min(100, ((simStep + intra) / totalSteps) * 100);
  }, [mode, config, audioCurrentTime, audioDuration, isSimCompleted, simStep, typedChars]);

  // Controls
  const handleReplay = useCallback(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      setIsAudioPlaying(true);
      setAudioCurrentTime(0);
      return;
    }
    setMode('simulation');
    setSimStep(0);
    setTypedChars(0);
    setIsSimCompleted(false);
    setIsSimPlaying(true);
    setHasAutoStarted(true);
  }, [mode, config.hasFullSyncedAudio]);

  const handleTogglePlayPause = useCallback(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio && audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      } else {
        audioRef.current.play().catch(() => {});
        setIsAudioPlaying(true);
      }
      return;
    }

    if (isSimCompleted) {
      handleReplay();
    } else {
      setIsSimPlaying((prev) => !prev);
      setHasAutoStarted(true);
    }
  }, [mode, config.hasFullSyncedAudio, isAudioPlaying, isSimCompleted, handleReplay]);

  const handleToggleRealAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !project.audioUrl) return;

    if (config.hasFullSyncedAudio) {
      if (mode === 'audio') {
        audio.pause();
        setIsAudioPlaying(false);
        setMode('simulation');
        setSimStep(0);
        setTypedChars(0);
        setIsSimCompleted(false);
        setIsSimPlaying(true);
      } else {
        setIsSimPlaying(false);
        setMode('audio');
        audio.currentTime = 0;
        audio.playbackRate = playbackRate;
        audio.play().catch(() => {});
        setIsAudioPlaying(true);
      }
    } else {
      // Short voice sample plays alongside the walkthrough
      if (isAudioPlaying) {
        audio.pause();
        setIsAudioPlaying(false);
      } else {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        setIsAudioPlaying(true);
      }
    }
  }, [project.audioUrl, config.hasFullSyncedAudio, mode, playbackRate, isAudioPlaying]);

  const handleSkipToEnd = useCallback(() => {
    if (mode === 'audio' && config.hasFullSyncedAudio && audioRef.current) {
      const target = Math.max(0, (audioDuration || config.fullAudioDuration || 10) - 2);
      audioRef.current.currentTime = target;
      setAudioCurrentTime(target);
      return;
    }
    const lastIdx = config.simulationLines.length - 1;
    setSimStep(lastIdx);
    setTypedChars(config.simulationLines[lastIdx].text.length);
    setIsSimCompleted(true);
    setIsSimPlaying(false);
  }, [mode, config, audioDuration]);

  const handleSeekBar = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));

      if (mode === 'audio' && config.hasFullSyncedAudio && audioRef.current) {
        const total = audioDuration || config.fullAudioDuration || 1;
        const nextTime = ratio * total;
        audioRef.current.currentTime = nextTime;
        setAudioCurrentTime(nextTime);
        return;
      }

      const targetStep = Math.min(
        config.simulationLines.length - 1,
        Math.floor(ratio * config.simulationLines.length)
      );
      setSimStep(targetStep);
      setTypedChars(config.simulationLines[targetStep].text.length);
      setIsSimCompleted(targetStep === config.simulationLines.length - 1);
    },
    [mode, config, audioDuration]
  );

  const handleCycleSpeed = useCallback(() => {
    const rates = [1, 1.25, 1.5];
    const next = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  }, [playbackRate]);

  const handleToggleMute = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  }, [isMuted]);

  const handleCopyTranscript = useCallback(() => {
    const linesToCopy = config.fullAudioLines || config.simulationLines;
    const text = linesToCopy
      .map((l) => `[${formatTime(l.time)}] ${l.speaker === 'AGENT' ? config.agentName : config.callerRoleLabel}: ${l.text}`)
      .join('\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, [config]);

  const isRunning = mode === 'audio' ? isAudioPlaying : isSimPlaying;
  const callStatusLabel = stageState.callEnded
    ? 'Call ended'
    : isRunning
      ? 'Call in progress'
      : 'Call paused';

  const callLogRows = useMemo(() => {
    if (stageState.callEnded) {
      return [config.completedCallLog, ...config.priorCallLogs];
    }
    return config.priorCallLogs;
  }, [stageState.callEnded, config]);

  return (
    <div ref={containerRef} className="w-full">
      {project.audioUrl && (
        <audio ref={audioRef} src={project.audioUrl} preload="metadata" className="hidden" />
      )}

      {/* Split-Screen Live Demo Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT PANEL: Live Call Transcript */}
        <div className="lg:col-span-7 bg-white dark:bg-[#090D16] border border-slate-200 dark:border-slate-800/90 rounded-2xl overflow-hidden flex flex-col h-[560px] sm:h-[600px] shadow-md dark:shadow-2xl transition-colors">
          {/* Header */}
          <div className="px-5 py-4 flex items-center justify-between gap-3 bg-slate-50/90 dark:bg-slate-950/60">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                  stageState.callEnded
                    ? 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    : 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                }`}
              >
                <Phone size={15} />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight truncate">
                  {config.businessName}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {!stageState.callEnded && isRunning ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse shrink-0" />
                  ) : stageState.callEnded ? (
                    <CheckCircle2 size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400 shrink-0" />
                  )}
                  <span>{callStatusLabel}</span>
                  {mode === 'audio' && config.hasFullSyncedAudio && (
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      · {formatTime(audioCurrentTime)} / {formatTime(audioDuration)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {project.audioUrl && (
                <button
                  type="button"
                  onClick={handleToggleRealAudio}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border cursor-pointer ${
                    (mode === 'audio' && config.hasFullSyncedAudio) || (!config.hasFullSyncedAudio && isAudioPlaying)
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                  title={
                    config.hasFullSyncedAudio
                      ? 'Switch between live walkthrough and full real call recording'
                      : 'Play real voice audio sample'
                  }
                >
                  {config.hasFullSyncedAudio ? (
                    mode === 'audio' ? (
                      <>
                        <Sparkles size={13} />
                        <span className="hidden sm:inline">Live Demo</span>
                      </>
                    ) : (
                      <>
                        <Headphones size={13} />
                        <span className="hidden sm:inline">Real Call ({project.audioDuration || 'Audio'})</span>
                        <span className="sm:hidden">Audio</span>
                      </>
                    )
                  ) : isAudioPlaying ? (
                    <>
                      <Pause size={13} />
                      <span className="hidden sm:inline">Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={13} />
                      <span className="hidden sm:inline">Voice Sample</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Replay</span>
              </button>
            </div>
          </div>

          {/* Slim Interactive Progress Bar */}
          <div
            onClick={handleSeekBar}
            role="progressbar"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            title="Click to jump to any point in the call"
            className="h-1 w-full bg-slate-200 dark:bg-slate-900 cursor-pointer relative group"
          >
            <div
              className="h-full bg-emerald-500 dark:bg-emerald-400 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Streaming Transcript Body */}
          <div
            ref={transcriptScrollRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-4 scroll-smooth"
          >
            <AnimatePresence initial={false}>
              {visibleLines.map((line, idx) => {
                const isAgent = line.speaker === 'AGENT';
                const isLatest = idx === visibleLines.length - 1;
                const displayText =
                  mode === 'simulation' && isLatest && isAgent && !isSimCompleted
                    ? line.text.slice(0, typedChars)
                    : line.text;
                const isStillTyping =
                  mode === 'simulation' && isLatest && isAgent && isSimPlaying && typedChars < line.text.length;

                return (
                  <motion.div
                    key={`${mode}-${line.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex flex-col ${isAgent ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`flex items-center gap-2 mb-1.5 px-1 text-[10px] font-semibold tracking-wider uppercase ${
                        isAgent ? 'text-slate-500 dark:text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      <span>{isAgent ? config.agentName : config.callerRoleLabel}</span>
                      {mode === 'audio' && config.hasFullSyncedAudio && (
                        <span className="font-mono text-[10px] text-slate-400 dark:text-slate-600 tabular-nums">
                          {formatTime(line.time)}
                        </span>
                      )}
                    </div>

                    <div
                      className={`max-w-[86%] sm:max-w-[82%] px-4 py-3 text-[13.5px] leading-relaxed ${
                        isAgent
                          ? 'bg-slate-100 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800/90 text-slate-800 dark:text-slate-100 rounded-2xl rounded-tl-sm'
                          : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-medium rounded-2xl rounded-tr-sm shadow-sm'
                      }`}
                    >
                      <span>{displayText}</span>
                      {isStillTyping && (
                        <span className="inline-block w-1.5 h-3.5 bg-emerald-500 dark:bg-emerald-400 ml-1 align-middle animate-pulse rounded-xs" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Subtle end-of-call divider */}
            {stageState.callEnded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pt-2 flex items-center justify-center gap-3 text-[11px] text-slate-500"
              >
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800/80" />
                <span>Call completed · Outcome synced</span>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800/80" />
              </motion.div>
            )}
          </div>

          {/* Bottom Control Strip */}
          <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-slate-950/70 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlayPause}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer"
              >
                {isRunning ? <Pause size={13} /> : <Play size={13} />}
                <span>{isRunning ? 'Pause' : stageState.callEnded ? 'Play Again' : 'Resume'}</span>
              </button>

              {!stageState.callEnded && (
                <button
                  type="button"
                  onClick={handleSkipToEnd}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 text-xs transition-colors cursor-pointer"
                  title="Jump directly to completed booking state"
                >
                  <SkipForward size={13} />
                  <span className="hidden sm:inline">Skip to result</span>
                </button>
              )}

              {mode === 'audio' && config.hasFullSyncedAudio && (
                <>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  >
                    {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  </button>
                  <button
                    type="button"
                    onClick={handleCycleSpeed}
                    className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white tabular-nums cursor-pointer"
                    title="Change playback speed"
                  >
                    {playbackRate}x
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] text-slate-500 font-mono tabular-nums hidden sm:inline">
                Turn {Math.min(visibleLines.length, activeLines.length)} / {activeLines.length}
              </span>
              <button
                type="button"
                onClick={handleCopyTranscript}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                title="Copy full transcript"
              >
                {copied ? <Check size={13} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: What Agent Is Doing + Live Call Log */}
        <div className="lg:col-span-5 bg-white dark:bg-[#090D16] border border-slate-200 dark:border-slate-800/90 rounded-2xl overflow-hidden flex flex-col h-[560px] sm:h-[600px] shadow-md dark:shadow-2xl transition-colors">
          {/* Top Execution Panel */}
          <div ref={rightScrollRef} className="flex-1 overflow-y-auto p-5 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                What {config.agentName} is doing
              </span>
              <span className="text-[11px] font-mono text-slate-500 truncate">
                {config.stackLabel}
              </span>
            </div>

            {/* Live Stage Content */}
            <div className="space-y-3.5 flex-1">
              {/* Stage 0: Initial Listening State */}
              {!stageState.showIntent && (
                <motion.div
                  key="listening"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 py-3 text-sm text-slate-500 dark:text-slate-400"
                >
                  <div className="flex items-end gap-0.5 h-3.5">
                    <span className="w-0.5 h-2 bg-emerald-500/80 dark:bg-emerald-400/80 rounded-full animate-pulse" />
                    <span className="w-0.5 h-3.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-pulse [animation-delay:150ms]" />
                    <span className="w-0.5 h-2.5 bg-emerald-500/80 dark:bg-emerald-400/80 rounded-full animate-pulse [animation-delay:300ms]" />
                  </div>
                  <span>Listening to the {config.callerRoleLabel.toLowerCase()}...</span>
                </motion.div>
              )}

              {/* Stage 1: Intent Detected */}
              <AnimatePresence>
                {stageState.showIntent && (
                  <motion.div
                    key="intent"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>Intent:</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{config.intentLabel}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{config.extractedHint}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stage 2: Checking Backend Tool / Calendar */}
              <AnimatePresence>
                {stageState.isChecking && (
                  <motion.div
                    key="checking"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <Loader2 size={14} className="text-emerald-600 dark:text-emerald-400 animate-spin shrink-0" />
                    <span>{config.checkingLabel}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stage 3: Live Availability / Slot Selection Card */}
              <AnimatePresence>
                {stageState.showSlots && !stageState.showConfirmed && (
                  <motion.div
                    key="slots"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-xl bg-slate-50 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <Calendar size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{config.slotsTitle}</span>
                    </div>

                    <div className="space-y-2">
                      {config.slots.map((slot) => {
                        const isSelected = stageState.slotSelected && slot.id === config.selectedSlotId;
                        const isUnavailable = slot.status === 'unavailable';

                        return (
                          <div
                            key={slot.id}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-xs transition-all duration-300 ${
                              isSelected
                                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 dark:border-emerald-500/50 text-emerald-950 dark:text-emerald-100'
                                : isUnavailable
                                  ? 'bg-slate-100/70 dark:bg-slate-950/60 border-slate-200/80 dark:border-slate-800/60 text-slate-400 dark:text-slate-500'
                                  : 'bg-white dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <Clock
                                size={12}
                                className={
                                  isSelected
                                    ? 'text-emerald-600 dark:text-emerald-400 shrink-0'
                                    : isUnavailable
                                      ? 'text-slate-400 dark:text-slate-600 shrink-0'
                                      : 'text-slate-500 dark:text-slate-400 shrink-0'
                                }
                              />
                              <span
                                className={`font-medium tabular-nums ${
                                  isUnavailable ? 'line-through' : ''
                                }`}
                              >
                                {slot.label}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {isSelected ? (
                                <>
                                  <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">Selected</span>
                                  <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                                </>
                              ) : (
                                <span
                                  className={`text-[11px] ${
                                    isUnavailable ? 'text-slate-400 dark:text-slate-600' : 'text-slate-500 dark:text-slate-400'
                                  }`}
                                >
                                  {slot.sublabel}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stage 4: Structured Confirmation Card */}
              <AnimatePresence>
                {stageState.showConfirmed && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-emerald-300 dark:border-emerald-500/30 p-4 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{config.confirmationTitle}</span>
                    </div>

                    <div className="divide-y divide-slate-200 dark:divide-slate-800/80 text-xs">
                      {config.confirmationFields.map((field) => (
                        <div
                          key={field.label}
                          className="py-2 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                        >
                          <span className="text-slate-500 dark:text-slate-400 shrink-0">{field.label}</span>
                          <span className="text-slate-900 dark:text-slate-100 font-medium text-right tabular-nums">
                            {field.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stage 5: Automated Follow-Up Actions */}
              <AnimatePresence>
                {stageState.showActions && (
                  <motion.div
                    key="actions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-2 pt-1"
                  >
                    {config.followUpActions.map((action, index) => (
                      <motion.div
                        key={action.id}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.28, delay: index * 0.14 }}
                        className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <Check size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{action.label}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Section: Live Call Log */}
          <div className="border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-slate-950/75 p-5 shrink-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                Call log
              </span>
              <span className="text-[11px] text-slate-500 tabular-nums">
                {stageState.callEnded ? 'Updated live' : 'Recent calls'}
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800/70">
              <AnimatePresence initial={false}>
                {callLogRows.map((entry) => (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={entry.isCurrent ? { opacity: 0, y: -10 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 ${
                      entry.isCurrent ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {entry.isCurrent && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />
                        )}
                        <span className="text-xs font-semibold truncate">{entry.caller}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">{entry.detail}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span
                        className={`text-[11px] font-semibold block ${
                          entry.isCurrent ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {entry.status}
                      </span>
                      <span className="text-[10px] text-slate-500 tabular-nums">{entry.timeLabel}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
