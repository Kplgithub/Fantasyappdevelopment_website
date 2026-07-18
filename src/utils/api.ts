export const getApiBase = () => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  // Default to production API so local frontend development works without needing a local backend running.
  // To use a local backend, define NEXT_PUBLIC_API_URL in your .env.local file.
  // return "https://api.fantasyappdevelopment.com";
  return "http://localhost:7001"; // Default to localhost for local development
};
