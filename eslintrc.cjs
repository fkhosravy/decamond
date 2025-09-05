module.exports = {
    extends: ['next', 'next/core-web-vitals'],
    rules: {
      'react-hooks/exhaustive-deps': 'off',  // غیرفعال کردن warningهای useEffect
      'react/display-name': 'off',          // غیرفعال کردن warningهای displayName
    },
  };
  