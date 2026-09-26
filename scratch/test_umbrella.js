const fs = require('fs');

// Iconic authentic umbrella geometry
// Width = 100, Height = 100
// Canopy spans from y=6 to y=62, flaring out to x=2 and x=98.
// Shaft and handle span from y=58 to y=96.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="500" height="500">
  <defs>
    <!-- Clip path normalized to 0..1 for the canopy only (or whole umbrella) -->
    <clipPath id="umbrella-canopy-clip" clipPathUnits="objectBoundingBox">
      <!-- 
        Normalized coordinates where canopy is the whole box:
        Apex: (0.5, 0.05)
        Right dome curves out continuously to (0.98, 0.88)
        Scallop 4: to (0.74, 0.84)
        Scallop 3: to (0.50, 0.80)
        Scallop 2: to (0.26, 0.84)
        Scallop 1: to (0.02, 0.88)
        Left dome curves up to (0.5, 0.05)
      -->
      <path d="M 0.50,0.04 
               C 0.68,0.04 0.86,0.22 0.98,0.86 
               C 0.87,0.74 0.81,0.74 0.74,0.82 
               C 0.63,0.70 0.57,0.70 0.50,0.78 
               C 0.43,0.70 0.37,0.70 0.26,0.82 
               C 0.19,0.74 0.13,0.74 0.02,0.86 
               C 0.14,0.22 0.32,0.04 0.50,0.04 Z" />
    </clipPath>
  </defs>
  
  <rect width="100" height="100" fill="#f8fafc" />

  <!-- Umbrella Container -->
  <!-- Simulated Portrait clipped to canopy -->
  <g clip-path="url(#umbrella-canopy-clip)">
    <rect width="100" height="100" fill="#1e293b" />
    <circle cx="50" cy="40" r="18" fill="#fbbf24" />
    <path d="M 10,88 C 15,55 85,55 90,88 Z" fill="#3b82f6" />
  </g>

  <!-- Glowing background / outline -->
  <path d="M 50,4 
           C 68,4 86,22 98,86 
           C 87,74 81,74 74,82 
           C 63,70 57,70 50,78 
           C 43,70 37,70 26,82 
           C 19,74 13,74 2,86 
           C 14,22 32,4 50,4 Z"
        fill="none" stroke="#ed2690" stroke-width="2.5" />

  <!-- Canopy Rib Lines (Subtle white/pink glass lines) -->
  <path d="M 50,4 C 50,30 50,55 50,78" stroke="rgba(255,255,255,0.75)" stroke-width="1.4" fill="none" />
  <path d="M 50,4 C 42,28 32,56 26,82" stroke="rgba(255,255,255,0.75)" stroke-width="1.4" fill="none" />
  <path d="M 50,4 C 58,28 68,56 74,82" stroke="rgba(255,255,255,0.75)" stroke-width="1.4" fill="none" />

  <!-- Rib tips dots -->
  <circle cx="2" cy="86" r="1.6" fill="#ed2690" />
  <circle cx="26" cy="82" r="1.6" fill="#ed2690" />
  <circle cx="50" cy="78" r="1.6" fill="#ed2690" />
  <circle cx="74" cy="82" r="1.6" fill="#ed2690" />
  <circle cx="98" cy="86" r="1.6" fill="#ed2690" />

  <!-- Top Ferrule Pin -->
  <path d="M 48.5,4 L 49,-1 C 49.3,-2 50.7,-2 51,-1 L 51.5,4 Z" fill="#18181b" stroke="#ed2690" stroke-width="0.6" />

  <!-- Center Shaft down from center scallop -->
  <path d="M 50,78 L 50,90" stroke="#18181b" stroke-width="2.8" stroke-linecap="round" />
  <!-- Metallic Gold Collar Ring -->
  <circle cx="50" cy="90" r="1.8" fill="#eab308" />
  <!-- Classic Wooden J-Handle -->
  <path d="M 50,90 C 50,97 44,101 37,101 C 31,101 28,97 28,92" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" />
</svg>`;

fs.writeFileSync('scratch/test_umbrella2.svg', svg);
console.log('Saved scratch/test_umbrella2.svg');
