/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // Perhatikan: Menggunakan '@tailwindcss/postcss' bukan 'tailwindcss'
    '@tailwindcss/postcss': {},
  },
};

export default config;