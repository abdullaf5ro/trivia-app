// Every piece of text the player sees, in both languages.
export type Lang = 'en' | 'ar';
export type Category = 'sports' | 'history';

export type Strings = {
  loginTitle: string;
  signupTitle: string;
  email: string;
  password: string;
  signIn: string;
  createAccount: string;
  switchToSignup: string;
  switchToSignin: string;
  fillBoth: string;
  passwordTooShort: string;
  checkEmail: string;
  signedInAs: (email: string) => string;
  signOut: string;
  scoreSaving: string;
  scoreSaved: string;
  scoreNotSaved: string;
  errInvalidLogin: string;
  errNotConfirmed: string;
  errAlreadyExists: string;
  errTooManyEmails: string;
  errNoInternet: string;
  errNotConfigured: string;
  chooseCategory: string;
  categorySports: string;
  categoryHistory: string;
  changeCategory: string;
  loading: string;
  couldntLoad: string;
  noQuestions: string;
  tryAgain: string;
  fullTime: string;
  questionOf: (n: number, total: number) => string;
  score: (score: number, total: number) => string;
  correct: string;
  wrong: string;
  next: string;
  seeResult: string;
  finalScore: string;
  outOf: (score: number, total: number) => string;
  correctAnswerA11y: string;
  wrongA11y: string;
  playAgain: string;
  changeLanguage: string;
  verdictPerfect: string;
  verdictGreat: string;
  verdictGood: string;
  verdictTough: string;
  aiMode: string;
  aiTitle: string;
  aiTopicLabel: string;
  aiTopicPlaceholder: string;
  aiQuizMe: string;
  aiWriting: string;
  aiErrorTitle: string;
  aiStatusCode: (code: number) => string;
  aiErrors: Record<AiErrorKind, string>;
  aiBack: string;
};

// Why the AI could not give us questions. The message for each kind is in `strings`.
export type AiErrorKind = 'no-key' | 'auth' | 'rate' | 'network' | 'timeout' | 'server' | 'bad-reply';

