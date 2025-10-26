
import { Movie } from '../types';

const IPTV_LIST_URL = 'https://chemorena.com/filmes/filmes.txt';

// A list of CORS proxy services to try in order. This provides resilience
// in case one of the services is down or rate-limiting requests.
const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=', // Primary choice
  'https://corsproxy.io/?',            // Fallback
];

/**
 * Parses the raw M3U text data into an array of Movie objects.
 * @param {string} textData - The raw M3U playlist content.
 * @returns {Movie[]} An array of parsed Movie objects.
 */
const parseM3UData = (textData: string): Movie[] => {
  const lines = textData.split('\n').filter(line => line.trim() !== '' && !line.startsWith('#EXTM3U'));
  const movies: Movie[] = [];

  for (let i = 0; i < lines.length; i += 2) {
    const infoLine = lines[i];
    const streamUrl = lines[i + 1];

    if (!infoLine || !streamUrl || !infoLine.startsWith('#EXTINF')) {
      continue; // Skip malformed entries
    }
    
    // Example infoLine: #EXTINF:-1 tvg-id="" tvg-name="A BALEIA" tvg-logo="..." group-title="FILMES - DRAMA",A BALEIA
    
    const logoMatch = infoLine.match(/tvg-logo="([^"]*)"/);
    const logoUrl = logoMatch ? logoMatch[1] : `https://picsum.photos/seed/${i}/200/300`; // Fallback logo

    const categoryMatch = infoLine.match(/group-title="([^"]*)"/);
    const category = categoryMatch ? categoryMatch[1].trim() : 'Geral';

    const title = infoLine.split(',').pop()?.trim() || 'Untitled';
    
    if (streamUrl) {
       movies.push({
          id: `${i}-${title}`, // Create a more unique ID
          category,
          title,
          logoUrl,
          streamUrl: streamUrl.trim(),
          year: 0, // Placeholder year, will be replaced later
      });
    }
  }

  if (movies.length === 0) {
      console.warn("Parsing finished, but no movies were extracted. The M3U format might have changed or the response was empty.");
  }
  return movies;
};


/**
 * Fetches the movie list from a remote URL using a series of CORS proxies for resilience.
 * It tries each proxy in order until one successfully returns data.
 * @returns {Promise<Movie[]>} A promise that resolves to an array of Movie objects.
 */
export const fetchAndParseMovies = async (): Promise<Movie[]> => {
  let lastError: Error | null = null;

  for (const proxy of CORS_PROXIES) {
    const proxiedUrl = `${proxy}${encodeURIComponent(IPTV_LIST_URL)}`;
    try {
      const response = await fetch(proxiedUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const textData = await response.text();

      // If the response is empty, treat it as an error and try the next proxy.
      if (!textData.trim()) {
          throw new Error('Empty response from proxy');
      }

      const movies = parseM3UData(textData);
      
      // We got a response and parsed it.
      return movies;

    } catch (error) {
      console.warn(`Failed to fetch or parse using proxy ${proxy}:`, error);
      lastError = error as Error; // Save the error and continue to the next proxy.
    }
  }

  // If the loop completes without returning, all proxies have failed.
  console.error("Failed to fetch movie list from all available proxies.", lastError);
  // Re-throw the last encountered error to be displayed in the UI.
  throw lastError || new Error("Could not load movie data. Please check your network connection.");
};
