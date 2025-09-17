export type Language = 'en' | 'ko' | 'ja' | 'zh';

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

  // Donation
  donate: string;
  donateDescription: string;

  // Audio Quality Settings
  audioQualitySettings: string;
  sampleRate: string;
  bitRate: string;
  bitDepth: string;
  channels: string;
  auto: string;
  stereo: string;
  mono: string;

  // YouTube Converter
  nextAudioLoading: string;
  youtubeAudioLoading: string;
  audioWaveformSelection: string;
  waveformInstructions: string;
  selectedRange: string;
  duration: string;
  start: string;
  end: string;
  back: string;
  nextSettings: string;
  extractingYoutubeAudio: string;
  loadingAudioData: string;
  youtubeExtractionFailed: string;
  youtubeExtractionError: string;
  preview: string;
  playing: string;
  previewInstructions: string;

  // Advanced Noise Reduction
  advancedNoiseReduction: string;
  noiseReductionType: string;
  noiseReductionIntensity: string;
  noiseReductionNone: string;
  noiseReductionBasic: string;
  noiseReductionRNN: string;
  noiseReductionFFT: string;
  noiseReductionWavelet: string;
  noiseReductionNLMeans: string;
  noiseIntensityLight: string;
  noiseIntensityMedium: string;
  noiseIntensityAggressive: string;
  noiseReductionBasicDesc: string;
  noiseReductionRNNDesc: string;
  noiseReductionFFTDesc: string;
  noiseReductionWaveletDesc: string;
  noiseReductionNLMeansDesc: string;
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
    documentDescription: 'Convert between PDF, Word, HTML, JPEG and various document formats',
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

    // Donation
    donate: 'Support Us',
    donateDescription: 'Help us keep this service free for everyone',

    // Audio Quality Settings
    audioQualitySettings: 'Audio Quality Settings',
    sampleRate: 'Sample Rate',
    bitRate: 'Bit Rate',
    bitDepth: 'Bit Depth',
    channels: 'Channels',
    auto: 'Auto',
    stereo: 'Stereo',
    mono: 'Mono',

    // YouTube Converter
    nextAudioLoading: 'Next: Audio Loading',
    youtubeAudioLoading: 'Loading YouTube audio...',
    audioWaveformSelection: 'Audio Waveform & Range Selection',
    waveformInstructions: 'Click to set start time, Shift+click to set end time',
    selectedRange: 'Selected Range',
    duration: 'Duration',
    start: 'Start',
    end: 'End',
    back: 'Back',
    nextSettings: 'Next: Settings',
    extractingYoutubeAudio: 'Extracting YouTube audio...',
    loadingAudioData: 'Loading audio data...',
    youtubeExtractionFailed: 'YouTube audio extraction failed',
    youtubeExtractionError: 'An error occurred while extracting YouTube audio',
    preview: 'Preview',
    playing: 'Playing',
    previewInstructions: 'Click play to preview selected audio range',

    // Advanced Noise Reduction
    advancedNoiseReduction: 'Advanced Noise Reduction',
    noiseReductionType: 'Noise Reduction Type',
    noiseReductionIntensity: 'Intensity',
    noiseReductionNone: 'None',
    noiseReductionBasic: 'Basic Filters',
    noiseReductionRNN: 'RNN (AI-based)',
    noiseReductionFFT: 'FFT Denoiser',
    noiseReductionWavelet: 'Wavelet Denoiser',
    noiseReductionNLMeans: 'Non-Local Means',
    noiseIntensityLight: 'Light',
    noiseIntensityMedium: 'Medium',
    noiseIntensityAggressive: 'Aggressive',
    noiseReductionBasicDesc: 'Simple high-pass and low-pass filters for basic noise removal',
    noiseReductionRNNDesc: 'AI-powered Recurrent Neural Network for advanced speech enhancement',
    noiseReductionFFTDesc: 'Frequency domain denoising using Fast Fourier Transform',
    noiseReductionWaveletDesc: 'Wavelet-based denoising for preserving audio quality',
    noiseReductionNLMeansDesc: 'Non-Local Means algorithm for broadband noise reduction',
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
    documentDescription: 'PDF, Word, HTML, JPEG 등 다양한 문서 형식 간 변환',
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

    // Donation
    donate: '후원하기',
    donateDescription: '무료 서비스 유지를 위해 후원해주세요',

    // Audio Quality Settings
    audioQualitySettings: '오디오 품질 설정',
    sampleRate: '샘플링 레이트',
    bitRate: '비트레이트',
    bitDepth: '비트 뎁스',
    channels: '채널',
    auto: '자동',
    stereo: '스테레오',
    mono: '모노',

    // YouTube Converter
    nextAudioLoading: '다음: 오디오 로딩',
    youtubeAudioLoading: 'YouTube 오디오 로딩 중...',
    audioWaveformSelection: '오디오 파형 및 구간 선택',
    waveformInstructions: '클릭으로 시작 시간, Shift+클릭으로 끝 시간을 설정하세요',
    selectedRange: '선택 구간',
    duration: '길이',
    start: '시작',
    end: '끝',
    back: '뒤로',
    nextSettings: '다음: 설정',
    extractingYoutubeAudio: 'YouTube 오디오 추출 중...',
    loadingAudioData: '오디오 데이터 로딩 중...',
    youtubeExtractionFailed: 'YouTube 오디오 추출 실패',
    youtubeExtractionError: 'YouTube 오디오 추출 중 오류가 발생했습니다',
    preview: '미리듣기',
    playing: '재생 중',
    previewInstructions: '재생 버튼을 클릭하여 선택한 구간을 미리들어보세요',

    // Advanced Noise Reduction
    advancedNoiseReduction: '고급 잡음 제거',
    noiseReductionType: '잡음 제거 방식',
    noiseReductionIntensity: '강도',
    noiseReductionNone: '사용 안함',
    noiseReductionBasic: '기본 필터',
    noiseReductionRNN: 'RNN (AI 기반)',
    noiseReductionFFT: 'FFT 디노이저',
    noiseReductionWavelet: '웨이블릿 디노이저',
    noiseReductionNLMeans: '논로컬 평균',
    noiseIntensityLight: '약함',
    noiseIntensityMedium: '보통',
    noiseIntensityAggressive: '강함',
    noiseReductionBasicDesc: '기본적인 잡음 제거를 위한 간단한 고역/저역 통과 필터',
    noiseReductionRNNDesc: '고급 음성 향상을 위한 AI 기반 순환 신경망',
    noiseReductionFFTDesc: '고속 푸리에 변환을 사용한 주파수 영역 디노이징',
    noiseReductionWaveletDesc: '오디오 품질을 보존하는 웨이블릿 기반 디노이징',
    noiseReductionNLMeansDesc: '광대역 잡음 제거를 위한 논로컬 평균 알고리즘',
  },

  ja: {
    // Header
    title: 'Free File Converter',

    // Navigation
    youtubeToMp3: 'YouTube → MP3',
    documentConversion: 'ドキュメント変換',
    audioConversion: 'オーディオ変換',
    jsonConversion: 'JSON変換',

    // Hero section
    heroTitle: '無料ファイル変換ツール',
    heroSubtitle: 'YouTubeダウンロードからドキュメント、オーディオ、JSON変換まで全てを一箇所で',

    // Feature descriptions
    youtubeDescription: 'YouTube動画を高品質のMP3ファイルに変換',
    documentDescription: 'PDF、Word、HTML、JPEG など様々なドキュメント形式間の変換',
    audioDescription: 'オーディオファイル形式変換とノイズ除去機能',
    jsonDescription: 'JSON、XML、YAML形式間の自由な変換',

    // Form labels
    youtubeUrl: 'YouTube URL',
    targetFormat: 'ターゲット形式',
    inputFormat: '入力形式',
    inputData: '入力データ',
    result: '結果',

    // Buttons
    convert: '変換',
    convertToMp3: 'MP3に変換',
    copy: 'コピー',

    // Progress messages
    processing: '変換リクエストを処理中...',
    gettingVideoInfo: 'YouTube動画情報を取得中...',
    downloadingMp3: 'MP3ファイルをダウンロード中...',
    completed: '変換完了！',
    converting: '変換中...',
    percentComplete: '% 完了',

    // Instructions
    instructionsTitle: '使用方法:',
    step1: '1. YouTube動画URLをコピーします',
    step2: '2. 上の入力欄にURLを貼り付けます',
    step3: '3. 「MP3に変換」ボタンをクリックします',
    step4: '4. 変換完了後、自動的にダウンロードされます',

    // Options
    applyNoiseReduction: 'ノイズ除去を適用',

    // Features info
    fastConversion: '高速変換',
    fastConversionDesc: '高性能サーバーで高速で正確なファイル変換',
    privacy: 'プライバシー保護',
    privacyDesc: 'ファイルは変換後すぐに削除され安全です',
    free: '完全無料',
    freeDesc: '登録なしで全機能を無料で利用',

    // Error messages
    enterYoutubeUrl: 'YouTube URLを入力してください',
    validYoutubeUrl: '正しいYouTube URLを入力してください（例：https://www.youtube.com/watch?v=...）',

    // Placeholders
    youtubePlaceholder: 'https://www.youtube.com/watch?v=... または https://youtu.be/...',
    jsonPlaceholder: 'データをここに貼り付けてください',

    // Donation
    donate: 'サポート',
    donateDescription: '無料サービスの維持にご協力ください',

    // Audio Quality Settings
    audioQualitySettings: 'オーディオ品質設定',
    sampleRate: 'サンプリングレート',
    bitRate: 'ビットレート',
    bitDepth: 'ビット深度',
    channels: 'チャンネル',
    auto: '自動',
    stereo: 'ステレオ',
    mono: 'モノラル',

    // YouTube Converter
    nextAudioLoading: '次: オーディオ読み込み',
    youtubeAudioLoading: 'YouTubeオーディオ読み込み中...',
    audioWaveformSelection: 'オーディオ波形と範囲選択',
    waveformInstructions: 'クリックで開始時刻、Shift+クリックで終了時刻を設定',
    selectedRange: '選択範囲',
    duration: '長さ',
    start: '開始',
    end: '終了',
    back: '戻る',
    nextSettings: '次: 設定',
    extractingYoutubeAudio: 'YouTubeオーディオ抽出中...',
    loadingAudioData: 'オーディオデータ読み込み中...',
    youtubeExtractionFailed: 'YouTubeオーディオ抽出失敗',
    youtubeExtractionError: 'YouTubeオーディオ抽出中にエラーが発生しました',
    preview: 'プレビュー',
    playing: '再生中',
    previewInstructions: '再生ボタンをクリックして選択した範囲をプレビューします',

    // Advanced Noise Reduction
    advancedNoiseReduction: '高度ノイズ除去',
    noiseReductionType: 'ノイズ除去方式',
    noiseReductionIntensity: '強度',
    noiseReductionNone: 'なし',
    noiseReductionBasic: '基本フィルター',
    noiseReductionRNN: 'RNN (AI ベース)',
    noiseReductionFFT: 'FFT デノイザー',
    noiseReductionWavelet: 'ウェーブレット デノイザー',
    noiseReductionNLMeans: 'ノンローカル平均',
    noiseIntensityLight: '軽い',
    noiseIntensityMedium: '中程度',
    noiseIntensityAggressive: '強い',
    noiseReductionBasicDesc: '基本的なノイズ除去のためのシンプルなハイパス・ローパスフィルター',
    noiseReductionRNNDesc: '高度な音声強化のためのAIベース再帰ニューラルネットワーク',
    noiseReductionFFTDesc: '高速フーリエ変換を使用した周波数領域デノイジング',
    noiseReductionWaveletDesc: 'オーディオ品質を保持するウェーブレットベースデノイジング',
    noiseReductionNLMeansDesc: '広帯域ノイズ除去のためのノンローカル平均アルゴリズム',
  },

  zh: {
    // Header
    title: 'Free File Converter',

    // Navigation
    youtubeToMp3: 'YouTube → MP3',
    documentConversion: '文档转换',
    audioConversion: '音频转换',
    jsonConversion: 'JSON转换',

    // Hero section
    heroTitle: '免费文件转换工具',
    heroSubtitle: '从YouTube下载到文档、音频、JSON转换，一站式解决方案',

    // Feature descriptions
    youtubeDescription: '将YouTube视频转换为高质量MP3文件',
    documentDescription: 'PDF、Word、HTML、JPEG 等各种文档格式转换',
    audioDescription: '音频文件格式转换及降噪功能',
    jsonDescription: 'JSON、XML、YAML格式间自由转换',

    // Form labels
    youtubeUrl: 'YouTube链接',
    targetFormat: '目标格式',
    inputFormat: '输入格式',
    inputData: '输入数据',
    result: '结果',

    // Buttons
    convert: '转换',
    convertToMp3: '转换为MP3',
    copy: '复制',

    // Progress messages
    processing: '正在处理转换请求...',
    gettingVideoInfo: '正在获取YouTube视频信息...',
    downloadingMp3: '正在下载MP3文件...',
    completed: '转换完成！',
    converting: '转换中...',
    percentComplete: '% 完成',

    // Instructions
    instructionsTitle: '使用方法:',
    step1: '1. 复制YouTube视频链接',
    step2: '2. 将链接粘贴到上方输入框',
    step3: '3. 点击"转换为MP3"按钮',
    step4: '4. 转换完成后将自动下载',

    // Options
    applyNoiseReduction: '应用降噪处理',

    // Features info
    fastConversion: '快速转换',
    fastConversionDesc: '高性能服务器提供快速准确的文件转换',
    privacy: '隐私保护',
    privacyDesc: '文件在转换后立即删除，确保安全',
    free: '完全免费',
    freeDesc: '无需注册，免费使用所有功能',

    // Error messages
    enterYoutubeUrl: '请输入YouTube链接',
    validYoutubeUrl: '请输入正确的YouTube链接（例：https://www.youtube.com/watch?v=...）',

    // Placeholders
    youtubePlaceholder: 'https://www.youtube.com/watch?v=... 或 https://youtu.be/...',
    jsonPlaceholder: '请将数据粘贴到这里',

    // Donation
    donate: '支持我们',
    donateDescription: '帮助我们保持服务免费',

    // Audio Quality Settings
    audioQualitySettings: '音频质量设置',
    sampleRate: '采样率',
    bitRate: '比特率',
    bitDepth: '位深度',
    channels: '声道',
    auto: '自动',
    stereo: '立体声',
    mono: '单声道',

    // YouTube Converter
    nextAudioLoading: '下一步: 音频加载',
    youtubeAudioLoading: 'YouTube音频加载中...',
    audioWaveformSelection: '音频波形和范围选择',
    waveformInstructions: '点击设置开始时间，Shift+点击设置结束时间',
    selectedRange: '选中范围',
    duration: '时长',
    start: '开始',
    end: '结束',
    back: '返回',
    nextSettings: '下一步: 设置',
    extractingYoutubeAudio: '提取YouTube音频中...',
    loadingAudioData: '加载音频数据中...',
    youtubeExtractionFailed: 'YouTube音频提取失败',
    youtubeExtractionError: '提取YouTube音频时发生错误',
    preview: '预览',
    playing: '播放中',
    previewInstructions: '点击播放按钮预览选中的音频片段',

    // Advanced Noise Reduction
    advancedNoiseReduction: '高级降噪',
    noiseReductionType: '降噪方式',
    noiseReductionIntensity: '强度',
    noiseReductionNone: '无',
    noiseReductionBasic: '基础滤波器',
    noiseReductionRNN: 'RNN (AI 智能)',
    noiseReductionFFT: 'FFT 降噪器',
    noiseReductionWavelet: '小波降噪器',
    noiseReductionNLMeans: '非局部均值',
    noiseIntensityLight: '轻度',
    noiseIntensityMedium: '中等',
    noiseIntensityAggressive: '强力',
    noiseReductionBasicDesc: '用于基本噪音去除的简单高通和低通滤波器',
    noiseReductionRNNDesc: '基于AI的循环神经网络进行高级语音增强',
    noiseReductionFFTDesc: '使用快速傅里叶变换的频域降噪',
    noiseReductionWaveletDesc: '保持音频质量的小波降噪',
    noiseReductionNLMeansDesc: '用于宽带噪音去除的非局部均值算法',
  },
};