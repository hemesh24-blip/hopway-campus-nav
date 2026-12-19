import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Map as MapIcon,
  Compass,
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Building2,
  Bookmark,
  History,
  AlertTriangle,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Crosshair,
  Accessibility,
  Share2,
  QrCode,
  HeartPulse,
  Sparkles,
  Sun,
  Moon,
  CheckCircle2,
  Navigation,
  Plus,
  Trash2,
  ExternalLink,
  Award,
  Route as RouteIcon,
  Clock,
  Footprints,
  Search,
  Layers,
  ChevronRight
} from 'lucide-react';

// ============================================================================
// SIR MVIT CAMPUS CONFIGURATION (Hunasamaranahalli, Bengaluru)
// Coordinates: ~13.1510 N, 77.6095 E
// ============================================================================
const SIR_MVIT_CENTER = { lat: 13.1510, lng: 77.6095 };

const INITIAL_NODES = [
  {
    id: 'gate',
    name: 'Main Gate (NH-44)',
    category: 'gate',
    lat: 13.1492,
    lng: 77.6088,
    x: 18,
    y: 84,
    timings: '24 Hours Open',
    description: 'Primary campus entrance off NH-44 Airport Road with security checkpoint.'
  },
  {
    id: 'roundabout',
    name: 'MVIT Statue Roundabout',
    category: 'landmark',
    lat: 13.1501,
    lng: 77.6092,
    x: 28,
    y: 68,
    timings: '24 Hours Open',
    description: 'Central campus junction featuring the Sir M. Visvesvaraya monument.'
  },
  {
    id: 'bus_bay',
    name: 'College Bus Bay',
    category: 'transport',
    lat: 13.1497,
    lng: 77.6084,
    x: 13,
    y: 73,
    timings: '06:30 AM – 08:30 PM',
    description: 'BMTC and college shuttle boarding zone near the main entrance.'
  },
  {
    id: 'parking',
    name: 'Student Parking Zone',
    category: 'parking',
    lat: 13.1504,
    lng: 77.6083,
    x: 15,
    y: 54,
    timings: '07:00 AM – 09:00 PM',
    description: 'Two-wheeler and four-wheeler parking area for students and visitors.'
  },
  {
    id: 'admin',
    name: 'Administrative Block',
    category: 'admin',
    lat: 13.1509,
    lng: 77.6096,
    x: 42,
    y: 56,
    timings: '09:00 AM – 05:30 PM',
    description: 'Principal office, admissions cell, accounts, and academic administration.'
  },
  {
    id: 'medical',
    name: 'Campus Medical Centre',
    category: 'medical',
    lat: 13.1506,
    lng: 77.6102,
    x: 53,
    y: 65,
    timings: '24/7 First Aid & On-Call',
    description: 'Emergency first-aid room, basic care, and ambulance coordination.'
  },
  {
    id: 'placement',
    name: 'Training & Placement Cell',
    category: 'admin',
    lat: 13.1512,
    lng: 77.6089,
    x: 34,
    y: 44,
    timings: '09:00 AM – 05:00 PM',
    description: 'Placement drives, interview halls, and career guidance center.'
  },
  {
    id: 'library',
    name: 'Central Library',
    category: 'library',
    lat: 13.1516,
    lng: 77.6098,
    x: 50,
    y: 41,
    timings: '08:30 AM – 08:00 PM',
    description: 'Reference books, VTU journals, digital library terminals, and reading hall.'
  },
  {
    id: 'cse_block',
    name: 'CSE & ISE Block',
    category: 'lab',
    lat: 13.1520,
    lng: 77.6104,
    x: 64,
    y: 33,
    timings: '08:00 AM – 06:00 PM',
    description: 'Computer Science & Information Science labs, lecture halls, and faculty rooms.'
  },
  {
    id: 'ece_block',
    name: 'ECE & EEE Block',
    category: 'lab',
    lat: 13.1515,
    lng: 77.6111,
    x: 75,
    y: 44,
    timings: '08:00 AM – 06:00 PM',
    description: 'Electronics, VLSI, embedded systems, and electrical machines laboratories.'
  },
  {
    id: 'mech_block',
    name: 'Mechanical & Workshop',
    category: 'lab',
    lat: 13.1508,
    lng: 77.6115,
    x: 82,
    y: 58,
    timings: '08:00 AM – 05:30 PM',
    description: 'Mechanical engineering labs, CAD center, and manufacturing workshop.'
  },
  {
    id: 'civil_block',
    name: 'Civil & Biotech Block',
    category: 'lab',
    lat: 13.1523,
    lng: 77.6093,
    x: 45,
    y: 24,
    timings: '08:00 AM – 05:30 PM',
    description: 'Civil structural labs, surveying yard, and biotechnology research labs.'
  },
  {
    id: 'auditorium',
    name: 'Sir MVIT Auditorium',
    category: 'landmark',
    lat: 13.1518,
    lng: 77.6084,
    x: 27,
    y: 30,
    timings: '08:30 AM – 07:00 PM',
    description: 'Main seminar hall for cultural fests, tech talks, and convocations.'
  },
  {
    id: 'canteen',
    name: 'Main Campus Canteen',
    category: 'canteen',
    lat: 13.1502,
    lng: 77.6108,
    x: 66,
    y: 74,
    timings: '07:30 AM – 07:30 PM',
    description: 'South Indian meals, snacks, filter coffee, and student hangout spot.'
  },
  {
    id: 'boys_hostel',
    name: 'Boys Hostel Block',
    category: 'hostel',
    lat: 13.1526,
    lng: 77.6114,
    x: 82,
    y: 20,
    timings: 'Residents & Visitors (Pass)',
    description: 'Residential hostel accommodation and dining mess for male students.'
  },
  {
    id: 'girls_hostel',
    name: 'Girls Hostel Block',
    category: 'hostel',
    lat: 13.1528,
    lng: 77.6080,
    x: 20,
    y: 15,
    timings: 'Residents & Visitors (Pass)',
    description: 'Secure residential hostel complex with study lounge for women students.'
  },
  {
    id: 'cricket_ground',
    name: 'MVIT Cricket & Sports Ground',
    category: 'sports',
    lat: 13.1495,
    lng: 77.6119,
    x: 84,
    y: 82,
    timings: '06:00 AM – 06:30 PM',
    description: 'Main turf pitch, athletics track, and outdoor sports training ground.'
  },
  {
    id: 'basketball_court',
    name: 'Basketball & Indoor Court',
    category: 'sports',
    lat: 13.1511,
    lng: 77.6075,
    x: 14,
    y: 38,
    timings: '06:00 AM – 07:00 PM',
    description: 'Outdoor basketball court and indoor badminton/table tennis facility.'
  }
];

const INITIAL_EDGES = [
  { id: 'e1', from: 'gate', to: 'roundabout', distance: 120, hasStairs: false, closed: false },
  { id: 'e2', from: 'gate', to: 'bus_bay', distance: 85, hasStairs: false, closed: false },
  { id: 'e3', from: 'bus_bay', to: 'parking', distance: 110, hasStairs: false, closed: false },
  { id: 'e4', from: 'roundabout', to: 'parking', distance: 130, hasStairs: false, closed: false },
  { id: 'e5', from: 'roundabout', to: 'admin', distance: 140, hasStairs: false, closed: false },
  { id: 'e6', from: 'roundabout', to: 'medical', distance: 195, hasStairs: false, closed: false },
  { id: 'e7', from: 'parking', to: 'placement', distance: 150, hasStairs: false, closed: false },
  { id: 'e8', from: 'parking', to: 'basketball_court', distance: 165, hasStairs: false, closed: false },
  { id: 'e9', from: 'admin', to: 'placement', distance: 115, hasStairs: false, closed: false },
  { id: 'e10', from: 'admin', to: 'library', distance: 145, hasStairs: true, closed: false },
  { id: 'e11', from: 'admin', to: 'medical', distance: 125, hasStairs: false, closed: false },
  { id: 'e12', from: 'placement', to: 'library', distance: 135, hasStairs: false, closed: false },
  { id: 'e13', from: 'placement', to: 'auditorium', distance: 140, hasStairs: false, closed: false },
  { id: 'e14', from: 'basketball_court', to: 'auditorium', distance: 155, hasStairs: false, closed: false },
  { id: 'e15', from: 'auditorium', to: 'girls_hostel', distance: 175, hasStairs: false, closed: false },
  { id: 'e16', from: 'auditorium', to: 'civil_block', distance: 160, hasStairs: false, closed: false },
  { id: 'e17', from: 'girls_hostel', to: 'civil_block', distance: 190, hasStairs: false, closed: false },
  { id: 'e18', from: 'library', to: 'civil_block', distance: 150, hasStairs: true, closed: false },
  { id: 'e19', from: 'library', to: 'cse_block', distance: 140, hasStairs: false, closed: false },
  { id: 'e20', from: 'civil_block', to: 'cse_block', distance: 165, hasStairs: false, closed: false },
  { id: 'e21', from: 'cse_block', to: 'ece_block', distance: 130, hasStairs: false, closed: false },
  { id: 'e22', from: 'cse_block', to: 'boys_hostel', distance: 170, hasStairs: true, closed: false },
  { id: 'e23', from: 'ece_block', to: 'boys_hostel', distance: 185, hasStairs: false, closed: false },
  { id: 'e24', from: 'ece_block', to: 'mech_block', distance: 135, hasStairs: false, closed: false },
  { id: 'e25', from: 'medical', to: 'canteen', distance: 145, hasStairs: false, closed: false },
  { id: 'e26', from: 'cse_block', to: 'canteen', distance: 210, hasStairs: false, closed: false },
  { id: 'e27', from: 'ece_block', to: 'canteen', distance: 175, hasStairs: false, closed: false },
  { id: 'e28', from: 'mech_block', to: 'canteen', distance: 160, hasStairs: false, closed: false },
  { id: 'e29', from: 'canteen', to: 'cricket_ground', distance: 155, hasStairs: false, closed: false },
  { id: 'e30', from: 'mech_block', to: 'cricket_ground', distance: 190, hasStairs: false, closed: false }
];

