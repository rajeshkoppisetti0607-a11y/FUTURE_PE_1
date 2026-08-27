# Lumière Beauty Studio — Complete Website Source Code

This document contains every file that makes up the website, in the order they appear in the project.

---

## File: `package.json`

```json
{
  "name": "vite-react-typescript-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit -p tsconfig.app.json"
  },
  "dependencies": {
    "@react-three/drei": "^9.122.0",
    "@react-three/fiber": "^8.18.0",
    "@supabase/supabase-js": "^2.57.4",
    "framer-motion": "^13.1.1",
    "lucide-react": "^0.446.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.185.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@types/three": "^0.185.4",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^9.9.1",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^5.4.2"
  }
}
```

---

## File: `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0a0806" />
    <meta name="description" content="Lumière Beauty Studio — premium hair, skin, bridal, and wellness experiences in Indiranagar, Bangalore." />
    <title>Lumière Beauty Studio | Indiranagar, Bangalore</title>
    <meta property="og:title" content="Lumière Beauty Studio | Indiranagar, Bangalore" />
    <meta property="og:description" content="Your transformation begins with mastered expertise. Discover premium beauty and wellness at Lumière." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## File: `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

---

## File: `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0806',
          900: '#120e0a',
          800: '#1c1610',
          700: '#2a2118',
          600: '#3a2e22',
        },
        gold: {
          50: '#fbf6ec',
          100: '#f5e9cf',
          200: '#ecd6a3',
          300: '#e0bd6f',
          400: '#d4a649',
          500: '#c08e2e',
          600: '#a6731f',
          700: '#855a18',
          800: '#6b4818',
          900: '#523a18',
        },
        rose: {
          50: '#fdf5f3',
          100: '#fae8e4',
          200: '#f5d3cb',
          300: '#eeb3a6',
          400: '#e28d7c',
          500: '#d06c58',
          600: '#b8543e',
        },
        ivory: '#f8f1e4',
        cream: '#f1e7d4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
```

---

## File: `postcss.config.js`

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## File: `tsconfig.json`

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

---

## File: `tsconfig.app.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

---

## File: `tsconfig.node.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}
```

---

## File: `eslint.config.js`

```javascript
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  }
);
```

---

## File: `src/main.tsx`

```typescript
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

---

## File: `src/vite-env.d.ts`

```typescript
/// <reference types="vite/client" />
```

---

## File: `src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Jost:wght@300;400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-ink-950 text-ivory font-sans antialiased;
    overflow-x: hidden;
  }
  ::selection {
    @apply bg-gold-400/30 text-ivory;
  }
}

