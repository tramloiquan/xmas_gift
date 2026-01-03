// Calculate positions in a circle
export const getCirclePositions = (
  count: number,
  radius: number,
  yPosition: number = 0
): Array<[number, number, number]> => {
  const positions: Array<[number, number, number]> = [];
  
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    positions.push([x, yPosition, z]);
  }
  
  return positions;
};