const APPROVED_STAFF_EMAILS = [
  'hod.cse@sirmvit.edu',
  'admin@sirmvit.edu',
  'staff@sirmvit.edu'
];

const BFS_PSEUDOCODE = [
  '1. queue = [start], visited = {start}, parent = {start: null}',
  '2. while queue is not empty:',
  '3.     current = queue.dequeue()',
  '4.     if current == goal: return reconstructPath(parent, goal)',
  '5.     for each neighbor edge of current:',
  '6.         if edge.closed or (accessibilityMode && edge.hasStairs): continue',
  '7.         if neighbor not in visited: visited.add(neighbor); parent[neighbor] = current; queue.enqueue(neighbor)'
];

// ============================================================================
// FROM-SCRATCH BFS ENGINE (FIFO Queue + visited Set + parent Map)
// Time Complexity: O(V + E) | Space Complexity: O(V)
// ============================================================================
function buildAdjacencyList(nodes, edges, options = {}) {
  const { accessibilityMode = false } = options;
  const adj = new Map();
  nodes.forEach((n) => adj.set(n.id, []));

  edges.forEach((edge) => {
    if (edge.closed) return;
    if (accessibilityMode && edge.hasStairs) return;
    if (!adj.has(edge.from) || !adj.has(edge.to)) return;

    adj.get(edge.from).push({
      to: edge.to,
      distance: Number(edge.distance) || 100,
      hasStairs: Boolean(edge.hasStairs),
      edgeId: edge.id
    });
    adj.get(edge.to).push({
      to: edge.from,
      distance: Number(edge.distance) || 100,
      hasStairs: Boolean(edge.hasStairs),
      edgeId: edge.id
    });
  });

  return adj;
}