@layer components {
  .glass {
    background: rgba(18, 14, 10, 0.55);
    backdrop-filter: blur(16px) saturate(140%);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    border: 1px solid rgba(212, 166, 73, 0.18);
  }
  .glass-light {
    background: rgba(248, 241, 228, 0.06);
    backdrop-filter: blur(12px) saturate(120%);
    -webkit-backdrop-filter: blur(12px) saturate(120%);
    border: 1px solid rgba(248, 241, 228, 0.12);
  }
  .gold-text {
    @apply text-transparent bg-clip-text;
    background-image: linear-gradient(135deg, #e0bd6f 0%, #f5e9cf 40%, #d4a649 70%, #e0bd6f 100%);
    background-size: 200% auto;
  }
  .gold-shimmer {
    background-image: linear-gradient(110deg, #c08e2e 0%, #f5e9cf 25%, #e0bd6f 50%, #f5e9cf 75%, #c08e2e 100%);
    background-size: 200% auto;
    animation: shimmer 4s linear infinite;
  }
  .btn-gold {
    @apply relative inline-flex items-center justify-center gap-2 px-8 py-3.5 font-sans font-medium tracking-wide text-ink-950 rounded-full transition-all duration-500 overflow-hidden;
    background: linear-gradient(135deg, #e0bd6f 0%, #d4a649 50%, #c08e2e 100%);
    box-shadow: 0 0 0 0 rgba(212, 166, 73, 0);
  }
  .btn-gold:hover {
    box-shadow: 0 0 30px 0 rgba(212, 166, 73, 0.5);
    transform: translateY(-2px);
  }
  .btn-outline {
    @apply relative inline-flex items-center justify-center gap-2 px-8 py-3.5 font-sans font-medium tracking-wide text-gold-200 rounded-full transition-all duration-500;
    border: 1px solid rgba(212, 166, 73, 0.4);
    background: rgba(212, 166, 73, 0.05);
  }
  .btn-outline:hover {
    @apply text-ink-950;
    border-color: rgba(212, 166, 73, 0.8);
    background: rgba(212, 166, 73, 0.15);
    box-shadow: 0 0 25px 0 rgba(212, 166, 73, 0.25);
  }
  .section-label {
    @apply inline-flex items-center gap-2 text-xs font-sans font-medium tracking-[0.3em] uppercase text-gold-400;
  }
  .section-label::before {
    content: '';
    @apply inline-block w-8 h-px bg-gold-400/60;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  .perspective-1000 {
    perspective: 1000px;
  }
  .preserve-3d {
    transform-style: preserve-3d;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #0a0806;
}
::-webkit-scrollbar-thumb {
  background: rgba(212, 166, 73, 0.3);
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(212, 166, 73, 0.5);
}
```

---

## File: `src/App.tsx`

```typescript
import Background3D from '@/components/Background3D';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import Services from '@/components/Services';
import MidPageCta from '@/components/MidPageCta';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Background3D />
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <MidPageCta />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
```

---

## File: `src/lib/supabase.ts`

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

---

## File: `src/data/content.ts`

```typescript
export const hero = {
  headline: 'Your Transformation Begins with Mastered Expertise',
  subHeadline:
    'Lumière Beauty Studio in Indiranagar, Bangalore brings premium hair, skin, bridal, and wellness care to those who expect more from every appointment — and get it.',
  primaryCta: {
    label: 'Book Your Appointment Now',
    headline: 'Reserve Your Appointment in Minutes',
    copy: 'Book online anytime and choose a time that fits your schedule. Weekend slots fill quickly — secure yours before they’re gone.',
  },
};

export const intro = {
  body: 'For over a decade, Lumière Beauty Studio has set the standard for premium salon care in Bangalore. Our certified stylists, aestheticians, and therapists bring international training and a meticulous, personalised approach to every service — from precision hair design to advanced skin treatments and complete bridal transformations. Each visit is grounded in clinical-grade hygiene, premium products, and a calm, considered experience that respects your time. Discover why discerning clients across Bangalore trust Lumière. Book your consultation today.',
  badges: [
    { icon: 'Award', title: 'Certified Master Stylists' },
    { icon: 'Calendar', title: '12+ Years of Excellence' },
    { icon: 'ShieldCheck', title: 'Clinical-Grade Hygiene' },
  ],
  testimonial: {
    quote:
      'I’ve been to many salons across Bangalore, and Lumière is in a league of its own. My stylist actually listened, and the results exceeded everything I imagined. I won’t trust my hair to anyone else now.',
    name: 'Priya R.',
    location: 'Koramangala',
  },
};

export const services = [
  {
    id: 'hair',
    name: 'Lumière Signature Hair Rebirth',
    tagline: 'Signature Hair Treatment',
    description: 'A restorative hair therapy that rebuilds damaged hair from the inside out.',
    image:
      'https://images.pexels.com/photos/14615063/pexels-photo-14615063.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    included: [
      'Deep scalp analysis and personalised treatment mapping',
      'Keratin infusion with bond-repair technology (90 min)',
      'Botanical oil conditioning and heat-sealed cuticle sealing',
      'Salon-finish blow-dry and styling consultation',
    ],
    advantage:
      'Our master stylists are trained in advanced bond-repair protocols, ensuring your hair regains strength and shine without the stiffness common at other salons.',
    cta: 'Book Your Hair Transformation Today',
  },
  {
    id: 'skin',
    name: 'Radiance Renewal Facial',
    tagline: 'Skin & Facial Treatment',
    description: 'A multi-step facial that resurfaces, hydrates, and restores your skin’s natural glow.',
    image:
      'https://images.pexels.com/photos/7446659/pexels-photo-7446659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    included: [
      'Skin diagnostic with customised serum selection',
      'Gentle enzymatic exfoliation and steam extraction',
      'Hydrating mask with collagen-boosting technology (75 min)',
      'LED light therapy and finishing SPF protection',
    ],
    advantage:
      'Our aestheticians personalise every step to your skin type using clinical-grade actives, delivering visible radiance that generic facials simply cannot match.',
    cta: 'Reserve Your Radiance Renewal',
  },
  {
    id: 'bridal',
    name: 'Lumière Bridal Couture Package',
    tagline: 'Bridal & Special Occasion',
    description: 'A complete pre-wedding beauty journey from skin prep to your final bridal look.',
    image:
      'https://images.pexels.com/photos/28941551/pexels-photo-28941551.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    included: [
      'Three pre-bridal sessions: skin, hair, and wellness prep',
      'Trial makeup and hair styling consultation',
      'Full bridal-day hair, makeup, and draping (on-location available)',
      'Complimentary touch-up kit for the reception',
    ],
    advantage:
      'Our bridal specialists have styled over 400 brides, combining contemporary technique with traditional artistry for a look that photographs flawlessly and lasts through every ceremony.',
    cta: 'Begin Your Bridal Journey with Us',
  },
  {
    id: 'wellness',
    name: 'Lumière Calm Wellness Ritual',
    tagline: 'Wellness & Relaxation Therapy',
    description: 'A restorative therapy that melts tension and restores balance to body and mind.',
    image:
      'https://images.pexels.com/photos/18120173/pexels-photo-18120173.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    included: [
      'Aromatherapy consultation and custom oil blend',
      'Warm stone and deep-tissue massage (60 min)',
      'Reflexology and scalp pressure-point release',
      'Herbal tea service and post-treatment rest period',
    ],
    advantage:
      'Our certified therapists blend Ayurvedic principles with Western massage technique, addressing deep tension that standard spa treatments often leave untouched.',
    cta: 'Book Your Wellness Ritual',
  },
];

export const midPageCta = {
  label: 'Claim Your Free Consultation',
  headline: 'Not Sure Where to Start? Let’s Talk.',
  copy: 'Every new client receives a complimentary consultation and patch test with our certified team. Come experience the Lumière difference — no pressure, no commitment.',
};

export const footerCta = {
  label: 'Get Directions & Call Us',
  headline: 'Find Us in the Heart of Indiranagar',
  copy: 'We’re open Monday through Sunday, 10 AM to 8 PM. Call ahead or walk in — we’ll make room for you.',
  address: '100 Feet Road, Indiranagar, Bangalore 560038',
  hours: [
    { day: 'Monday — Friday', time: '10:00 AM – 8:00 PM' },
    { day: 'Saturday — Sunday', time: '9:00 AM – 9:00 PM' },
  ],
  phone: '+91 80 4123 4567',
  email: 'hello@lumierebeauty.in',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Book', href: '#book' },
  { label: 'Visit', href: '#visit' },
];
```

---

## File: `src/components/Background3D.tsx`

```typescript
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null);

  const orbs = useMemo(() => {
    const items: { position: [number, number, number]; scale: number; color: string; speed: number }[] = [];
    const colors = ['#e0bd6f', '#d4a649', '#f5e9cf', '#eeb3a6', '#c08e2e'];
    for (let i = 0; i < 14; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 8 - 2,
        ],
        scale: Math.random() * 0.6 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * 0.3 + 0.1,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const orb = orbs[i];
      child.position.y = orb.position[1] + Math.sin(t * orb.speed + i) * 1.2;
      child.position.x = orb.position[0] + Math.cos(t * orb.speed * 0.6 + i) * 0.6;
      child.rotation.z = t * 0.1 * orb.speed;
    });
    groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.15;
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={orb.color}
            transparent
            opacity={0.12}
            roughness={0.2}
            metalness={0.8}
            emissive={orb.color}
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 600;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.z = t * 0.01;
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] += Math.sin(t * 0.5 + i) * 0.002;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#e0bd6f"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LightWaves() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.05;
    meshRef.current.rotation.y = t * 0.07;
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.08 + Math.sin(t * 0.5) * 0.04;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]} rotation={[0.5, 0.5, 0]}>
      <torusKnotGeometry args={[3.5, 0.15, 200, 32, 2, 3]} />
      <meshStandardMaterial
        color="#d4a649"
        emissive="#c08e2e"
        emissiveIntensity={0.1}
        transparent
        opacity={0.15}
        roughness={0.3}
        metalness={0.9}
      />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 5]} intensity={0.6} color="#e0bd6f" />
        <pointLight position={[-10, -5, 5]} intensity={0.4} color="#eeb3a6" />
        <pointLight position={[0, 0, 5]} intensity={0.3} color="#f5e9cf" />
        <FloatingOrbs />
        <ParticleField />
        <LightWaves />
        <fog attach="fog" args={['#0a0806', 8, 22]} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950/60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(212,166,73,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(238,179,166,0.05) 0%, transparent 50%)',
        }}
      />
    </div>
  );
}
```

---

## File: `src/components/Navbar.tsx`

```typescript
import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 transition-all duration-500 ${
          scrolled ? 'glass rounded-full mx-4 sm:mx-6' : ''
        }`}
      >
        <nav className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <Sparkles className="w-5 h-5 text-gold-400 group-hover:text-gold-200 transition-colors" />
            <span className="font-serif text-2xl font-medium tracking-wide gold-text">Lumière</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-sans font-light tracking-wide text-ivory/70 hover:text-gold-200 transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a href="#book" className="btn-gold text-sm !px-6 !py-2.5">
              Book Now
            </a>
          </div>

          <button
            className="md:hidden text-gold-200 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="md:hidden mx-4 mt-2 glass rounded-2xl p-6 animate-fade-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-sans font-light tracking-wide text-ivory/80 hover:text-gold-200 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="btn-gold text-sm !px-6 !py-2.5 mt-2 self-start"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
```

