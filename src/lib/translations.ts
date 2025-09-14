export type Language = 'en' | 'ko';

export interface Translations {
  // Header
  title: string;

  // Navigation
  youtubeToMp3: string;
  documentConversion: string;
  audioConversion: string;
  jsonConversion: string;

  // Hero section
  heroTitle: string;
  heroSubtitle: string;

  // Feature descriptions
  youtubeDescription: string;
  documentDescription: string;
  audioDescription: string;
  jsonDescription: string;

  // Form labels
  youtubeUrl: string;
  targetFormat: string;
  inputFormat: string;
  inputData: string;
  result: string;

  // Buttons
  convert: string;
  convertToMp3: string;
  copy: string;

  // Progress messages
  processing: string;
  gettingVideoInfo: string;
  downloadingMp3: string;
  completed: string;
  converting: string;
  percentComplete: string;

  // Instructions
  instructionsTitle: string;
  step1: string;
  step2: string;
  step3: string;
  step4: string;

  // Options
  applyNoiseReduction: string;

  // Features info
  fastConversion: string;
  fastConversionDesc: string;
  privacy: string;
  privacyDesc: string;
  free: string;
  freeDesc: string;

  // Error messages
  enterYoutubeUrl: string;
  validYoutubeUrl: string;

  // Placeholders
  youtubePlaceholder: string;
  jsonPlaceholder: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Header
    title: 'Free File Converter',

    // Navigation
    youtubeToMp3: 'YouTube → MP3',
    documentConversion: 'Document Conversion',
    audioConversion: 'Audio Conversion',
    jsonConversion: 'JSON Conversion',

    // Hero section
    heroTitle: 'Free File Conversion Tool',
    heroSubtitle: 'From YouTube downloads to document, audio, and JSON conversion - everything in one place',

    // Feature descriptions
    youtubeDescription: 'Convert YouTube videos to high-quality MP3 files',
    documentDescription: 'Convert between PDF, Word, HTML and various document formats',
    audioDescription: 'Audio file format conversion with noise reduction features',
    jsonDescription: 'Free conversion between JSON, XML, and YAML formats',

    // Form labels
    youtubeUrl: 'YouTube URL',
    targetFormat: 'Target Format',
    inputFormat: 'Input Format',
    inputData: 'Input Data',
    result: 'Result',

    // Buttons
    convert: 'Convert',
    convertToMp3: 'Convert to MP3',
    copy: 'Copy',

    // Progress messages
    processing: 'Processing conversion request...',
    gettingVideoInfo: 'Getting YouTube video information...',
    downloadingMp3: 'Downloading MP3 file...',
    completed: 'Conversion completed!',
    converting: 'Converting...',
    percentComplete: '% Complete',

    // Instructions
    instructionsTitle: 'How to use:',
    step1: '1. Copy the YouTube video URL',
    step2: '2. Paste the URL in the input field above',
    step3: '3. Click the "Convert to MP3" button',
    step4: '4. The file will be automatically downloaded when conversion is complete',

    // Options
    applyNoiseReduction: 'Apply noise reduction',

    // Features info
    fastConversion: 'Fast Conversion',
    fastConversionDesc: 'Fast and accurate file conversion with high-performance servers',
    privacy: 'Privacy Protection',
    privacyDesc: 'Files are immediately deleted after conversion for your safety',
    free: 'Completely Free',
    freeDesc: 'Use all features for free without registration',

    // Error messages
    enterYoutubeUrl: 'Please enter a YouTube URL',
    validYoutubeUrl: 'Please enter a valid YouTube URL (e.g., https://www.youtube.com/watch?v=...)',

    // Placeholders
    youtubePlaceholder: 'https://www.youtube.com/watch?v=... or https://youtu.be/...',
    jsonPlaceholder: 'Paste your data here',
  },

  ko: {
    // Header
    title: 'Free File Converter',

    // Navigation
    youtubeToMp3: 'YouTube → MP3',
    documentConversion: '문서 변환',
    audioConversion: '오디오 변환',
    jsonConversion: 'JSON 변환',

    // Hero section
    heroTitle: '무료 파일 변환 도구',
    heroSubtitle: 'YouTube 다운로드부터 문서, 오디오, JSON 변환까지 모든 것을 한 곳에서',

    // Feature descriptions
    youtubeDescription: 'YouTube 동영상을 고품질 MP3 파일로 변환하세요',
    documentDescription: 'PDF, Word, HTML 등 다양한 문서 형식 간 변환',
    audioDescription: '오디오 파일 형식 변환 및 잡음 제거 기능',
    jsonDescription: 'JSON, XML, YAML 형식 간 자유로운 변환',

    // Form labels
    youtubeUrl: 'YouTube URL',
    targetFormat: '변환할 형식',
    inputFormat: '입력 형식',
    inputData: '입력 데이터',
    result: '결과',

    // Buttons
    convert: '변환하기',
    convertToMp3: 'MP3로 변환하기',
    copy: '복사',

    // Progress messages
    processing: '변환 요청을 처리 중...',
    gettingVideoInfo: 'YouTube 영상 정보를 가져오는 중...',
    downloadingMp3: 'MP3 파일 다운로드 중...',
    completed: '변환 완료!',
    converting: '변환 중...',
    percentComplete: '% 완료',

    // Instructions
    instructionsTitle: '사용 방법:',
    step1: '1. YouTube 영상 URL을 복사합니다',
    step2: '2. 위 입력창에 URL을 붙여넣습니다',
    step3: '3. "MP3로 변환하기" 버튼을 클릭합니다',
    step4: '4. 변환이 완료되면 자동으로 다운로드됩니다',

    // Options
    applyNoiseReduction: '잡음 제거 적용',

    // Features info
    fastConversion: '빠른 변환',
    fastConversionDesc: '고성능 서버로 빠르고 정확한 파일 변환',
    privacy: '개인정보 보호',
    privacyDesc: '파일은 변환 후 즉시 삭제되어 안전합니다',
    free: '완전 무료',
    freeDesc: '회원가입 없이 모든 기능을 무료로 이용',

    // Error messages
    enterYoutubeUrl: 'YouTube URL을 입력해주세요',
    validYoutubeUrl: '올바른 YouTube URL을 입력해주세요 (예: https://www.youtube.com/watch?v=...)',

    // Placeholders
    youtubePlaceholder: 'https://www.youtube.com/watch?v=... 또는 https://youtu.be/...',
    jsonPlaceholder: '데이터를 여기에 붙여넣으세요',
  },
};