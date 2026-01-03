# Christmas Gift Box 3D App - Tauri Project Plan

## Project Overview
- Interactive 3D Christmas-themed application built with Tauri
- Features clickable gift boxes with opening animations
- Dynamic background with Christmas tree centerpiece and falling snow effects
- Cross-platform desktop application with native performance

---

## Technology Stack

### Core Framework
- **Tauri**: Native desktop application framework
- **Rust**: Backend/system layer
- **TypeScript/React**: Frontend UI layer

### 3D Graphics
- **Three.js**: WebGL-based 3D rendering engine
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers and abstractions for Three.js

### Animation & Effects
- **React Spring**: Physics-based animation library
- **@react-spring/three**: Spring animations for 3D objects
- **Framer Motion**: UI animations and transitions

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **CSS Modules**: Scoped styling for components

---

## Project Folder Structure

```
xmas_gift/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── styles/
│   │   ├── global.css
│   │   └── animations.css
│   ├── components/
│   │   ├── Scene/
│   │   │   ├── Scene.tsx
│   │   │   ├── Camera.tsx
│   │   │   ├── Lighting.tsx
│   │   │   ├── SceneSetup.tsx
│   │   │   └── index.ts
│   │   ├── GiftBox/
│   │   │   ├── GiftBox.tsx
│   │   │   ├── GiftBoxModel.tsx
│   │   │   ├── GiftBoxLid.tsx
│   │   │   ├── GiftBoxBody.tsx
│   │   │   ├── GiftBoxAnimations.tsx
│   │   │   └── index.ts
│   │   ├── Background/
│   │   │   ├── ChristmasTree.tsx
│   │   │   └── index.ts
│   │   ├── Effects/
│   │   │   ├── SnowParticles.tsx
│   │   │   └── index.ts
│   │   ├── UI/
│   │   │   ├── Overlay.tsx
│   │   │   ├── Instructions.tsx
│   │   │   ├── GiftCounter.tsx
│   │   │   ├── ResetButton.tsx
│   │   │   └── index.ts
│   │   └── Shared/
│   │       ├── LoadingScreen.tsx
│   │       ├── ErrorBoundary.tsx
│   │       └── index.ts
│   ├── hooks/
│   │   ├── useGiftBoxState.ts
│   │   ├── useSnowfall.ts
│   │   ├── use3DInteraction.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── geometryHelpers.ts
│   │   ├── materialHelpers.ts
│   │   ├── colorPalette.ts
│   │   ├── constants.ts
│   │   └── index.ts
│   ├── assets/
│   │   └── react.svg
│   └── types/
│       ├── gift.types.ts
│       └── scene.types.ts
├── src-tauri/
│   ├── src/
│   │   └── main.rs
│   ├── icons/
│   ├── Cargo.toml
│   └── tauri.conf.json
├── public/
├── docs/
│   ├── project_plan.md
│   └── deployment.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── README.md
```

---

## Installation & Setup Guidelines

### Prerequisites
- **Node.js**: Version 18.x or higher (LTS recommended, v20+ or v24 also supported)
- **npm**: Comes with Node.js (v8+ recommended)
- **Rust** (Optional): Only needed if running Tauri desktop mode
- **System Dependencies** (Optional, for Tauri only): 
  - macOS: Xcode Command Line Tools
  - Ubuntu/Debian Linux: webkit2gtk, libssl-dev, libgtk-3-dev

### Step 1: Install System Dependencies

#### macOS
```bash
# Install Xcode Command Line Tools (REQUIRED for Tauri)
xcode-select --install

# Install Node.js via nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.zshrc
nvm install --lts  # installs latest LTS version (recommended)
nvm use --lts
# Or install specific version: nvm install 24

# Alternative: Install via Homebrew
# (Optional - only if you prefer Homebrew over nvm)
# /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
# brew install node
```

#### Ubuntu/Debian Linux
```bash
# Update package lists
sudo apt update

# Install system dependencies for Tauri
sudo apt install -y \
  libwebkit2gtk-4.0-dev \
  build-essential \
  curl \
  wget \
  file \
  libssl-dev \
  libgtk-3-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev

# Install Node.js via nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install --lts  # installs latest LTS version (recommended)
nvm use --lts
# Or install specific version: nvm install 24

# Or install Node.js via apt
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 2: Install Rust

#### macOS & Ubuntu/Debian Linux
```bash
# Install Rust via rustup
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Follow the prompts (choose default installation)
# Source the cargo environment
source $HOME/.cargo/env

# Verify installation
rustc --version
cargo --version

