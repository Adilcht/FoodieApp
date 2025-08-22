import { createApi } from 'unsplash-js';

// Initialize the Unsplash API client
// You can get your access key by registering at https://unsplash.com/developers
export const unsplash = createApi({
  accessKey: 'TlVV8QO2m23d1EnAJ0_SLaXquAIpfRuhoMwFgXcXpsU',
});

// Function to fetch a random restaurant image
export const getRandomRestaurantImage = async () => {
  try {
    const result = await unsplash.photos.getRandom({
      query: 'restaurant food',
      orientation: 'landscape',
    });
    
    return result.response.urls.regular;
  } catch (error) {
    console.error('Error fetching Unsplash image:', error);
    return 'https://placehold.co/600x400?text=Restaurant'; // Fallback image
  }
};
