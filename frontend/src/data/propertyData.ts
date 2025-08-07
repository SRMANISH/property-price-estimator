// This file now fetches data from the backend API instead of local JSON files
// The locations will be fetched dynamically from the backend

export const bedroomOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const bathroomOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const getSizeRange = () => {
  return {
    min: 500,
    max: 10000,
    step: 100
  };
};
