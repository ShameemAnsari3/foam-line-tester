export const emailClients = {
  gmail: {
    name: 'Gmail',
    headerBg: 'bg-red-50',
    accentColor: 'bg-red-500',
    devices: {
      desktop: {
        maxLength: 60,
        previewLength: 90,
        subjectClass: 'text-base text-gray-900'
      },
      tablet: {
        maxLength: 45,
        previewLength: 70,
        subjectClass: 'text-sm text-gray-900'
      },
      mobile: {
        maxLength: 30,
        previewLength: 50,
        subjectClass: 'text-sm text-gray-900'
      }
    }
  },
  outlook: {
    name: 'Outlook',
    headerBg: 'bg-blue-50',
    accentColor: 'bg-blue-500',
    devices: {
      desktop: {
        maxLength: 55,
        previewLength: 85,
        subjectClass: 'text-base text-gray-900'
      },
      tablet: {
        maxLength: 40,
        previewLength: 65,
        subjectClass: 'text-sm text-gray-900'
      },
      mobile: {
        maxLength: 28,
        previewLength: 45,
        subjectClass: 'text-sm text-gray-900'
      }
    }
  },
  apple: {
    name: 'Apple Mail',
    headerBg: 'bg-gray-50',
    accentColor: 'bg-gray-500',
    devices: {
      desktop: {
        maxLength: 65,
        previewLength: 95,
        subjectClass: 'text-base text-gray-900'
      },
      tablet: {
        maxLength: 50,
        previewLength: 75,
        subjectClass: 'text-sm text-gray-900'
      },
      mobile: {
        maxLength: 35,
        previewLength: 55,
        subjectClass: 'text-sm text-gray-900'
      }
    }
  },
  yahoo: {
    name: 'Yahoo Mail',
    headerBg: 'bg-purple-50',
    accentColor: 'bg-purple-500',
    devices: {
      desktop: {
        maxLength: 58,
        previewLength: 88,
        subjectClass: 'text-base text-gray-900'
      },
      tablet: {
        maxLength: 42,
        previewLength: 68,
        subjectClass: 'text-sm text-gray-900'
      },
      mobile: {
        maxLength: 32,
        previewLength: 52,
        subjectClass: 'text-sm text-gray-900'
      }
    }
  },
  thunderbird: {
    name: 'Thunderbird',
    headerBg: 'bg-orange-50',
    accentColor: 'bg-orange-500',
    devices: {
      desktop: {
        maxLength: 70,
        previewLength: 100,
        subjectClass: 'text-base text-gray-900'
      },
      tablet: {
        maxLength: 55,
        previewLength: 80,
        subjectClass: 'text-sm text-gray-900'
      },
      mobile: {
        maxLength: 38,
        previewLength: 58,
        subjectClass: 'text-sm text-gray-900'
      }
    }
  },
  protonmail: {
    name: 'ProtonMail',
    headerBg: 'bg-indigo-50',
    accentColor: 'bg-indigo-500',
    devices: {
      desktop: {
        maxLength: 62,
        previewLength: 92,
        subjectClass: 'text-base text-gray-900'
      },
      tablet: {
        maxLength: 47,
        previewLength: 72,
        subjectClass: 'text-sm text-gray-900'
      },
      mobile: {
        maxLength: 33,
        previewLength: 53,
        subjectClass: 'text-sm text-gray-900'
      }
    }
  }
};