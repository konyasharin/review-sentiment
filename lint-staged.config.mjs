const eslintIn = (pkg) => (files) =>
  `pnpm --filter ${pkg} exec eslint --fix --max-warnings=0 ${files.map((f) => `"${f}"`).join(' ')}`;

export default {
  'apps/api/**/*.{js,ts}': eslintIn('@review-sentiment/api'),
  'apps/web/**/*.{js,jsx,ts,tsx}': eslintIn('@review-sentiment/web'),
};