function runBFSFromScratch(nodes, edges, startId, goalId, options = {}) {
  if (!startId || !goalId) {
    return { found: false, path: [], hops: 0, distanceMeters: 0, walkMinutes: 0, steps: [] };
  }

  const adj = buildAdjacencyList(nodes, edges, options);
  if (!adj.has(startId) || !adj.has(goalId)) {
    return { found: false, path: [], hops: 0, distanceMeters: 0, walkMinutes: 0, steps: [] };
  }

  // FIFO Queue implemented with an array + head pointer for O(1) dequeue
  const queue = [startId];
  let head = 0;

  const visited = new Set([startId]);
  const parent = new Map();
  parent.set(startId, null);

  const levelMap = new Map();
  levelMap.set(startId, 0);

  const steps = [
    {
      line: 0,
      current: null,
      neighbor: null,
      queue: [...queue.slice(head)],
      visited: Array.from(visited),
      levelMap: Object.fromEntries(levelMap),
      description: `Initialized BFS at ${startId} (Level 0).`
    }
  ];

  let foundGoal = false;

  while (head < queue.length) {
    const current = queue[head++];
    const currentQueueSnapshot = [...queue.slice(head)];

    steps.push({
      line: 2,
      current,
      neighbor: null,
      queue: [current, ...currentQueueSnapshot],
      visited: Array.from(visited),
      levelMap: Object.fromEntries(levelMap),
      description: `Dequeued ${current} (Hop Level ${levelMap.get(current) ?? 0}).`
    });

    if (current === goalId) {
      foundGoal = true;
      steps.push({
        line: 3,
        current,
        neighbor: null,
        queue: [...currentQueueSnapshot],
        visited: Array.from(visited),
        levelMap: Object.fromEntries(levelMap),
        description: `Reached destination ${goalId} with minimum hops!`
      });
      break;
    }

    const neighbors = adj.get(current) || [];
    for (let i = 0; i < neighbors.length; i++) {
      const edgeInfo = neighbors[i];
      const nextNode = edgeInfo.to;

      steps.push({
        line: 4,
        current,
        neighbor: nextNode,
        queue: [...currentQueueSnapshot],
        visited: Array.from(visited),
        levelMap: Object.fromEntries(levelMap),
        description: `Inspecting walkway from ${current} to ${nextNode} (${edgeInfo.distance}m).`
      });

      if (!visited.has(nextNode)) {
        visited.add(nextNode);
        parent.set(nextNode, current);
        levelMap.set(nextNode, (levelMap.get(current) || 0) + 1);
        queue.push(nextNode);

        steps.push({
          line: 6,
          current,
          neighbor: nextNode,
          queue: [...queue.slice(head)],
          visited: Array.from(visited),
          levelMap: Object.fromEntries(levelMap),
          description: `Marked ${nextNode} visited (Level ${levelMap.get(nextNode)}) and enqueued.`
        });
      }
    }
  }

  if (!foundGoal) {
    return {
      found: false,
      path: [],
      hops: 0,
      distanceMeters: 0,
      walkMinutes: 0,
      steps
    };
  }

  const path = [];
  let trace = goalId;
  while (trace !== null && trace !== undefined) {
    path.push(trace);
    trace = parent.get(trace) ?? null;
  }
  path.reverse();

  let distanceMeters = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const u = path[i];
    const v = path[i + 1];
    const edgeMatch = (adj.get(u) || []).find((item) => item.to === v);
    distanceMeters += edgeMatch ? edgeMatch.distance : 120;
  }

  const hops = Math.max(0, path.length - 1);
  // Average campus brisk walking pace: ~80 meters/minute
  const walkMinutes = Math.max(1, Math.round(distanceMeters / 80));

  return {
    found: true,
    path,
    hops,
    distanceMeters,
    walkMinutes,
    steps
  };
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ============================================================================
// REUSABLE TRAVEL-MAP LOGIN BACKGROUND (<MapBackground />)
// ============================================================================
function MapBackground({ darkMode = false }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePref = () => setReducedMotion(Boolean(mq.matches));
    updatePref();
    if (mq.addEventListener) {
      mq.addEventListener('change', updatePref);
      return () => mq.removeEventListener('change', updatePref);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setParallax({ x: 0, y: 0 });
      return;
    }
    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * -14;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * -14;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  const baseBg = darkMode ? '#0D131A' : '#F7F5F0';
  const contourStroke = darkMode ? 'rgba(237, 237, 237, 0.08)' : 'rgba(17, 17, 17, 0.08)';
  const gridStroke = darkMode ? 'rgba(237, 237, 237, 0.035)' : 'rgba(17, 17, 17, 0.04)';
  const roadStroke = darkMode ? 'rgba(237, 237, 237, 0.07)' : 'rgba(17, 17, 17, 0.075)';
  const iconStroke = darkMode ? 'rgba(237, 237, 237, 0.24)' : 'rgba(17, 17, 17, 0.26)';
  const accent = '#0F766E';
  const glowCenter = darkMode ? 'rgba(13, 19, 26, 0.92)' : 'rgba(247, 245, 240, 0.92)';
  const glowEdge = darkMode ? 'rgba(13, 19, 26, 0)' : 'rgba(247, 245, 240, 0)';

  const trailPathD =
    'M 8 88 C 20 82, 24 68, 36 62 C 48 56, 52 44, 64 36 C 76 28, 82 18, 93 11';

  const pinStops = [
    { x: 14, y: 84, delay: '0s' },
    { x: 36, y: 62, delay: '2.4s' },
    { x: 64, y: 36, delay: '4.8s' },
    { x: 91, y: 12, delay: '7.2s' }
  ];

  const stepDots = [
    { x: 21, y: 76, delay: '1.1s' },
    { x: 28, y: 69, delay: '1.8s' },
    { x: 45, y: 55, delay: '3.3s' },
    { x: 54, y: 46, delay: '4.1s' },
    { x: 73, y: 28, delay: '5.7s' },
    { x: 82, y: 20, delay: '6.5s' }
  ];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: baseBg
      }}
    >
      <style>{`
        @keyframes hopWayTrailDraw {
          0% { stroke-dashoffset: 160; opacity: 0.45; }
          65% { stroke-dashoffset: 0; opacity: 0.85; }
          100% { stroke-dashoffset: 0; opacity: 0.45; }
        }
        @keyframes hopWayPinSettle {
          0%, 100% { transform: translateY(0px); opacity: 0.72; }
          50% { transform: translateY(-2.5px); opacity: 1; }
        }
        @keyframes hopWayMarkerGlide {
          0% { offset-distance: 0%; opacity: 0.9; }
          90% { offset-distance: 100%; opacity: 0.9; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        .hopway-trail-anim {
          stroke-dasharray: 4 5;
          stroke-dashoffset: 0;
          animation: hopWayTrailDraw 12s ease-in-out infinite;
        }
        .hopway-pin-anim {
          animation: hopWayPinSettle 12s ease-in-out infinite;
        }
        .hopway-glider-anim {
          offset-path: path('${trailPathD}');
          animation: hopWayMarkerGlide 12s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hopway-trail-anim,
          .hopway-pin-anim,
          .hopway-glider-anim {
            animation: none !important;
          }
        }
      `}</style>

      <div
        className="absolute inset-0 transition-colors duration-200"
        style={{ backgroundColor: baseBg }}
      />

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] transition-transform duration-300 ease-out"
        style={{
          transform: reducedMotion
            ? 'translate3d(0px, 0px, 0px)'
            : `translate3d(${parallax.x}px, ${parallax.y}px, 0px)`
        }}
      >
        <defs>
          <pattern id="hopway-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke={gridStroke}
              strokeWidth="0.28"
            />
          </pattern>
        </defs>

        <rect width="100" height="100" fill="url(#hopway-grid)" />

        <path
          d="M -5 78 Q 28 74 52 52 T 105 22"
          fill="none"
          stroke={roadStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 16 -5 Q 24 34 46 58 T 86 105"
          fill="none"
          stroke={roadStroke}
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M 55 -5 Q 62 28 84 48 T 105 64"
          fill="none"
          stroke={roadStroke}
          strokeWidth="0.8"
          strokeLinecap="round"
        />

        <path
          d="M -6 18 C 14 8, 28 24, 46 14 C 62 6, 80 16, 106 9"
          fill="none"
          stroke={contourStroke}
          strokeWidth="0.55"
        />
        <path
          d="M -6 32 C 18 24, 32 38, 52 28 C 70 20, 84 32, 106 25"
          fill="none"
          stroke={contourStroke}
          strokeWidth="0.5"
        />
        <path
          d="M -6 56 C 16 48, 36 66, 58 54 C 76 44, 88 58, 106 50"
          fill="none"
          stroke={contourStroke}
          strokeWidth="0.55"
        />
        <path
          d="M -6 74 C 22 66, 38 84, 62 72 C 80 62, 92 74, 106 68"
          fill="none"
          stroke={contourStroke}
          strokeWidth="0.5"
        />

        <path
          d={trailPathD}
          fill="none"
          stroke={accent}
          strokeWidth="0.9"
          strokeLinecap="round"
          className={!reducedMotion ? 'hopway-trail-anim' : ''}
          style={reducedMotion ? { strokeDasharray: '3.5 4.5', opacity: 0.7 } : undefined}
        />

        {stepDots.map((dot, idx) => (
          <circle
            key={`step-${idx}`}
            cx={dot.x}
            cy={dot.y}
            r="0.85"
            fill={accent}
            opacity="0.65"
            className={!reducedMotion ? 'hopway-pin-anim' : ''}
            style={{ animationDelay: dot.delay }}
          />
        ))}

        {pinStops.map((pin, idx) => (
          <g
            key={`pin-${idx}`}
            transform={`translate(${pin.x}, ${pin.y})`}
            className={!reducedMotion ? 'hopway-pin-anim' : ''}
            style={{ animationDelay: pin.delay }}
          >
            <circle cx="0" cy="-1.6" r="1.9" fill={accent} />
            <circle cx="0" cy="-1.6" r="0.7" fill={baseBg} />
            <path d="M -1.2 -0.2 L 0 1.8 L 1.2 -0.2 Z" fill={accent} />
          </g>
        ))}

        {!reducedMotion && (
          <circle
            cx="0"
            cy="0"
            r="1.45"
            fill={accent}
            stroke={baseBg}
            strokeWidth="0.55"
            className="hopway-glider-anim"
          />
        )}
      </svg>

      <div className="hidden sm:block absolute top-6 left-7" style={{ color: iconStroke }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 6.5C2 5.7 2.7 5 3.5 5H9a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H3.5A1.5 1.5 0 0 1 2 15V6.5Z" />
          <path d="M22 6.5c0-.8-.7-1.5-1.5-1.5H15a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5V6.5Z" />
        </svg>
      </div>

      <div className="hidden md:block absolute top-8 right-10" style={{ color: iconStroke }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="3" width="14" height="18" rx="1.5" />
          <path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" />
        </svg>
      </div>

      <div className="hidden md:block absolute top-1/2 left-6 -translate-y-1/2" style={{ color: iconStroke }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="9" r="5" />
          <path d="M12 14v7M9.5 21h5" />
        </svg>
      </div>

      <div className="hidden lg:block top-1/2 right-7 -translate-y-1/2 absolute" style={{ color: iconStroke }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 3h4M11 3v5.5L6.5 17a2 2 0 0 0 1.8 3h7.4a2 2 0 0 0 1.8-3L13 8.5V3" />
          <path d="M8.5 14.5h7" />
        </svg>
      </div>

      <div className="hidden sm:block bottom-14 left-8 absolute" style={{ color: iconStroke }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="4" width="14" height="13" rx="2" />
          <path d="M5 13h14M8 17v2.5M16 17v2.5M8.5 15.5h.01M15.5 15.5h.01" />
        </svg>
      </div>

      <div className="hidden lg:block bottom-16 right-28 absolute" style={{ color: iconStroke }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" />
          <path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M8 5.5c0-1 1-1.5 1-2.5M12 5.5c0-1 1-1.5 1-2.5" />
        </svg>
      </div>

      <div
        className="bottom-4 right-4 absolute flex items-center gap-2 text-[11px] font-medium"
        style={{ color: iconStroke }}
      >
        <span className="hidden sm:inline-flex items-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
            <line x1="12" y1="5" x2="12" y2="19" />
            <circle cx="12" cy="12" r="2.5" />
          </svg>
        </span>
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-current">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5 12 2" />
          </svg>
        </span>
      </div>

      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowCenter} 0%, ${glowEdge} 58%)`
        }}
      />
    </div>
  );
}

// ============================================================================
// REUSABLE SIR MVIT CAMPUS MAP VISUALIZER
// ============================================================================
function SirMvitCampusCanvas({
  nodes,
  edges,
  highlightPath = [],
  visualizerState = null,
  satelliteMode = false,
  selectedNodeId = null,
  onSelectNode = null,
  compact = false,
  bouncingProgress = 0
}) {
  const nodeMap = useMemo(() => {
    const map = new Map();
    nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [nodes]);

  const highlightSet = useMemo(() => new Set(highlightPath), [highlightPath]);
  const highlightEdgeSet = useMemo(() => {
    const set = new Set();
    for (let i = 0; i < highlightPath.length - 1; i++) {
      set.add(`${highlightPath[i]}--${highlightPath[i + 1]}`);
      set.add(`${highlightPath[i + 1]}--${highlightPath[i]}`);
    }
    return set;
  }, [highlightPath]);

  const bouncingCoord = useMemo(() => {
    if (!highlightPath || highlightPath.length < 2) return null;
    const clamped = Math.max(0, Math.min(0.9999, bouncingProgress));
    const totalSegments = highlightPath.length - 1;
    const scaled = clamped * totalSegments;
    const segIdx = Math.min(totalSegments - 1, Math.floor(scaled));
    const localT = scaled - segIdx;
    const a = nodeMap.get(highlightPath[segIdx]);
    const b = nodeMap.get(highlightPath[segIdx + 1]);
    if (!a || !b) return null;
    return {
      x: a.x + (b.x - a.x) * localT,
      y: a.y + (b.y - a.y) * localT
    };
  }, [highlightPath, bouncingProgress, nodeMap]);

  const getNodeFill = (nodeId) => {
    if (highlightSet.has(nodeId)) return '#0F766E';
    if (visualizerState) {
      if (visualizerState.current === nodeId) return '#FFFFFF';
      if (visualizerState.visited && visualizerState.visited.includes(nodeId)) {
        return '#0F766E';
      }
      return '#D4D4D4';
    }
    if (selectedNodeId === nodeId) return '#0F766E';
    return '#111111';
  };

  const bgClass = satelliteMode
    ? 'bg-[#111111]'
    : 'bg-[#F5F5F5] dark:bg-[#0F0F0F]';

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${bgClass}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <path
          d="M 0 92 Q 50 90 100 93"
          stroke={satelliteMode ? '#333333' : '#E0E0E0'}
          strokeWidth="3.2"
          fill="none"
        />
        <text
          x="50"
          y="96.5"
          textAnchor="middle"
          fontSize="2.0"
          fill="#737373"
          fontWeight="500"
        >
          NH-44 (SIR MVIT, 13.1510°N, 77.6095°E)
        </text>

        <ellipse
          cx="84"
          cy="82"
          rx="10"
          ry="7.5"
          fill={satelliteMode ? '#1A1A1A' : '#ECECEC'}
          stroke={satelliteMode ? '#333333' : '#D4D4D4'}
          strokeWidth="0.4"
        />

        <rect
          x="9.5"
          y="34"
          width="9"
          height="7.5"
          rx="0.5"
          fill={satelliteMode ? '#1A1A1A' : '#ECECEC'}
          stroke={satelliteMode ? '#333333' : '#D4D4D4'}
          strokeWidth="0.4"
        />

        <circle
          cx="28"
          cy="68"
          r="3.2"
          fill={satelliteMode ? '#1A1A1A' : '#ECECEC'}
          stroke="#A3A3A3"
          strokeWidth="0.4"
        />

        {edges.map((edge) => {
          const a = nodeMap.get(edge.from);
          const b = nodeMap.get(edge.to);
          if (!a || !b) return null;

          const isHighlighted =
            highlightEdgeSet.has(`${edge.from}--${edge.to}`) ||
            highlightEdgeSet.has(`${edge.to}--${edge.from}`);

          return (
            <line
              key={edge.id}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={
                edge.closed
                  ? '#A3A3A3'
                  : isHighlighted
                  ? '#0F766E'
                  : satelliteMode
                  ? 'rgba(255,255,255,0.16)'
                  : 'rgba(17,17,17,0.14)'
              }
              strokeWidth={isHighlighted ? '1.2' : '0.45'}
              strokeDasharray={edge.closed ? '1 1.5' : edge.hasStairs ? '1.5 1' : undefined}
            />
          );
        })}

        {visualizerState && visualizerState.levelMap && (() => {
          const sourceNode = nodeMap.get(visualizerState.sourceId);
          if (!sourceNode) return null;
          const maxLevel = Math.max(1, ...Object.values(visualizerState.levelMap));
          return Array.from({ length: maxLevel }, (_, idx) => idx + 1).map((lvl) => (
            <circle
              key={lvl}
              cx={sourceNode.x}
              cy={sourceNode.y}
              r={lvl * 7.5}
              fill="none"
              stroke="#0F766E"
              strokeWidth="0.3"
              strokeDasharray="1 1.5"
              opacity="0.3"
            />
          ));
        })()}

        {nodes.map((node) => {
          const fill = getNodeFill(node.id);
          const isPathNode = highlightSet.has(node.id);
          const isCurrent = visualizerState && visualizerState.current === node.id;
          return (
            <g
              key={node.id}
              onClick={() => onSelectNode && onSelectNode(node.id)}
              className={onSelectNode ? 'cursor-pointer' : ''}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={isPathNode || selectedNodeId === node.id || isCurrent ? '1.7' : '1.25'}
                fill={fill}
                stroke={isCurrent ? '#0F766E' : '#FFFFFF'}
                strokeWidth={isCurrent ? '0.75' : '0.4'}
              />
              {!compact && (
                <text
                  x={node.x}
                  y={node.y - 2.3}
                  textAnchor="middle"
                  fontSize="1.95"
                  fontWeight="500"
                  fill={satelliteMode ? '#EDEDED' : '#111111'}
                >
                  {node.name.split(' (')[0]}
                </text>
              )}
            </g>
          );
        })}

        {bouncingCoord && (
          <circle
            cx={bouncingCoord.x}
            cy={bouncingCoord.y}
            r="1.35"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="0.7"
          />
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [authTab, setAuthTab] = useState('student');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const googleClientId = useMemo(() => {
    try {
      const globalEnv = globalThis.__HOPWAY_GOOGLE_CLIENT_ID__;
      if (typeof globalEnv === 'string' && globalEnv.trim()) {
        return globalEnv.trim();
      }
      if (typeof process !== 'undefined' && process.env) {
        return (
          process.env.VITE_GOOGLE_CLIENT_ID ||
          process.env.REACT_APP_GOOGLE_CLIENT_ID ||
          ''
        );
      }
    } catch {
      // Ignore environments without process/global env access
    }
    return '';
  }, []);

  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const [satelliteMode, setSatelliteMode] = useState(false);
  const [liveMapLayer, setLiveMapLayer] = useState('hybrid-overlay');
  const [mapZoom, setMapZoom] = useState(1);

  const [nodes] = useState(INITIAL_NODES);
  const [edges, setEdges] = useState(INITIAL_EDGES);

  const [sourceId, setSourceId] = useState('gate');
  const [destId, setDestId] = useState('cse_block');
  const [placeSearch, setPlaceSearch] = useState('');
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [scenicMode, setScenicMode] = useState(false);
  const [multiStopIds, setMultiStopIds] = useState(['gate', 'library', 'canteen', 'cse_block']);
  const [newStopId, setNewStopId] = useState('medical');
  const [showQrModal, setShowQrModal] = useState(false);
  const [bouncingProgress, setBouncingProgress] = useState(0);

  const [hopScore, setHopScore] = useState(140);
  const [badges, setBadges] = useState(['First Hop', 'Library Explorer']);
  const [savedRoutes, setSavedRoutes] = useState([
    { id: 'r1', from: 'gate', to: 'cse_block', label: 'Morning Class Hop' },
    { id: 'r2', from: 'boys_hostel', to: 'canteen', label: 'Breakfast Run' }
  ]);
  const [routeHistory, setRouteHistory] = useState([
    { id: 'h1', from: 'gate', to: 'library', hops: 3, distance: 405, time: '5 min' }
  ]);
  const [reports, setReports] = useState([
    {
      id: 'rep1',
      locationId: 'library',
      issue: 'Main staircase under cleaning; use ramp via Placement Cell.',
      status: 'Open',
      reporter: 'Student'
    }
  ]);
  const [reportLocationId, setReportLocationId] = useState('cse_block');
  const [reportText, setReportText] = useState('');
  const [wheelchairPref, setWheelchairPref] = useState(false);

  const [gpsCoords, setGpsCoords] = useState(null);
  const [geoLoading, setGeoLoading] = useState(false);

  const [visStartId, setVisStartId] = useState('gate');
  const [visGoalId, setVisGoalId] = useState('cse_block');
  const [visStepIdx, setVisStepIdx] = useState(0);
  const [visPlaying, setVisPlaying] = useState(false);
  const [visSpeedMs, setVisSpeedMs] = useState(750);

  const [adminFrom, setAdminFrom] = useState('gate');
  const [adminTo, setAdminTo] = useState('canteen');
  const [adminDist, setAdminDist] = useState(180);
  const [adminStairs, setAdminStairs] = useState(false);
  const [selectedMapNodeId, setSelectedMapNodeId] = useState('admin');

  const notify = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(''), 3200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const nodeLookup = useMemo(() => {
    const m = {};
    nodes.forEach((n) => {
      m[n.id] = n;
    });
    return m;
  }, [nodes]);

  // Compute primary BFS shortest route
  const bfsResult = useMemo(() => {
    const effectiveAccessibility = accessibilityMode || wheelchairPref;
    return runBFSFromScratch(nodes, edges, sourceId, destId, {
      accessibilityMode: effectiveAccessibility
    });
  }, [nodes, edges, sourceId, destId, accessibilityMode, wheelchairPref]);

  // Compute multi-stop chained BFS route
  const multiStopResult = useMemo(() => {
    if (!Array.isArray(multiStopIds) || multiStopIds.length < 2) {
      return { valid: false, combinedPath: [], totalHops: 0, totalMeters: 0, totalMinutes: 0 };
    }
    const effectiveAccessibility = accessibilityMode || wheelchairPref;
    const combinedPath = [];
    let totalHops = 0;
    let totalMeters = 0;
    let totalMinutes = 0;

    for (let i = 0; i < multiStopIds.length - 1; i++) {
      const leg = runBFSFromScratch(nodes, edges, multiStopIds[i], multiStopIds[i + 1], {
        accessibilityMode: effectiveAccessibility
      });
      if (!leg.found) {
        return { valid: false, combinedPath: [], totalHops: 0, totalMeters: 0, totalMinutes: 0 };
      }
      if (i === 0) combinedPath.push(...leg.path);
      else combinedPath.push(...leg.path.slice(1));
      totalHops += leg.hops;
      totalMeters += leg.distanceMeters;
      totalMinutes += leg.walkMinutes;
    }

    return { valid: true, combinedPath, totalHops, totalMeters, totalMinutes };
  }, [nodes, edges, multiStopIds, accessibilityMode, wheelchairPref]);

  // Active path rendered on the campus map
  const activeMapPath = useMemo(() => {
    if (scenicMode && multiStopResult.valid) return multiStopResult.combinedPath;
    return bfsResult.found ? bfsResult.path : [];
  }, [scenicMode, multiStopResult, bfsResult]);

  // Animate marker along active route
  useEffect(() => {
    if (!activeMapPath || activeMapPath.length < 2) {
      setBouncingProgress(0);
      return undefined;
    }
    const timer = setInterval(() => {
      setBouncingProgress((p) => (p >= 0.99 ? 0 : p + 0.015));
    }, 60);
    return () => clearInterval(timer);
  }, [activeMapPath]);

  // BFS Visualizer trace & state
  const visualizerTrace = useMemo(() => {
    return runBFSFromScratch(nodes, edges, visStartId, visGoalId, {
      accessibilityMode: accessibilityMode || wheelchairPref
    });
  }, [nodes, edges, visStartId, visGoalId, accessibilityMode, wheelchairPref]);

  useEffect(() => {
    setVisStepIdx(0);
    setVisPlaying(false);
  }, [visStartId, visGoalId]);

  useEffect(() => {
    if (!visPlaying) return undefined;
    if (visStepIdx >= visualizerTrace.steps.length - 1) {
      setVisPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setVisStepIdx((idx) => Math.min(visualizerTrace.steps.length - 1, idx + 1));
    }, visSpeedMs);
    return () => clearTimeout(timer);
  }, [visPlaying, visStepIdx, visSpeedMs, visualizerTrace.steps.length]);

  const currentVisStep = visualizerTrace.steps[visStepIdx] || visualizerTrace.steps[0] || null;
  const visualizerCanvasState = useMemo(() => {
    if (!currentVisStep) return null;
    const isFinal =
      visStepIdx === visualizerTrace.steps.length - 1 && visualizerTrace.found;
    return {
      sourceId: visStartId,
      current: currentVisStep.current,
      visited: currentVisStep.visited || [],
      queue: currentVisStep.queue || [],
      levelMap: currentVisStep.levelMap || {},
      highlightPath: isFinal ? visualizerTrace.path : []
    };
  }, [currentVisStep, visStepIdx, visualizerTrace, visStartId]);

  // Handle Google OAuth 2.0 redirect callback (#access_token=...)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get('access_token');
    const stateRole = hashParams.get('state') === 'staff' ? 'staff' : 'student';
    if (!accessToken) return;

    fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch Google profile');
        return res.json();
      })
      .then((profile) => {
        const email = (profile.email || '').toLowerCase();
        if (stateRole === 'staff') {
          const isApproved =
            APPROVED_STAFF_EMAILS.includes(email) || email.endsWith('@sirmvit.edu');
          if (!isApproved) {
            setAuthError('Access restricted to staff. Use an approved @sirmvit.edu account.');
            setAuthTab('staff');
            window.history.replaceState(null, '', window.location.pathname);
            return;
          }
        }
        setUser({
          name: profile.name || (stateRole === 'staff' ? 'Staff' : 'Student'),
          email: profile.email || '',
          role: stateRole,
          isGoogleAuth: true,
          avatar:
            profile.picture ||
            `https://api.dicebear.com/7.x/initials/svg?seed=${
              stateRole === 'staff' ? 'Staff' : 'Student'
            }`
        });
        setActiveTab('find-route');
        notify(`Signed in with Google (${stateRole === 'staff' ? 'Staff' : 'Student'}).`);
        window.history.replaceState(null, '', window.location.pathname);
      })
      .catch(() => {
        setAuthError('Could not complete Google Sign-In. Please try again.');
        window.history.replaceState(null, '', window.location.pathname);
      });
  }, [notify]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const cleanEmail = emailInput.trim().toLowerCase();

    if (authTab === 'staff') {
      const isApproved =
        APPROVED_STAFF_EMAILS.includes(cleanEmail) || cleanEmail.endsWith('@sirmvit.edu');
      if (!isApproved) {
        setAuthError('Access restricted to staff. Use an approved @sirmvit.edu staff account.');
        return;
      }
      setUser({
        name: 'Staff',
        email: cleanEmail,
        role: 'staff',
        isGoogleAuth: false,
        avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Staff'
      });
      setActiveTab('find-route');
      notify('Signed in as Staff.');
      return;
    }

    setUser({
      name: 'Student',
      email: cleanEmail || '',
      role: 'student',
      isGoogleAuth: false,
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Student'
    });
    setActiveTab('find-route');
    notify('Signed in as Student.');
  };

  const handleGoogleLogin = () => {
    setAuthError('');
    const clientId = googleClientId.trim();
    if (!clientId) {
      setAuthError('Google Sign-In is not configured yet. Please set VITE_GOOGLE_CLIENT_ID in the app environment.');
      return;
    }
    const redirectUri = `${window.location.origin}${window.location.pathname}`;
    const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authUrl.searchParams.set('client_id', clientId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('response_type', 'token');
    authUrl.searchParams.set('scope', 'openid email profile');
    authUrl.searchParams.set('state', authTab);
    authUrl.searchParams.set('prompt', 'select_account');
    window.location.href = authUrl.toString();
  };

  const handleSandboxContinue = () => {
    setAuthError('');
    const roleLabel = authTab === 'staff' ? 'Staff' : 'Student';
    setUser({
      name: roleLabel,
      email: '',
      role: authTab,
      isGoogleAuth: false,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${roleLabel}`
    });
    setActiveTab('find-route');
    notify(`Continuing as ${roleLabel}.`);
  };

  const handleLogout = () => {
    setUser(null);
    setAuthError('');
    notify('Logged out of HopWay.');
  };

  const handleUseExactLocation = () => {
    if (!navigator.geolocation) {
      setSourceId('roundabout');
      notify('Geolocation unavailable; snapped to MVIT Statue Roundabout.');
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setGpsCoords({ lat: latitude.toFixed(5), lng: longitude.toFixed(5) });

        let nearest = nodes[0];
        let minDist = Infinity;
        nodes.forEach((n) => {
          const d = haversineMeters(latitude, longitude, n.lat, n.lng);
          if (d < minDist) {
            minDist = d;
            nearest = n;
          }
        });

        setSourceId(nearest.id);
        setGeoLoading(false);
        notify(`Snapped to nearest Sir MVIT spot: ${nearest.name} (${Math.round(minDist)}m).`);
      },
      () => {
        setGpsCoords({ lat: '13.15010', lng: '77.60920' });
        setSourceId('roundabout');
        setGeoLoading(false);
        notify('Location permission skipped; snapped to MVIT Statue Roundabout.');
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  };

  const handleFindRouteClick = () => {
    if (!bfsResult.found) {
      notify('No reachable walkway path found with current filters.');
      return;
    }
    const newEntry = {
      id: `h-${Date.now()}`,
      from: sourceId,
      to: destId,
      hops: bfsResult.hops,
      distance: bfsResult.distanceMeters,
      time: `${bfsResult.walkMinutes} min`
    };
    setRouteHistory((prev) => [newEntry, ...prev.slice(0, 14)]);
    setHopScore((s) => s + 15);
    if (destId === 'library' && !badges.includes('Library Explorer')) {
      setBadges((b) => [...b, 'Library Explorer']);
    }
    if (destId === 'canteen' && !badges.includes('Canteen Champ')) {
      setBadges((b) => [...b, 'Canteen Champ']);
    }
    notify(`BFS found ${bfsResult.hops}-hop route (${bfsResult.distanceMeters}m). +15 Hop Score!`);
  };

  const handleSaveCurrentRoute = () => {
    if (!bfsResult.found) return;
    const item = {
      id: `save-${Date.now()}`,
      from: sourceId,
      to: destId,
      label: `${nodeLookup[sourceId]?.name} → ${nodeLookup[destId]?.name}`
    };
    setSavedRoutes((prev) => [item, ...prev]);
    notify('Route saved to Favourites.');
  };

  const handleShareRoute = () => {
    const names = activeMapPath.map((id) => nodeLookup[id]?.name || id).join(' -> ');
    const shareText = `HopWay Sir MVIT Route (${bfsResult.hops} hops, ${bfsResult.distanceMeters}m): ${names}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    notify('Route summary copied for sharing!');
  };

  const openInGoogleMaps = () => {
    const originNode = nodeLookup[sourceId] || nodes[0];
    const destNode = nodeLookup[destId] || nodes[1];
    const url = `https://www.google.com/maps/dir/?api=1&origin=${originNode.lat},${originNode.lng}&destination=${destNode.lat},${destNode.lng}&travelmode=walking`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    const newRep = {
      id: `rep-${Date.now()}`,
      locationId: reportLocationId,
      issue: reportText.trim(),
      status: 'Open',
      reporter: user?.isGoogleAuth ? user.name : user?.role === 'staff' ? 'Staff' : 'Student'
    };
    setReports((prev) => [newRep, ...prev]);
    setReportText('');
    setHopScore((s) => s + 10);
    notify('Campus report submitted (+10 Hop Score).');
  };

  const handleToggleEdgeClosed = (edgeId) => {
    setEdges((prev) =>
      prev.map((ed) => (ed.id === edgeId ? { ...ed, closed: !ed.closed } : ed))
    );
    notify('Walkway closure status updated; BFS will skip closed paths.');
  };

  const handleAddEdgeAdmin = (e) => {
    e.preventDefault();
    if (adminFrom === adminTo) {
      notify('Select two different campus locations for a walkway.');
      return;
    }
    const created = {
      id: `e-${Date.now()}`,
      from: adminFrom,
      to: adminTo,
      distance: Number(adminDist) || 120,
      hasStairs: Boolean(adminStairs),
      closed: false
    };
    setEdges((prev) => [...prev, created]);
    notify('New Sir MVIT walkway added to graph.');
  };

  const handleDeleteEdgeAdmin = (edgeId) => {
    setEdges((prev) => prev.filter((ed) => ed.id !== edgeId));
    notify('Walkway removed from graph.');
  };

  const navItems = [
    { id: 'home', label: 'Overview', icon: Compass },
    { id: 'find-route', label: 'Find Route', icon: RouteIcon },
    { id: 'live-map', label: 'Live Map', icon: MapIcon },
    { id: 'visualizer', label: 'BFS Visualizer', icon: Sparkles },
    { id: 'places', label: 'Campus Places', icon: Building2 },
    { id: 'saved', label: 'Saved Routes', icon: Bookmark },
    { id: 'history', label: 'Previous History', icon: History },
    { id: 'reports', label: 'Feedback & Reports', icon: AlertTriangle },
    { id: 'settings', label: 'Profile & Settings', icon: Settings },
    ...(user?.role === 'staff'
      ? [{ id: 'admin', label: 'Staff Admin', icon: ShieldCheck }]
      : [])
  ];

  // ==========================================================================
  // VIEW 1: LOGIN PAGE
  // ==========================================================================
  if (!user) {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 py-8 text-[#111111] dark:text-[#EDEDED] font-sans">
        <MapBackground darkMode={darkMode} />

        <div className="w-full max-w-sm flex justify-end">
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-white/90 dark:bg-[#141414]/90 border border-[#E5E5E5] dark:border-[#262626] text-xs font-medium text-[#111111] dark:text-[#EDEDED] hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F] transition-colors duration-150"
            aria-label="Toggle light or dark theme"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        <div className="w-full max-w-sm flex flex-col items-center">
          <div className="text-center mb-5">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0F766E]/10 text-[#0F766E] border border-[#0F766E]/25">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.6 6.5 12.5 6.5 12.5s6.5-7.9 6.5-12.5A6.5 6.5 0 0 0 12 2.5Z" />
                  <circle cx="12" cy="9" r="2" />
                  <path d="M10.5 16.5c.8.5 2.2.5 3 0" />
                </svg>
              </span>
              <h1 className="text-2xl font-semibold tracking-tight">HopWay</h1>
            </div>
            <p className="mt-1 text-sm text-[#666666] dark:text-[#A3A3A3]">
              Every step is a hop. Find the fewest.
            </p>
          </div>

          <div className="w-full rounded-[12px] bg-white dark:bg-[#141414] border border-[#E5E5E5] dark:border-[#262626] p-7">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-[8px] bg-[#F5F5F5] dark:bg-[#1F1F1F] border border-[#E5E5E5] dark:border-[#262626] mb-5">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('student');
                  setAuthError('');
                }}
                className={`py-1.5 rounded-[6px] text-xs font-medium transition-colors duration-150 ${
                  authTab === 'student'
                    ? 'bg-white dark:bg-[#0B0B0B] text-[#111111] dark:text-[#EDEDED] border border-[#E5E5E5] dark:border-[#333333]'
                    : 'text-[#666666] dark:text-[#A3A3A3] hover:text-[#111111] dark:hover:text-[#EDEDED]'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('staff');
                  setAuthError('');
                }}
                className={`py-1.5 rounded-[6px] text-xs font-medium transition-colors duration-150 ${
                  authTab === 'staff'
                    ? 'bg-white dark:bg-[#0B0B0B] text-[#111111] dark:text-[#EDEDED] border border-[#E5E5E5] dark:border-[#333333]'
                    : 'text-[#666666] dark:text-[#A3A3A3] hover:text-[#111111] dark:hover:text-[#EDEDED]'
                }`}
              >
                Staff
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-2.5 rounded-[8px] border border-[#E5E5E5] dark:border-[#333333] bg-[#F5F5F5] dark:bg-[#1F1F1F] text-[#111111] dark:text-[#EDEDED] text-xs">
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2 px-4 rounded-[8px] bg-white dark:bg-[#141414] border border-[#E5E5E5] dark:border-[#333333] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F] transition-colors duration-150 mb-2"
            >
              <span className="font-semibold">G</span>
              Continue with Google
            </button>

            <div className="flex items-center justify-end mb-3">
              <button
                type="button"
                onClick={handleSandboxContinue}
                className="text-[11px] font-medium text-[#0F766E] hover:underline"
              >
                Continue as {authTab === 'staff' ? 'Staff' : 'Student'}
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#555555] dark:text-[#A3A3A3] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={
                    authTab === 'staff' ? 'staff@sirmvit.edu' : 'student@sirmvit.edu'
                  }
                  className="w-full px-3 py-2 rounded-[8px] bg-[#FAFAFA] dark:bg-[#0B0B0B] border border-[#E5E5E5] dark:border-[#333333] text-sm focus:outline-none focus:border-[#0F766E]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555555] dark:text-[#A3A3A3] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-[8px] bg-[#FAFAFA] dark:bg-[#0B0B0B] border border-[#E5E5E5] dark:border-[#333333] text-sm focus:outline-none focus:border-[#0F766E]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 rounded-[8px] bg-[#0F766E] text-white font-medium text-sm hover:opacity-90 transition-opacity duration-150"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>

        <footer className="text-center text-xs text-[#666666] dark:text-[#A3A3A3]">
          Navigate your campus, one hop at a time.
        </footer>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 2: AUTHENTICATED DASHBOARD
  // ==========================================================================
  const filteredPlaces = nodes.filter(
    (n) =>
      n.name.toLowerCase().includes(placeSearch.toLowerCase()) ||
      n.category.toLowerCase().includes(placeSearch.toLowerCase()) ||
      n.description.toLowerCase().includes(placeSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] dark:bg-[#0B0B0B] text-[#111111] dark:text-[#EDEDED] font-sans flex flex-col">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#111111] text-white dark:bg-[#EDEDED] dark:text-[#111111] text-xs font-medium border border-[#E5E5E5] dark:border-[#333333]">
          {toastMsg}
        </div>
      )}

      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base">Location QR – {nodeLookup[sourceId]?.name}</h3>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-center space-y-2">
              <QrCode className="w-24 h-24 mx-auto text-teal-600 dark:text-teal-400" />
              <p className="text-xs font-mono text-slate-600 dark:text-slate-300 break-all">
                https://hopway.sirmvit.edu/?start={sourceId}
              </p>
              <p className="text-[11px] text-slate-500">
                Scanning sets {nodeLookup[sourceId]?.name} as your starting hop node.
              </p>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 h-14 bg-white dark:bg-[#111111] border-b border-[#E5E5E5] dark:border-[#262626] px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            className="p-1.5 rounded-lg hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F]"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-semibold text-sm tracking-tight">
            {navItems.find((i) => i.id === activeTab)?.label || 'HopWay'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="p-1.5 rounded-lg border border-[#E5E5E5] dark:border-[#262626] hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F]"
            title="Toggle dark/light mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <img
            src={user.avatar}
            alt={user.role === 'staff' ? 'Staff' : 'Student'}
            className="w-7 h-7 rounded-full border border-[#E5E5E5] dark:border-[#333333] object-cover"
          />
          <span className="hidden sm:inline text-xs font-medium text-[#555555] dark:text-[#A3A3A3]">
            {user.isGoogleAuth ? user.name : user.role === 'staff' ? 'Staff' : 'Student'}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="p-1.5 rounded-lg border border-[#E5E5E5] dark:border-[#262626] hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F]"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {sidebarOpen && (
          <aside className="w-56 shrink-0 bg-white dark:bg-[#111111] border-r border-[#E5E5E5] dark:border-[#262626] p-3 flex flex-col justify-between gap-4">
            <nav className="space-y-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors duration-150 ${
                      active
                        ? 'bg-[#0F766E]/10 text-[#0F766E] font-medium'
                        : 'text-[#555555] dark:text-[#A3A3A3] hover:bg-[#F5F5F5] dark:hover:bg-[#1F1F1F]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="rounded-lg border border-[#E5E5E5] dark:border-[#262626] p-3 text-xs space-y-1.5">
              <div className="flex items-center justify-between font-medium">
                <span>Role</span>
                <span className="text-[#0F766E]">
                  {user.isGoogleAuth ? user.name : user.role === 'staff' ? 'Staff' : 'Student'}
                </span>
              </div>
              <div className="flex items-center justify-between font-medium">
                <span>Hop Score</span>
                <span className="text-[#0F766E]">{hopScore} pts</span>
              </div>
            </div>
          </aside>
        )}

        <main className="flex-1 min-w-0 p-6 overflow-y-auto">
          {activeTab === 'home' && (
            <div className="space-y-6 max-w-[1100px] mx-auto">
              <div className="rounded-lg bg-white dark:bg-[#141414] border border-[#E5E5E5] dark:border-[#262626] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-semibold tracking-tight">
                    Welcome back, {user.isGoogleAuth ? user.name : user.role === 'staff' ? 'Staff' : 'Student'}
                  </h1>
                  <p className="text-sm text-[#666666] dark:text-[#A3A3A3] mt-1">
                    Find the fewest hops between any two Sir MVIT campus landmarks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('find-route')}
                  className="px-4 py-2 rounded-lg bg-[#0F766E] text-white font-medium text-sm hover:opacity-90 transition-opacity duration-150 shrink-0"
                >
                  Plan a Route
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg bg-white dark:bg-[#141414] p-5 border border-[#E5E5E5] dark:border-[#262626]">
                  <div className="text-xs text-[#666666] dark:text-[#A3A3A3]">Campus Nodes</div>
                  <div className="text-2xl font-semibold mt-1">{nodes.length}</div>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#141414] p-5 border border-[#E5E5E5] dark:border-[#262626]">
                  <div className="text-xs text-[#666666] dark:text-[#A3A3A3]">Active Walkways</div>
                  <div className="text-2xl font-semibold mt-1">
                    {edges.filter((e) => !e.closed).length}
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#141414] p-5 border border-[#E5E5E5] dark:border-[#262626]">
                  <div className="text-xs text-[#666666] dark:text-[#A3A3A3]">Hop of the Day</div>
                  <div className="text-sm font-medium mt-2">Main Gate → Central Library</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="max-w-4xl mx-auto">
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-teal-600" /> Saved Favourite Routes
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('history')}
                    className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
                  >
                    View Previous History →
                  </button>
                </div>
                {savedRoutes.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">
                    No saved routes yet. Save a route from Find Route or Previous History.
                  </p>
                ) : (
                  savedRoutes.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between gap-2"
                    >
                      <span className="text-xs sm:text-sm font-semibold">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSourceId(item.from);
                            setDestId(item.to);
                            setActiveTab('find-route');
                          }}
                          className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-semibold"
                        >
                          Load
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSavedRoutes((prev) => prev.filter((r) => r.id !== item.id))
                          }
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10"
                          title="Remove saved route"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="max-w-5xl mx-auto">
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <History className="w-4 h-4 text-orange-500" /> Previous History
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Review, re-run, favourite, or clear your past BFS route searches.
                    </p>
                  </div>
                  {routeHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setRouteHistory([]);
                        notify('Previous route history cleared.');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 text-xs font-semibold hover:bg-rose-500/25 flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear History
                    </button>
                  )}
                </div>

                {routeHistory.length === 0 ? (
                  <div className="py-10 text-center space-y-2">
                    <History className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
                    <p className="text-xs sm:text-sm text-slate-500">
                      No previous searches yet. Run a route in Find Route to see it here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {routeHistory.map((h) => (
                      <div
                        key={h.id}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="font-bold text-sm">
                            {nodeLookup[h.from]?.name || h.from} → {nodeLookup[h.to]?.name || h.to}
                          </div>
                          <div className="text-slate-500 mt-0.5">
                            {h.hops} hops • {h.distance}m • {h.time}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const label = `${nodeLookup[h.from]?.name || h.from} → ${
                                nodeLookup[h.to]?.name || h.to
                              }`;
                              setSavedRoutes((prev) => [
                                { id: `save-${Date.now()}`, from: h.from, to: h.to, label },
                                ...prev
                              ]);
                              notify('Added to Saved Routes.');
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold flex items-center gap-1 hover:bg-slate-300 dark:hover:bg-slate-600"
                          >
                            <Bookmark className="w-3.5 h-3.5" /> Favourite
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSourceId(h.from);
                              setDestId(h.to);
                              setActiveTab('find-route');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
                          >
                            Re-run
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'find-route' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base">Find My HopWay</h2>
                    <button
                      type="button"
                      onClick={handleUseExactLocation}
                      disabled={geoLoading}
                      className="px-3 py-1.5 rounded-xl bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 text-xs font-semibold flex items-center gap-1.5 hover:bg-teal-500/25"
                    >
                      <Crosshair className="w-3.5 h-3.5" />
                      {geoLoading ? 'Locating...' : 'Use Exact GPS'}
                    </button>
                  </div>

                  {gpsCoords && (
                    <div className="text-[11px] font-mono text-teal-700 dark:text-teal-300 bg-teal-500/10 px-3 py-1.5 rounded-lg">
                      GPS: {gpsCoords.lat}°N, {gpsCoords.lng}°E
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">
                      Source Landmark
                    </label>
                    <select
                      value={sourceId}
                      onChange={(e) => setSourceId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-sm"
                    >
                      {nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">
                      Destination Landmark
                    </label>
                    <select
                      value={destId}
                      onChange={(e) => setDestId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-sm"
                    >
                      {nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setAccessibilityMode((a) => !a)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                        accessibilityMode
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-white/10'
                      }`}
                    >
                      <Accessibility className="w-3.5 h-3.5" />
                      Step-Free (No Stairs)
                    </button>

                    <button
                      type="button"
                      onClick={() => setScenicMode((s) => !s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                        scenicMode
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-white/10'
                      }`}
                    >
                      <RouteIcon className="w-3.5 h-3.5" />
                      {scenicMode ? 'Multi-Stop Active' : 'Shortest Hop'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleFindRouteClick}
                    className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow"
                  >
                    Find My HopWay
                  </button>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleSaveCurrentRoute}
                      className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Bookmark className="w-3.5 h-3.5" /> Save
                    </button>
                    <button
                      type="button"
                      onClick={handleShareRoute}
                      className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowQrModal(true)}
                      className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Start QR
                    </button>
                    <button
                      type="button"
                      onClick={openInGoogleMaps}
                      className="py-2 px-3 rounded-xl bg-teal-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-teal-700"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Google Maps
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-3">
                  <h3 className="font-bold text-sm">Multi-Stop Chained BFS Planner</h3>
                  <div className="flex gap-2">
                    <select
                      value={newStopId}
                      onChange={(e) => setNewStopId(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                    >
                      {nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setMultiStopIds((prev) => [...prev, newStopId])}
                      className="px-3 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {multiStopIds.map((stopId, idx) => (
                      <span
                        key={`${stopId}-${idx}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium"
                      >
                        {idx + 1}. {nodeLookup[stopId]?.name}
                        {multiStopIds.length > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              setMultiStopIds((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-rose-500 ml-1"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                  {multiStopResult.valid && (
                    <p className="text-xs text-teal-700 dark:text-teal-300 font-semibold">
                      Chained Total: {multiStopResult.totalHops} hops • {multiStopResult.totalMeters}m (~
                      {multiStopResult.totalMinutes} min)
                    </p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10">
                  {bfsResult.found ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                            Shortest BFS Path Found
                          </span>
                          <h3 className="text-xl font-extrabold mt-0.5">
                            {bfsResult.hops} {bfsResult.hops === 1 ? 'Hop' : 'Hops'}
                          </h3>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-semibold">
                          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                            <Footprints className="w-4 h-4 text-teal-600" />
                            {bfsResult.distanceMeters} m
                          </span>
                          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                            <Clock className="w-4 h-4 text-orange-500" />~{bfsResult.walkMinutes} min walk
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {bfsResult.path.map((id, idx) => {
                          const place = nodeLookup[id];
                          const isLast = idx === bfsResult.path.length - 1;
                          return (
                            <div
                              key={`${id}-${idx}`}
                              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-white/5"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                                    idx === 0
                                      ? 'bg-teal-600 text-white'
                                      : isLast
                                      ? 'bg-orange-500 text-white'
                                      : 'bg-slate-200 dark:bg-slate-700'
                                  }`}
                                >
                                  {idx}
                                </span>
                                <div>
                                  <div className="text-sm font-bold">{place?.name || id}</div>
                                  <div className="text-[11px] text-slate-500">
                                    {idx === 0
                                      ? 'Starting Point'
                                      : isLast
                                      ? 'Destination Reached'
                                      : `Hop ${idx} Walkway`}
                                  </div>
                                </div>
                              </div>
                              {!isLast && <ChevronRight className="w-4 h-4 text-orange-500" />}
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="py-10 text-center space-y-2">
                      <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto" />
                      <h3 className="font-bold text-base">No Path Found</h3>
                      <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                        Some walkways between these Sir MVIT landmarks may be temporarily closed or
                        require stairs that are filtered out by Step-Free Mode.
                      </p>
                    </div>
                  )}
                </div>

                <div className="h-72 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
                  <SirMvitCampusCanvas
                    nodes={nodes}
                    edges={edges}
                    highlightPath={activeMapPath}
                    satelliteMode={satelliteMode}
                    bouncingProgress={bouncingProgress}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'live-map' && (
            <div className="space-y-3 max-w-7xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
                <div>
                  <h2 className="font-bold text-base flex items-center gap-2">
                    <MapIcon className="w-4 h-4 text-teal-600" />
                    Sir MVIT Live Campus Map
                  </h2>
                  <p className="text-xs text-slate-500">
                    13.1510° N, 77.6095° E • Hunasamaranahalli, Bengaluru
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleUseExactLocation}
                    disabled={geoLoading}
                    className="px-3 py-2 rounded-xl bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 text-xs font-semibold flex items-center gap-1.5 hover:bg-teal-500/25"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    {geoLoading ? 'Locating...' : 'Use My Exact Location'}
                  </button>

                  <div className="inline-flex rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setLiveMapLayer('hybrid-overlay')}
                      className={`px-3 py-2 transition ${
                        liveMapLayer === 'hybrid-overlay'
                          ? 'bg-slate-900 text-white dark:bg-teal-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Interactive BFS Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setLiveMapLayer('google-iframe')}
                      className={`px-3 py-2 transition ${
                        liveMapLayer === 'google-iframe'
                          ? 'bg-slate-900 text-white dark:bg-teal-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Google Maps Embed
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSatelliteMode((s) => !s)}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {satelliteMode ? 'Roadmap' : 'Satellite'}
                  </button>

                  <button
                    type="button"
                    onClick={openInGoogleMaps}
                    className="px-3 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-orange-600 shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open in Google Maps
                  </button>
                </div>
              </div>

              <div className="h-[calc(100vh-195px)] min-h-[540px] w-full relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 shadow-lg bg-slate-100 dark:bg-slate-900">
                {liveMapLayer === 'google-iframe' ? (
                  <iframe
                    title="Sir MVIT Google Maps"
                    src={`https://maps.google.com/maps?q=13.1510,77.6095&z=17&t=${
                      satelliteMode ? 'k' : 'm'
                    }&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div
                    className="w-full h-full transition-transform duration-300 ease-out origin-center"
                    style={{ transform: `scale(${mapZoom})` }}
                  >
                    <SirMvitCampusCanvas
                      nodes={nodes}
                      edges={edges}
                      highlightPath={activeMapPath}
                      satelliteMode={satelliteMode}
                      selectedNodeId={selectedMapNodeId}
                      onSelectNode={(id) => setSelectedMapNodeId(id)}
                      bouncingProgress={bouncingProgress}
                    />
                  </div>
                )}

                {liveMapLayer === 'hybrid-overlay' && (
                  <div className="absolute right-4 bottom-12 flex flex-col gap-1.5 z-10">
                    <div className="w-9 h-9 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow flex items-center justify-center text-xs font-extrabold text-rose-500">
                      N
                    </div>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))))}
                      className="w-9 h-9 rounded-t-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow text-base font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Zoom in"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))))}
                      className="w-9 h-9 rounded-b-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow text-base font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Zoom out"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom(1)}
                      className="w-9 h-9 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Reset zoom"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="absolute right-4 bottom-3 z-10 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 text-[10px] font-semibold flex items-center gap-2 shadow">
                  <span>100 m</span>
                  <span className="w-12 h-1 bg-slate-800 dark:bg-white inline-block rounded-full" />
                </div>

                {(() => {
                  const info = nodeLookup[selectedMapNodeId] || nodes[0];
                  return (
                    <div className="absolute left-4 bottom-4 z-10 w-72 sm:w-80 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-white/15 p-4 shadow-2xl space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300">
                            {info.category}
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold mt-1">
                            {info.name}
                          </h3>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">
                          {info.lat.toFixed(4)}°N
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {info.description}
                      </p>
                      <div className="text-[11px] text-slate-500">Timings: {info.timings}</div>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSourceId(selectedMapNodeId);
                            notify(`Source set to ${info.name}`);
                          }}
                          className="flex-1 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          Set as Source
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDestId(selectedMapNodeId);
                            setActiveTab('find-route');
                            notify(`Destination set to ${info.name}`);
                          }}
                          className="flex-1 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600"
                        >
                          Set as Destination
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {activeTab === 'visualizer' && (
            <div className="space-y-4 max-w-7xl mx-auto">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={visStartId}
                    onChange={(e) => setVisStartId(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                  >
                    {nodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        Start: {n.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={visGoalId}
                    onChange={(e) => setVisGoalId(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                  >
                    {nodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        Goal: {n.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisPlaying((p) => !p)}
                    className="px-3.5 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    {visPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {visPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVisPlaying(false);
                      setVisStepIdx((i) =>
                        Math.min(visualizerTrace.steps.length - 1, i + 1)
                      );
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1"
                  >
                    <SkipForward className="w-3.5 h-3.5" /> Step
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVisPlaying(false);
                      setVisStepIdx(0);
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <label className="text-xs text-slate-500 flex items-center gap-1.5 ml-1">
                    Speed
                    <input
                      type="range"
                      min="200"
                      max="1500"
                      step="100"
                      value={visSpeedMs}
                      onChange={(e) => setVisSpeedMs(Number(e.target.value))}
                      className="w-20"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-xs font-medium px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-slate-400 inline-block" /> Unvisited
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" /> In Queue
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" /> Visiting
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Visited
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-orange-500 inline-block" /> Final Path
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 h-[430px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
                  <SirMvitCampusCanvas
                    nodes={nodes}
                    edges={edges}
                    highlightPath={visualizerCanvasState?.highlightPath || []}
                    visualizerState={visualizerCanvasState}
                  />
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-white/10 space-y-2">
                    <div className="text-xs font-bold text-teal-600 dark:text-teal-400">
                      Step {visStepIdx + 1} / {Math.max(1, visualizerTrace.steps.length)}
                    </div>
                    <p className="text-xs sm:text-sm font-medium">
                      {currentVisStep?.description || 'Ready'}
                    </p>
                    <div className="pt-2">
                      <div className="text-[11px] font-bold uppercase text-slate-400">
                        FIFO Queue
                      </div>
                      <div className="text-xs font-mono mt-1">
                        [{(currentVisStep?.queue || []).join(', ') || 'empty'}]
                      </div>
                    </div>
                    <div className="pt-1">
                      <div className="text-[11px] font-bold uppercase text-slate-400">
                        Visited Set
                      </div>
                      <div className="text-xs font-mono mt-1 break-words">
                        {(currentVisStep?.visited || []).join(', ') || 'none'}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-950 text-slate-200 p-4 border border-white/10 font-mono text-[11px] space-y-1">
                    {BFS_PSEUDOCODE.map((lineText, idx) => (
                      <div
                        key={lineText}
                        className={`px-2 py-1 rounded ${
                          currentVisStep?.line === idx
                            ? 'bg-orange-500/30 text-orange-200 font-bold'
                            : 'text-slate-400'
                        }`}
                      >
                        {lineText}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'places' && (
            <div className="space-y-5 max-w-7xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold">Sir MVIT Campus Places</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={placeSearch}
                    onChange={(e) => setPlaceSearch(e.target.value)}
                    placeholder="Search block, lab, hostel..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPlaces.map((place) => (
                  <div
                    key={place.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300">
                        {place.category}
                      </span>
                      <h3 className="text-base font-bold mt-2">{place.name}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {place.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-white/5">
                      <span className="text-[11px] text-slate-500">{place.timings}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setDestId(place.id);
                          setActiveTab('find-route');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600"
                      >
                        Navigate here
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
              <form
                onSubmit={handleSubmitReport}
                className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-3.5"
              >
                <h3 className="font-bold text-base">Report Blocked Path or Issue</h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Campus Location
                  </label>
                  <select
                    value={reportLocationId}
                    onChange={(e) => setReportLocationId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                  >
                    {nodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Details (construction, waterlogging, wrong pin)
                  </label>
                  <textarea
                    rows={3}
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    placeholder="Describe the walkway or location issue..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-orange-500 text-white text-xs font-semibold"
                >
                  Submit Report
                </button>
              </form>

              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-3">
                <h3 className="font-bold text-base">Submitted Campus Reports</h3>
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{nodeLookup[rep.locationId]?.name || rep.locationId}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                        {rep.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{rep.issue}</p>
                    <div className="text-[11px] text-slate-400">By {rep.reporter}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto rounded-2xl bg-white dark:bg-[#141414] p-6 border border-[#E5E5E5] dark:border-[#262626] space-y-5">
              <h2 className="font-semibold text-lg">Profile & Accessibility Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-[#E5E5E5] dark:border-[#262626]">
                  <div>
                    <div className="text-xs font-medium text-[#666666] dark:text-[#A3A3A3]">
                      Account Role
                    </div>
                    <div className="text-sm font-semibold mt-0.5">
                      {user.role === 'staff' ? 'Staff' : 'Student'}
                    </div>
                  </div>
                  {user.isGoogleAuth && user.email && (
                    <span className="text-xs text-[#666666] dark:text-[#A3A3A3]">
                      {user.email}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-sm font-semibold">Default Step-Free / Wheelchair Routing</div>
                    <div className="text-xs text-[#666666] dark:text-[#A3A3A3]">
                      Automatically skip walkways marked with stairs.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={wheelchairPref}
                    onChange={(e) => setWheelchairPref(e.target.checked)}
                    className="w-4 h-4 accent-[#0F766E]"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-sm font-semibold">Dark Mode</div>
                    <div className="text-xs text-[#666666] dark:text-[#A3A3A3]">
                      Switch between daylight map and dark slate interface.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                    className="w-4 h-4 accent-[#0F766E]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'admin' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {user.role !== 'staff' ? (
                <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-8 text-center">
                  <h3 className="font-bold text-base text-rose-600 dark:text-rose-300">
                    Access restricted to staff
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Sign in with a Staff account to manage campus walkways and reports.
                  </p>
                </div>
              ) : (
                <>
                  <form
                    onSubmit={handleAddEdgeAdmin}
                    className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
                  >
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        From
                      </label>
                      <select
                        value={adminFrom}
                        onChange={(e) => setAdminFrom(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        {nodes.map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        To
                      </label>
                      <select
                        value={adminTo}
                        onChange={(e) => setAdminTo(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        {nodes.map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Distance (m)
                      </label>
                      <input
                        type="number"
                        value={adminDist}
                        onChange={(e) => setAdminDist(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                    <label className="flex items-center gap-2 text-xs font-medium py-2">
                      <input
                        type="checkbox"
                        checked={adminStairs}
                        onChange={(e) => setAdminStairs(e.target.checked)}
                      />
                      Has Stairs
                    </label>
                    <button
                      type="submit"
                      className="py-2 px-4 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700"
                    >
                      Add Walkway
                    </button>
                  </form>

                  <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-white/10 space-y-2.5">
                    <h3 className="font-bold text-base mb-2">
                      Campus Walkways ({edges.length}) – Toggle Closed or Delete
                    </h3>
                    <div className="max-h-96 overflow-y-auto space-y-2">
                      {edges.map((ed) => (
                        <div
                          key={ed.id}
                          className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs"
                        >
                          <div>
                            <span className="font-bold">
                              {nodeLookup[ed.from]?.name} ↔ {nodeLookup[ed.to]?.name}
                            </span>
                            <span className="text-slate-500 ml-2">
                              ({ed.distance}m{ed.hasStairs ? ', Stairs' : ''})
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleEdgeClosed(ed.id)}
                              className={`px-2.5 py-1 rounded-lg font-semibold ${
                                ed.closed
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              }`}
                            >
                              {ed.closed ? 'Closed' : 'Open'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteEdgeAdmin(ed.id)}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10"
                              title="Delete walkway"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}