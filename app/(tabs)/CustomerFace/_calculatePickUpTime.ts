export const calculatePickUpTime = (minutesToAdd: number) => {
  const now = new Date();
  now.setMinutes(now.getMinutes() + minutesToAdd); 

  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');

  return `${hours}:${minutes}`;
};

export default {};