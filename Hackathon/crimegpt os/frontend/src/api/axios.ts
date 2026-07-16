// Placeholder HTTP Client (mocking axios interface)
const api = {
  get: async (url: string) => {
    console.log(`GET request to: ${url}`);
    return { data: {} };
  },
  post: async (url: string, data?: any) => {
    console.log(`POST request to: ${url}`, data);
    return { data: {} };
  },
  put: async (url: string, data?: any) => {
    console.log(`PUT request to: ${url}`, data);
    return { data: {} };
  },
  delete: async (url: string) => {
    console.log(`DELETE request to: ${url}`);
    return { data: {} };
  },
};

export default api;