# Update Rust to latest stable
rustup update stable
```

### Step 3: Create Tauri Project

#### Using npm
```bash
# Install create-tauri-app globally (optional)
npm install -g create-tauri-app

# Create new project
npm create tauri-app@latest

# Or without installing globally
npx create-tauri-app@latest

# During setup, select:
# - Project name: xmas_gift
# - Choose package manager: npm / pnpm / yarn
# - Choose UI template: React
# - Choose variant: TypeScript
# - Choose bundler: Vite
```

#### Using pnpm (recommended for faster installs)
```bash
# Install pnpm globally
curl -fsSL https://get.pnpm.io/install.sh | sh -
# Or via npm
npm install -g pnpm

# Create new project
pnpm create tauri-app

# Navigate to project
cd xmas_gift
```

#### Using yarn
```bash
# Install yarn globally
npm install -g yarn

# Create new project
yarn create tauri-app

# Navigate to project
cd xmas_gift
```

### Step 4: Install Frontend Dependencies

#### Navigate to project directory
```bash
cd xmas_gift
```

#### Install all dependencies at once (npm)
```bash
# Core dependencies
npm install \
  @tauri-apps/api \
  three \
  @react-three/fiber \
  @react-three/drei \
  @react-spring/three \
  framer-motion \
  zustand

# Styling dependencies
npm install -D \
  tailwindcss \
  postcss \
  autoprefixer

# Development dependencies (may already be installed)
npm install -D \
  @types/three \
  @vitejs/plugin-react \
  typescript
```

#### Install all dependencies at once (pnpm)
```bash
# Core dependencies
pnpm add \
  @tauri-apps/api \
  three \
  @react-three/fiber \
  @react-three/drei \
  @react-spring/three \
  framer-motion \
  zustand

# Styling dependencies
pnpm add -D \
  tailwindcss \
  postcss \
  autoprefixer

# Development dependencies
pnpm add -D \
  @types/three
```

#### Install all dependencies at once (yarn)
```bash
# Core dependencies
yarn add \
  @tauri-apps/api \
  three \
  @react-three/fiber \
  @react-three/drei \
  @react-spring/three \
  framer-motion \
  zustand

# Styling dependencies
yarn add -D \
  tailwindcss \
  postcss \
  autoprefixer

# Development dependencies
yarn add -D \
  @types/three
```

### Step 5: Configure Tailwind CSS

**For Tailwind CSS v4** (installed by default in newer projects):

Tailwind CSS v4 uses a simpler configuration. Just add the import to your main CSS file:

```css
/* In src/App.css or src/index.css */
@import "tailwindcss";
```

That's it! No config files needed for v4. Tailwind will automatically scan your files.

---

**For Tailwind CSS v3** (if you're using an older version):

```bash
# Initialize Tailwind CSS (creates config files)
npx tailwindcss init -p

# Edit tailwind.config.js to include paths:
# content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}']
```

---

### Step 6: Configure Build Tools

#### Create or update vite.config.ts
```bash
# File should already exist, verify with:
ls -la vite.config.ts
```

#### Create or update tsconfig.json
```bash
# File should already exist from template
cat tsconfig.json
```

### Step 7: Configure Tauri

#### Update Tauri configuration
```bash
# Edit src-tauri/tauri.conf.json
nano src-tauri/tauri.conf.json
# Or use your preferred editor (vim, code, etc.)
```

#### Build Tauri dependencies (first time)
```bash
# This will download and compile Rust dependencies
cd src-tauri
cargo fetch
cd ..
```

### Step 8: First Time Setup - Install Dependencies

**IMPORTANT**: When you first clone/pull this project, you must install dependencies:

```bash
# Navigate to project directory
cd xmas_gift

# Install all dependencies
npm install

# This will install:
# - React, Three.js, and all frontend dependencies
# - Tauri CLI and build tools
# - TypeScript and development tools
```

### Step 9: Run Development Server

#### Option A: Web-Only Mode (Faster, No Tauri)
Use this for quick frontend development without launching the Tauri desktop app:

```bash
npm run dev
```

This runs only the Vite dev server at `http://localhost:1420` in your browser.

#### Option B: Full Tauri Desktop App
Use this to test the full desktop application:

```bash
npm run tauri dev
```

This builds both the Vite frontend and launches the Tauri desktop window.

**Note**: First-time Tauri build will take several minutes as it compiles Rust dependencies.

### Step 10: Verify Installation