---

## File: `src/components/Hero.tsx`

```typescript
import { ArrowRight, Star } from 'lucide-react';
import { hero } from '@/data/content';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="mx-auto max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8 animate-fade-in">
          <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
          <span className="text-xs font-sans font-light tracking-[0.25em] uppercase text-gold-200">
            Indiranagar · Bangalore
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.05] text-balance animate-fade-up">
          Your Transformation Begins
          <br />
          with <span className="gold-text font-medium italic">Mastered Expertise</span>
        </h1>

        <p
          className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl font-sans font-light text-ivory/70 leading-relaxed animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          {hero.subHeadline}
        </p>

        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '400ms' }}
        >
          <a href="#book" className="btn-gold group">
            {hero.primaryCta.label}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#services" className="btn-outline group">
            Explore Our Services
          </a>
        </div>

        <div
          className="mt-20 flex items-center justify-center gap-8 text-ivory/40 animate-fade-in"
          style={{ animationDelay: '800ms' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-glow" />
            <span className="text-xs font-sans tracking-widest uppercase">Premium Care</span>
          </div>
          <div className="w-px h-4 bg-gold-400/20" />
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-glow" style={{ animationDelay: '1s' }} />
            <span className="text-xs font-sans tracking-widest uppercase">Certified Team</span>
          </div>
          <div className="w-px h-4 bg-gold-400/20" />
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-glow" style={{ animationDelay: '2s' }} />
            <span className="text-xs font-sans tracking-widest uppercase">Trusted Since 2014</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border border-gold-400/30 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-gold-400/60" />
        </div>
      </div>
    </section>
  );
}
```

