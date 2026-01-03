// Christmas Color Palette
export const COLORS = {
  // Gift box colors
  giftBoxes: [
    '#e63946', // Red
    '#2a9d8f', // Teal
    '#e76f51', // Orange
    '#8338ec', // Purple
    '#3a86ff', // Blue
    '#06ffa5', // Mint
  ],
  
  // Ribbon colors
  ribbons: [
    '#ffd700', // Gold
    '#c0c0c0', // Silver
    '#ffffff', // White
    '#8b0000', // Dark red
    '#006400', // Dark green
    '#ff1493', // Hot pink
  ],
  
  // Scene colors
  scene: {
    background: '#000000',
    fog: '#000000',
    ground: '#e8f4f8',
    sky: '#87ceeb',
  },
};

// Helper function to get random gift color
export const getRandomGiftColor = (): string => {
  return COLORS.giftBoxes[Math.floor(Math.random() * COLORS.giftBoxes.length)];
};

// Helper function to get random ribbon color
export const getRandomRibbonColor = (): string => {
  return COLORS.ribbons[Math.floor(Math.random() * COLORS.ribbons.length)];
};