export const strings: Record<Lang, Strings> = {
  en: {
    loginTitle: 'Log in to play',
    signupTitle: 'Create your account',
    email: 'Email',
    password: 'Password',
    signIn: 'Log in',
    createAccount: 'Create account',
    switchToSignup: 'New here? Create an account',
    switchToSignin: 'Already have an account? Log in',
    fillBoth: 'Enter your email and password.',
    passwordTooShort: 'Password must be at least 6 characters.',
    checkEmail: 'Account created. Check your email to confirm it, then log in.',
    signedInAs: (email) => `Logged in as ${email}`,
    signOut: 'Log out',
    scoreSaving: 'Saving your score...',
    scoreSaved: 'Score saved ✓',
    scoreNotSaved: "Couldn't save your score (check your internet).",
    errInvalidLogin: 'Wrong email or password.',
    errNotConfirmed: 'Please confirm your email first (check your inbox).',
    errAlreadyExists: 'An account with this email already exists. Log in instead.',
    errTooManyEmails: 'Too many emails sent. Wait a little and try again.',
    errNoInternet: 'No internet connection. Check your Wi-Fi or mobile data.',
    errNotConfigured: 'Login is not set up (Supabase settings are missing in .env).',
    chooseCategory: 'Choose a category',
    categorySports: 'Sports',
    categoryHistory: 'History',
    changeCategory: 'Change category',
    loading: 'Loading questions...',
    couldntLoad: "Couldn't load questions",
    noQuestions: 'No questions came back.',
    tryAgain: 'Try again',
    fullTime: 'Full time',
    questionOf: (n, total) => `Question ${n} of ${total}`,
    score: (score, total) => `Score: ${score} / ${total}`,
    correct: 'Correct!',
    wrong: 'Wrong!',
    next: 'Next',
    seeResult: 'See result',
    finalScore: 'Final score',
    outOf: (score, total) => `${score} out of ${total}`,
    correctAnswerA11y: ', correct answer',
    wrongA11y: ', wrong',
    playAgain: 'Play again',
    changeLanguage: 'Change language',
    verdictPerfect: 'Perfect game! 🏆',
    verdictGreat: 'Great match!',
    verdictGood: 'Good effort!',
    verdictTough: 'Tough day on the pitch.',
    aiMode: 'AI mode',
    aiTitle: 'Pick any topic',
    aiTopicLabel: 'Topic',
    aiTopicPlaceholder: 'e.g. Cooking, Space, Tennis',
    aiQuizMe: 'Quiz me',
    aiWriting: 'Writing your questions...',
    aiErrorTitle: "Couldn't write your questions",
    aiStatusCode: (code) => `Status code: ${code}`,
    aiErrors: {
      'no-key': 'The AI key is missing. Add EXPO_PUBLIC_OPENROUTER_API_KEY to .env, then restart Expo.',
      auth: 'The AI key was not accepted. Check EXPO_PUBLIC_OPENROUTER_API_KEY in .env, then restart Expo.',
      rate: 'The free AI model is busy right now. Wait a moment and try again.',
      network: 'No internet connection. Check your Wi-Fi or mobile data.',
      timeout: 'The AI took too long to answer. Try again.',
      server: 'The AI service had a problem. Try again in a moment.',
      'bad-reply': 'The AI sent back questions we could not read. Try again.',
    },
    aiBack: 'Back to categories',
  },
  ar: {
    loginTitle: 'سجّل الدخول لتلعب',
    signupTitle: 'أنشئ حسابك',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    signIn: 'تسجيل الدخول',
    createAccount: 'إنشاء حساب',
    switchToSignup: 'جديد هنا؟ أنشئ حساباً',
    switchToSignin: 'لديك حساب؟ سجّل الدخول',
    fillBoth: 'أدخل بريدك الإلكتروني وكلمة المرور.',
    passwordTooShort: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.',
    checkEmail: 'تم إنشاء الحساب. افتح بريدك الإلكتروني لتأكيده، ثم سجّل الدخول.',
    signedInAs: (email) => `مسجّل الدخول باسم ${email}`,
    signOut: 'تسجيل الخروج',
    scoreSaving: 'جاري حفظ نتيجتك...',
    scoreSaved: 'تم حفظ النتيجة ✓',
    scoreNotSaved: 'تعذر حفظ نتيجتك (تحقق من الإنترنت).',
    errInvalidLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    errNotConfirmed: 'أكّد بريدك الإلكتروني أولاً (افتح صندوق الوارد).',
    errAlreadyExists: 'يوجد حساب بهذا البريد بالفعل. سجّل الدخول بدلاً من ذلك.',
    errTooManyEmails: 'تم إرسال رسائل كثيرة. انتظر قليلاً ثم حاول مرة أخرى.',
    errNoInternet: 'لا يوجد اتصال بالإنترنت. تحقق من الواي فاي أو بيانات الجوال.',
    errNotConfigured: 'تسجيل الدخول غير مُعدّ (إعدادات Supabase ناقصة في ملف .env).',
    chooseCategory: 'اختر الفئة',
    categorySports: 'الرياضة',
    categoryHistory: 'التاريخ',
    changeCategory: 'تغيير الفئة',
    loading: 'جاري تحميل الأسئلة...',
    couldntLoad: 'تعذر تحميل الأسئلة',
    noQuestions: 'لم تصل أي أسئلة.',
    tryAgain: 'حاول مرة أخرى',
    fullTime: 'نهاية المباراة',
    questionOf: (n, total) => `السؤال ${n} من ${total}`,
    score: (score, total) => `النتيجة: ${score} / ${total}`,
    correct: 'إجابة صحيحة!',
    wrong: 'إجابة خاطئة!',
    next: 'التالي',
    seeResult: 'عرض النتيجة',
    finalScore: 'النتيجة النهائية',
    outOf: (score, total) => `${score} من ${total}`,
    correctAnswerA11y: '، الإجابة الصحيحة',
    wrongA11y: '، إجابة خاطئة',
    playAgain: 'العب مرة أخرى',
    changeLanguage: 'تغيير اللغة',
    verdictPerfect: 'لعبة مثالية! 🏆',
    verdictGreat: 'أداء رائع!',
    verdictGood: 'محاولة جيدة!',
    verdictTough: 'يوم صعب على أرض الملعب.',
    aiMode: 'وضع الذكاء الاصطناعي',
    aiTitle: 'اختر أي موضوع',
    aiTopicLabel: 'الموضوع',
    aiTopicPlaceholder: 'مثال: الطبخ، الفضاء، التنس',
    aiQuizMe: 'اختبرني',
    aiWriting: 'جاري كتابة أسئلتك...',
    aiErrorTitle: 'تعذر كتابة أسئلتك',
    aiStatusCode: (code) => `رمز الحالة: ${code}`,
    aiErrors: {
      'no-key': 'مفتاح الذكاء الاصطناعي غير موجود. أضف EXPO_PUBLIC_OPENROUTER_API_KEY إلى ملف .env ثم أعد تشغيل Expo.',
      auth: 'تم رفض مفتاح الذكاء الاصطناعي. تحقق من EXPO_PUBLIC_OPENROUTER_API_KEY في ملف .env ثم أعد تشغيل Expo.',
      rate: 'نموذج الذكاء الاصطناعي المجاني مشغول الآن. انتظر قليلاً ثم حاول مرة أخرى.',
      network: 'لا يوجد اتصال بالإنترنت. تحقق من الواي فاي أو بيانات الجوال.',
      timeout: 'استغرق الذكاء الاصطناعي وقتاً طويلاً للرد. حاول مرة أخرى.',
      server: 'واجهت خدمة الذكاء الاصطناعي مشكلة. حاول مرة أخرى بعد قليل.',
      'bad-reply': 'أرسل الذكاء الاصطناعي أسئلة لم نتمكن من قراءتها. حاول مرة أخرى.',
    },
    aiBack: 'العودة إلى الفئات',
  },
};
