export type Exercise = {
  id: string;
  name: string;
  warmupSets: string;
  workingSets: string;
  reps: string;
  rest: string;
  alternatives: string[];
  notesAr: string;
  videoUrl?: string;
  gifUrl?: string;
};

export const program = {
  nameEn: 'Coach Program',
  nameAr: 'برنامج الكابتن',
  durationEn: '12 weeks',
  durationAr: '12 أسبوع',
  descriptionEn: 'A focused full-body progression plan built for consistent strength and muscle gain.',
  descriptionAr: 'برنامج فول بادي منظم للتقدم في القوة والكتلة العضلية لمدة ثابتة.',
};

export const schedule = [
  { id: 'd1', index: 1, titleEn: 'Full Body #1', titleAr: 'اليوم الأول', type: 'workout' },
  { id: 'd2', index: 2, titleEn: 'Rest Day', titleAr: 'يوم راحة', type: 'rest' },
  { id: 'd3', index: 3, titleEn: 'Full Body #2', titleAr: 'اليوم الثاني', type: 'workout' },
  { id: 'd4', index: 4, titleEn: 'Rest Day', titleAr: 'يوم راحة', type: 'rest' },
  { id: 'd5', index: 5, titleEn: 'Full Body #3', titleAr: 'اليوم الثالث', type: 'workout' },
] as const;

export const fullBodyOne: Exercise[] = [
  {
    id: 'smith-high-incline',
    name: 'Smith High Incline Press',
    warmupSets: '1~2',
    workingSets: '1',
    reps: '4~6',
    rest: '3~5',
    alternatives: ['DB High Incline Press'],
    notesAr: 'ضم ايدك لجوه عشان تحاكي اتجاه الياف الصدر العالي بلاش تفتح كوعك 90 درجه',
  },
  {
    id: 't-bar-row',
    name: 'T Bar Row',
    warmupSets: '1~2',
    workingSets: '1',
    reps: '5~7',
    rest: '3~5',
    alternatives: ['Incline DB Row', 'Cable Row'],
    notesAr: 'افتح كيعانك لبره علي قد متقدر حاول تقرب من زايه ال90 علي حسب راحه كتفك ومرونتك',
  },
  {
    id: 'machine-lateral-raises',
    name: 'Machine Lateral Raises',
    warmupSets: '0',
    workingSets: '1',
    reps: '6~8',
    rest: '3~5',
    alternatives: ['Cable Lateral Raises', 'DB Lateral Raises'],
    notesAr: 'حاول علي قد متقدر الحركه تبقي طالعه من كتفك لوحده مش جسمك كله',
  },
];

export const warmupSections = [
  {
    titleEn: 'General warm-up',
    titleAr: 'الإحماء العام',
    itemsEn: ['5 minutes easy cardio', 'Shoulder circles and scapular movement', 'Two light ramp-up movements'],
    itemsAr: ['٥ دقائق كارديو خفيف', 'دوائر كتف وتحريك لوح الكتف', 'حركتين تمهيد خفيف قبل التمرين'],
  },
  {
    titleEn: 'Exercise-specific warm-up',
    titleAr: 'إحماء خاص بالتمرين',
    itemsEn: ['Use the same movement pattern', 'Keep warm-up sets away from failure', 'Rest enough before the working set'],
    itemsAr: ['استخدم نفس مسار الحركة', 'خلي مجموعات الإحماء بعيدة عن الفشل', 'استريح كفاية قبل مجموعة العمل'],
  },
];

export const notes = {
  en: [
    'Do not change the program for 12 weeks.',
    'Do not add extra sets.',
    'Do not swap exercises unless equipment is unavailable.',
    'Progress only by increasing weight or reps.',
    'Use video links between sets to check form.',
    'Train close to true muscular failure according to coach instructions.',
  ],
  ar: [
    'لا تغير البرنامج لمدة ١٢ أسبوع.',
    'لا تضيف مجموعات إضافية.',
    'لا تبدل التمارين إلا إذا كان الجهاز غير متاح.',
    'التقدم يكون فقط بزيادة الوزن أو العدات.',
    'استخدم روابط الفيديو بين المجموعات لمراجعة الأداء.',
    'تمرن قريب من الفشل العضلي الحقيقي حسب تعليمات الكابتن.',
  ],
};