#### Check that everything is working
```bash
# Verify installed versions
node --version        # Should be v18+ or v20+
npm --version         # Should be v8+
rustc --version       # Should show Rust version
cargo --version       # Should show Cargo version

# Check Tauri CLI (if using Tauri mode)
npm run tauri --version
```

## Component Architecture

### Scene Component (Root 3D Container)
- Wraps entire Three.js canvas
- Sets up React Three Fiber renderer
- Manages global scene state
- Configures camera and controls
- Handles viewport responsiveness

### Gift Box Component System

#### GiftBox Container
- Main component orchestrating gift box behavior
- Manages open/closed state
- Handles click interactions
- Triggers opening animations
- Emits events on state changes

#### GiftBox Model
- Renders 3D geometry (box shape)
- Applies materials and textures
- Creates gift wrap patterns
- Adds decorative elements (ribbon, bow)
- Manages mesh properties

#### GiftBox Lid
- Separate component for box top
- Implements hinge animation
- Rotates on X/Y axis when opening
- Physics-based spring animation
- Reveals contents inside

#### GiftBox Body
- Bottom part of gift box
- Static positioning
- Contains surprise element
- Glowing effect when opened
- Particle emission on reveal

#### Gift Box Animations
- Opening sequence choreography
- Lid rotation and float
- Content reveal animation
- Celebration particle effects
- Sound effect triggers

### Background System

#### Christmas Tree Component
- Central 3D Christmas tree loaded from GLB model
- Animated decorative elements (lights, star)
- Glowing ornaments with blinking effects
- Top star with twinkling animation
- Point lights for ambient glow effects

### Effects System

#### Snow Particles
- Particle system for falling snow
- Thousands of individual snowflakes
- Randomized positions and velocities
- Continuous falling animation
- Performance-optimized particle system

### UI Overlay Components

#### Instructions Overlay
- Initial welcome message
- Click instruction prompt
- Fade out on first interaction
- Styled with glassmorphism

#### Gift Counter
- Displays gifts opened vs total
- Progress bar visualization
- Achievement unlocks
- Animated on count change

#### Reset Button
- Positioned in corner
- Resets all gift boxes
- Confirmation dialog
- Smooth state reset animation

---

## State Management Strategy

### Global State
- **Gift Box States**: Array tracking each box (opened/closed)
- **User Progress**: Count of opened gifts
- **Animation State**: Currently playing animations
- **Scene Settings**: Quality, effects toggle

### Local State
- Individual gift box hover state
- Click interaction feedback
- Animation completion flags
- Loading states per component

### State Management Library
- Use Zustand for lightweight global state
- React Context for theme/settings
- Local useState for component-specific state
- useReducer for complex state transitions

---

## 3D Scene Setup

### Camera Configuration
- Perspective camera with FOV 60-75
- Positioned to show all gifts and snowman
- Orbital controls (optional) for user rotation
- Smooth position transitions
- Auto-rotation (optional, slow)

### Lighting Setup
- **Ambient Light**: Soft global illumination
- **Directional Light**: Main light source (moon/sun)
- **Point Lights**: On gift boxes for highlights, tree base, and top star
- **Hemisphere Light**: Sky and ground colors
- **Dynamic Lights**: Animated point lights for tree decorations

### Material Strategy
- PBR materials for realism
- Emissive materials for glowing effects
- Standard materials for performance
- Custom shaders for snow sparkle
- Texture mapping for gift wrapping

### Geometry Approach
- Use primitives (BoxGeometry, SphereGeometry)
- Minimal poly count for performance
- LOD (Level of Detail) for distance
- Instanced meshes for repeated elements
- Custom BufferGeometry for snowflakes

---

## Animation System

### Gift Opening Animation Sequence
- **Phase 1**: Scale up slightly on hover
- **Phase 2**: Lid begins to lift (hinge rotation)
- **Phase 3**: Lid fully opens (90-120 degrees)
- **Phase 4**: Contents emerge with glow
- **Phase 5**: Celebration particles burst
- **Phase 6**: Settle into open state

### Continuous Animations
- Snowflakes falling perpetually
- Gift boxes idle breathing/bobbing
- Christmas tree ornament blinking
- Top star twinkling and rotation
- Light pulsing effects

### Animation Timing
- Use spring physics for natural feel
- Easing functions for smoothness
- Staggered animations for visual interest
- Duration based on user interaction distance
- Pause/resume capability

---

## Interaction Design

### Mouse Interactions
- **Hover**: Gift box scales up, cursor changes, highlight glow
- **Click**: Triggers opening animation
- **Drag**: Optional camera orbit control
- **Wheel**: Optional zoom in/out