---

## File: `src/components/Intro.tsx`

```typescript
import { Award, Calendar, ShieldCheck, Quote } from 'lucide-react';
import { intro } from '@/data/content';
import Reveal from './Reveal';

const iconMap = { Award, Calendar, ShieldCheck };

export default function Intro() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center mb-16">
            <span className="section-label">Why Lumière</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="text-xl sm:text-2xl font-serif font-light leading-relaxed text-ivory/80 text-balance text-center max-w-3xl mx-auto">
            {intro.body}
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {intro.badges.map((badge, i) => {
            const Icon = iconMap[badge.icon as keyof typeof iconMap];
            return (
              <Reveal key={badge.title} delay={i * 150}>
                <div className="group glass rounded-2xl p-8 text-center h-full transition-all duration-500 hover:border-gold-400/40 hover:-translate-y-1">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-400/10 border border-gold-400/20 mb-5 group-hover:bg-gold-400/20 transition-all duration-500">
                    <Icon className="w-6 h-6 text-gold-300 group-hover:text-gold-200 transition-colors" />
                  </div>
                  <p className="font-sans font-medium tracking-wide text-ivory/90">{badge.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-20 max-w-3xl mx-auto">
            <div className="glass rounded-3xl p-10 sm:p-12 relative overflow-hidden">
              <Quote className="absolute top-6 left-6 w-12 h-12 text-gold-400/15" />
              <div className="relative">
                <p className="font-serif text-xl sm:text-2xl font-light italic leading-relaxed text-ivory/85 text-balance">
                  “{intro.testimonial.quote}”
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 flex items-center justify-center font-serif text-ink-950 font-medium">
                    P
                  </div>
                  <div>
                    <p className="font-sans font-medium text-gold-200">{intro.testimonial.name}</p>
                    <p className="font-sans text-sm text-ivory/50 font-light">{intro.testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

---

## File: `src/components/Services.tsx`

```typescript
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data/content';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-20">
            <span className="section-label">Our Services</span>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl font-light text-balance">
              Crafted Experiences for
              <br />
              <span className="gold-text font-medium italic">Every Kind of Beauty</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 150}>
              <article className="group glass rounded-3xl overflow-hidden h-full transition-all duration-500 hover:border-gold-400/40 hover:-translate-y-1.5">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-300">
                      {service.tagline}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ivory mb-3">
                    {service.name}
                  </h3>
                  <p className="font-sans font-light text-ivory/60 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                          <Check className="w-3 h-3 text-gold-300" />
                        </span>
                        <span className="font-sans text-sm font-light text-ivory/70 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-gold-400/10 pt-5 mb-6">
                    <p className="font-sans text-sm font-light text-ivory/60 leading-relaxed">
                      <span className="text-gold-300 font-medium">The Lumière Advantage — </span>
                      {service.advantage}
                    </p>
                  </div>

                  <a
                    href="#book"
                    className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-gold-200 hover:text-gold-100 transition-colors group/btn"
                  >
                    {service.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## File: `src/components/MidPageCta.tsx`

```typescript
import { ShieldCheck, Gift, ArrowRight } from 'lucide-react';
import { midPageCta } from '@/data/content';
import Reveal from './Reveal';

export default function MidPageCta() {
  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="glass rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gold-400/5 blur-3xl animate-pulse-glow" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-rose-400/5 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-sans font-light tracking-[0.25em] uppercase text-gold-200">
                  Certified · Trusted · Safe
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-balance mb-6">
                {midPageCta.headline}
              </h2>
              <p className="max-w-2xl mx-auto text-lg font-sans font-light text-ivory/70 leading-relaxed mb-10">
                {midPageCta.copy}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#book" className="btn-gold group">
                  <Gift className="w-4 h-4" />
                  {midPageCta.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#services" className="btn-outline">
                  View All Services
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

---

## File: `src/components/BookingForm.tsx`

```typescript
import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { services } from '@/data/content';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function BookingForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const preferredDate = String(formData.get('preferredDate') || '').trim();
    const preferredTime = String(formData.get('preferredTime') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !phone || !service) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, phone, and preferred service.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const { error } = await supabase.from('booking_requests').insert({
        name,
        email,
        phone,
        service,
        preferred_date: preferredDate || null,
        preferred_time: preferredTime || null,
        message: message || null,
      });

      if (error) throw error;

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong sending your request. Please try again or call us directly.');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass rounded-3xl p-10 sm:p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-400/10 border border-gold-400/30 mb-6">
          <CheckCircle2 className="w-8 h-8 text-gold-300" />
        </div>
        <h3 className="font-serif text-3xl font-light mb-4">Request Received</h3>
        <p className="font-sans font-light text-ivory/70 leading-relaxed max-w-md mx-auto mb-8">
          Thank you for choosing Lumière. Our team will contact you within 24 hours to confirm
          your appointment and discuss the details.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-outline">
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-8 sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Phone *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all"
            placeholder="you@email.com"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
            Preferred Service *
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all [&>option]:bg-ink-900"
          >
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Consultation">Free Consultation</option>
            <option value="Other">Other / Not Sure Yet</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="preferredDate" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Preferred Date
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all [color-scheme:dark]"
            />
          </div>
          <div>
            <label htmlFor="preferredTime" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
              Preferred Time
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              defaultValue=""
              className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all [&>option]:bg-ink-900"
            >
              <option value="" disabled>Select a time</option>
              <option value="Morning (10 AM – 12 PM)">Morning (10 AM – 12 PM)</option>
              <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
              <option value="Evening (4 PM – 8 PM)">Evening (4 PM – 8 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-sans font-medium tracking-wide text-gold-200 mb-2 uppercase">
            Notes (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            className="w-full bg-ink-900/50 border border-gold-400/15 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 font-sans font-light text-sm focus:outline-none focus:border-gold-400/50 focus:bg-ink-900/70 transition-all resize-none"
            placeholder="Tell us about your preferences or any questions..."
          />
        </div>

        {status === 'error' && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
            <p className="font-sans text-sm font-light text-rose-200">{errorMsg}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-gold w-full group disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending Your Request...
            </>
          ) : (
            'Send Booking Request'
          )}
        </button>

        <p className="text-center text-xs font-sans font-light text-ivory/40">
          We’ll confirm your appointment within 24 hours. No payment required to request.
        </p>
      </form>
    </div>
  );
}
```

---

## File: `src/components/BookingSection.tsx`

```typescript
import { CalendarCheck, Clock, Phone, Mail, MapPin, Navigation } from 'lucide-react';
import { footerCta } from '@/data/content';
import Reveal from './Reveal';
import BookingForm from './BookingForm';

