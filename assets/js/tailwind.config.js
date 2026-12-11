    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
            inter: ['Inter', 'system-ui', 'sans-serif'],
          },
          colors: {
            brand: {
              50: '#EEF2FF',
              100: '#E0E7FF',
              200: '#C7D2FE',
              300: '#A5B4FC',
              400: '#818CF8',
              500: '#6366F1',
              600: '#4F46E5',
              700: '#4338CA',
              800: '#3730A3',
              900: '#312E81',
            },
            accent: {
              400: '#FBBF24',
              500: '#F59E0B',
              600: '#D97706',
            },
            obsidian: {
              950: '#0B0F19',
              900: '#0F1624',
              850: '#131A2A',
              800: '#1A2338',
              700: '#26324D',
            }
          },
          boxShadow: {
            'soft': '0 10px 30px -10px rgba(17, 24, 39, 0.06)',
            'card': '0 4px 20px -2px rgba(17, 24, 39, 0.04)',
            'float': '0 14px 35px -8px rgba(17, 24, 39, 0.12)',
          }
        }
      }
    };