### Touch Interactions (Future)
- Tap to open gift
- Pinch to zoom
- Swipe to rotate view
- Multi-touch gesture support

### Raycasting System
- Three.js Raycaster for click detection
- Efficient intersection testing
- Visual feedback on hover
- Priority system for overlapping objects
- Performance optimization with bounding boxes

---

## Performance Optimization

### Rendering Optimization
- Use instanced meshes for snowflakes
- Frustum culling for off-screen objects
- Level of detail (LOD) for distance objects
- Limit particle count based on device capability
- Use texture atlases to reduce draw calls

### Asset Optimization
- Compress textures (WebP, basis)
- Minimize model polygon counts
- Lazy load non-critical assets
- Use texture mipmaps
- Optimize shader complexity

### Code Optimization
- Memoize expensive computations
- Use React.memo for pure components
- Debounce/throttle event handlers
- Implement proper cleanup in useEffect
- Profile with React DevTools and Three.js stats

---

## Build & Distribution

### Development Build

**Web Mode** (Recommended for development):
```bash
npm run dev
```
- Runs Vite dev server only
- Fast hot reload
- Opens in browser at `http://localhost:1420`
- No Rust compilation needed
- Best for frontend development

**Tauri Mode** (For testing desktop features):
```bash
npm run tauri dev
```
- Compiles both frontend and Rust backend
- Opens native desktop window
- Slower initial build
- Required for testing Tauri-specific features

### Production Build

**Web Build**:
```bash
npm run build
```
- Creates optimized bundle in `dist/` folder
- Minifies and tree-shakes all code
- Ready for web hosting
- Optimized chunk splitting

**Tauri Desktop Build**:
```bash
npm run tauri build
```
- Creates native installers for your platform:
  - macOS: `.dmg` and `.app` bundle
  - Windows: `.msi` installer and `.exe`
  - Linux: `.AppImage`, `.deb`, `.rpm`
- Code signing available (optional)
- Auto-updater configuration
- Production-ready desktop app

---

## Development Workflow

### Phase 1: Foundation
- Set up Tauri project structure
- Configure build tools and dependencies
- Create basic component skeleton
- Establish state management patterns

### Phase 2: 3D Scene
- Implement Three.js canvas setup
- Create basic lighting and camera
- Import and configure Christmas tree GLB model
- Set up background elements and animations

### Phase 3: Gift Boxes
- Create gift box 3D geometry
- Implement click detection
- Build opening animation
- Add visual variety to gifts

### Phase 4: Snow Effects
- Implement particle system
- Create falling snow animation
- Optimize performance
- Add ambient effects

### Phase 5: UI Layer
- Build overlay components
- Add instructions and counters
- Implement controls
- Polish transitions

### Phase 6: Polish & Optimization
- Fine-tune animations
- Performance optimization
- Visual effects refinement
- User experience improvements

### Phase 7: Testing & Deploy
- Comprehensive testing
- Bug fixes and refinements
- Build production bundles
- Distribute application

---

## Best Practices

### Code Organization
- Follow component composition patterns
- Keep components small and focused
- Use TypeScript for type safety
- Implement proper error boundaries
- Document complex logic with comments

### 3D Best Practices
- Dispose of geometries and materials properly
- Use refs carefully with Three.js objects
- Avoid creating objects in render loops
- Implement proper cleanup in useEffect
- Profile and monitor FPS consistently

### Git Workflow
- Commit frequently with clear messages
- Use feature branches for development
- Tag releases with semantic versioning
- Maintain clean commit history
- Document breaking changes

---

## Resources & References

### Documentation
- Tauri official documentation
- Three.js documentation and examples
- React Three Fiber documentation
- React Spring documentation

### Learning Resources
- Three.js Journey course
- React Three Fiber tutorials
- Tauri example projects
- WebGL fundamentals

### Asset Sources
- Free 3D models: Sketchfab, Poly Haven
- Textures: Polly Haven, Texture Haven

---

## Notes

### Design Considerations
- Keep visual style cohesive and festive
- Balance visual fidelity with performance
- Ensure smooth animations on mid-range hardware
- Consider color accessibility
- Test on various screen sizes

### Technical Considerations
- Tauri has smaller bundle size than Electron
- Three.js is performant but requires optimization
- React Three Fiber abstracts Three.js complexity
- Consider WebGL support and fallbacks
- Profile memory usage with many particles

### User Experience
- Make interactions obvious and intuitive
- Provide clear visual feedback
- Keep loading times minimal
- Smooth and satisfying animations
- Ensure accessibility where possible