export default function BookingSection() {
  return (
    <section id="book" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center mb-16">
            <span className="section-label">Book Your Visit</span>
            <h2 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl font-light text-balance">
              Reserve Your Moment
              <br />
              <span className="gold-text font-medium italic">of Transformation</span>
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg font-sans font-light text-ivory/60 leading-relaxed">
              Book online anytime and choose a time that fits your schedule. Weekend slots fill
              quickly — secure yours before they’re gone.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Reveal>
            <BookingForm />
          </Reveal>

          <Reveal delay={150}>
            <div id="visit" className="glass rounded-3xl p-8 sm:p-10 h-full">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-sans font-light tracking-[0.25em] uppercase text-gold-200">
                  Visit Us in Indiranagar
                </span>
              </div>

              <h3 className="font-serif text-3xl font-light mb-3">{footerCta.headline}</h3>
              <p className="font-sans font-light text-ivory/60 leading-relaxed mb-8">
                {footerCta.copy}
              </p>

              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Address
                    </p>
                    <p className="font-sans font-light text-ivory/70">{footerCta.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-gold-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Operating Hours
                    </p>
                    {footerCta.hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between gap-4">
                        <span className="font-sans font-light text-ivory/60 text-sm">{h.day}</span>
                        <span className="font-sans font-light text-ivory/80 text-sm">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Phone
                    </p>
                    <a href={`tel:${footerCta.phone.replace(/\s/g, '')}`} className="font-sans font-light text-ivory/70 hover:text-gold-200 transition-colors">
                      {footerCta.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-xs font-sans font-medium tracking-wide text-gold-200 uppercase mb-1">
                      Email
                    </p>
                    <a href={`mailto:${footerCta.email}`} className="font-sans font-light text-ivory/70 hover:text-gold-200 transition-colors">
                      {footerCta.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.google.com/?q=Indiranagar+Bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 group"
                >
                  <Navigation className="w-4 h-4" />
                  {footerCta.label}
                </a>
                <a href={`tel:${footerCta.phone.replace(/\s/g, '')}`} className="btn-outline flex-1">
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-gold-400/10 flex items-center gap-3 text-ivory/40">
                <CalendarCheck className="w-4 h-4 text-gold-400/60" />
                <p className="text-xs font-sans font-light">
                  Walk-ins welcome based on availability. Booking ahead recommended for bridal and wellness services.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
```

---

## File: `src/components/Footer.tsx`

```typescript
import { Instagram, Facebook, Sparkles } from 'lucide-react';
import { footerCta, navLinks } from '@/data/content';

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-400/10 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <Sparkles className="w-5 h-5 text-gold-400" />
              <span className="font-serif text-2xl font-medium tracking-wide gold-text">Lumière</span>
            </a>
            <p className="mt-3 max-w-xs text-sm font-sans font-light text-ivory/45 leading-relaxed">
              Premium beauty, skin, bridal, and wellness experiences in Indiranagar, Bangalore.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-sans font-light text-ivory/55 hover:text-gold-200 transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-ivory/60 hover:text-gold-200 hover:border-gold-400/40 transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-ivory/60 hover:text-gold-200 hover:border-gold-400/40 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold-400/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans font-light text-ivory/30">
          <p>© 2024 Lumière Beauty Studio. All rights reserved.</p>
          <p>{footerCta.address}</p>
        </div>
      </div>
    </footer>
  );
}
```

---

## File: `src/components/Reveal.tsx`

```typescript
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export default function Reveal({ children, className = '', delay = 0, y = 40 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
```

---

## File: `supabase/migrations/20260824122703_create_booking_requests.sql.sql`

```sql
/*
# Create booking_requests table (single-tenant, no auth)

1. New Tables
- `booking_requests`
  - `id` (uuid, primary key)
  - `name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's email
  - `phone` (text, not null) — visitor's phone number
  - `service` (text, not null) — requested service name
  - `preferred_date` (date, nullable) — preferred appointment date
  - `preferred_time` (text, nullable) — preferred time window
  - `message` (text, nullable) — optional notes from the visitor
  - `status` (text, default 'pending') — booking status (pending/confirmed/cancelled)
  - `created_at` (timestamptz, default now()) — submission timestamp
2. Security
- Enable RLS on `booking_requests`.
- Allow anon + authenticated INSERT so visitors can submit booking requests without signing in.
- No SELECT/UPDATE/DELETE for anon — only the salon owner (via service role / dashboard) reads and manages requests.
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  preferred_date date,
  preferred_time text,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_bookings" ON booking_requests;
CREATE POLICY "anon_insert_bookings"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
```

---

## Environment Variables (`.env`)

```
VITE_SUPABASE_URL=https://qglulakcvyxhzwgbwjbr.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFnbHVsYWtjdnl4aHp3Z2J3amJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc1NzI2MTgsImV4cCI6MjEwMzE0ODYxOH0.SWyhlFcR_w0GAX4DqE-zuv_qKGE29KIxynFiVQ31mO8
```
