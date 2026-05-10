export type ExerciseLink = {
  name: string;
  videoUrl?: string;
  gifUrl?: string;
};

export type Exercise = {
  id: string;
  name: string;
  warmupSets: string;
  workingSets: string;
  reps: string;
  rest: string;
  alternatives: ExerciseLink[];
  notesEn: string;
  notesAr: string;
  videoUrl?: string;
  gifUrl?: string;
};

export type WorkoutDayData = {
  id: string;
  index: number;
  titleEn: string;
  titleAr: string;
  exercises: Exercise[];
};

export type WarmupItem = {
  en: string;
  ar: string;
  videoUrl?: string;
};

const cleanLinks = (alternatives: ExerciseLink[]) => alternatives.filter((alternative) => alternative.name !== '*');

const e = (
  id: string,
  name: string,
  videoUrl: string | undefined,
  warmupSets: string,
  workingSets: string,
  reps: string,
  rest: string,
  alternatives: ExerciseLink[],
  notesEn: string,
  notesAr: string,
): Exercise => ({
  id,
  name,
  videoUrl,
  warmupSets,
  workingSets,
  reps,
  rest,
  alternatives: cleanLinks(alternatives),
  notesEn,
  notesAr,
});

export const program = {
  nameEn: '3 Days Full Body Split',
  nameAr: 'برنامج فول بادي 3 أيام',
  durationEn: '12 weeks',
  durationAr: '12 أسبوع',
  descriptionEn: 'A focused 3-day full-body split built for maximum muscle gain with minimum wasted time.',
  descriptionAr: 'برنامج تدريبي 3 أيام فقط في الأسبوع لأقصى زيادة في الكتلة العضلية بأقل وقت.',
};

export const workoutDays: WorkoutDayData[] = [
  {
    id: 'full-body-1',
    index: 1,
    titleEn: 'Full Body #1',
    titleAr: 'اليوم الأول',
    exercises: [
      e('smith-high-incline-press', 'Smith High Incline Press', 'https://youtube.com/shorts/1VvE6kXJ1Jg', '1~2', '1', '4~6', '3~5', [{ name: 'DB High Incline Press', videoUrl: 'https://youtube.com/shorts/AQ4Jcb556_I' }], 'Keep your hands slightly turned in to match the upper-chest fiber path and avoid flaring your elbows to ninety degrees.', 'ضم ايدك لجوه عشان تحاكي اتجاه الياف الصدر العالي بلاش تفتح كوعك 90 درجه'),
      e('t-bar-row', 'T Bar Row', 'https://youtube.com/shorts/d0n2wyqP_0U', '1~2', '1', '5~7', '3~5', [{ name: 'Incline DB Row', videoUrl: 'https://youtube.com/shorts/tDJ1930wyyA' }, { name: 'Cable Row', videoUrl: 'https://youtube.com/shorts/cYITDnHHoUs' }], 'Let your elbows travel outward as much as your shoulder comfort allows and aim close to a ninety-degree path.', 'افتح كيعانك لبره علي قد متقدر حاول تقرب من زايه ال90 علي حسب راحه كتفك ومرونتك'),
      e('machine-lateral-raises', 'Machine Lateral Raises', 'https://youtube.com/shorts/ay-KscqBbd8', '0', '1', '6~8', '3~5', [{ name: 'Cable Lateral Raises', videoUrl: 'https://youtube.com/shorts/WF9oZyEHnU4' }, { name: 'DB Lateral Raises', videoUrl: 'https://youtube.com/shorts/AMK2ju7Q68c' }], 'Drive the movement from the shoulder itself and avoid swinging the whole body.', 'حاول علي قد متقدر الحركه تبقي طالعه من كتفك لوحده مش جسمك كله'),
      e('machine-wide-grip-lat-pulldown', 'Machine Wide Grip Lat Pulldown', 'https://youtube.com/shorts/z9qcfPgQ4x0', '1~3', '1', '6~8', '3~5', [{ name: 'Cable Wide Grip Lat Pulldown', videoUrl: 'https://youtube.com/shorts/EZyiohrj6AQ' }], 'Focus on your elbow path and think about squeezing the shoulder blades together instead of pulling with the upper back.', 'ركز ف مسار كوعك وانك بتضم كتافك علي بعض مش بتسحب علي ضهرك العلوي'),
      e('db-preacher-curl', 'DB Preacher Curl', 'https://youtube.com/shorts/QSlGOTEGY6U', '0', '1', '6~10', '3~5', [{ name: 'Face Away Curl', videoUrl: 'https://youtube.com/shorts/ydM2_VRtEes' }, { name: 'DB Curls', videoUrl: 'https://youtube.com/shorts/x1SHMISDxxU' }], 'Do not create extra range from the shoulder or swing your torso; keep the curl driven by the elbow.', 'بلاش مدي حركي زياده من الكتف ومتمرجحش جسمك خلي الحركه كلها جايه من كوعك'),
      e('sa-tricep-pushdown', 'SA Tricep Pushdown', undefined, '0', '1', '6~10', '3~5', [{ name: 'Double Rope Pushdown' }], 'Do not overuse the core or move the shoulder around; the motion should be elbow extension only.', 'متدخلش الكور بزياده وتتمرجح وتحرك كتفك هي فرد للكوع فقط'),
      e('seated-leg-curl', 'Seated Leg Curl', 'https://youtube.com/shorts/j1nMlG_e79c', '1~2', '1', '8~12', '3~5', [{ name: 'Lying Leg Curl', videoUrl: 'https://youtube.com/shorts/fsjmpp8SZIQ' }], 'If neither curl machine is available, swap to SLDL.', 'لو الجهازين مش موجودين العبه SLDL'),
      e('leg-extension', 'Leg Extension', 'https://youtube.com/shorts/feQt2tJe_ks', '1~2', '1', '8~12', '3~5', [], 'If the machine is unavailable, use a banded leg extension variation.', 'لو الجهاز مش موجود العب BANDED LEG EXTENSTION'),
      e('leg-press-calf-raises', 'Leg Press Calf Raises', 'https://youtube.com/shorts/wfFMMCjSDDg', '1~2', '2', '5~7', '3~5', [{ name: 'Smith Calf Raises', videoUrl: 'https://www.youtube.com/shorts/8YuFuc9gqYg' }], 'Any straight-knee calf variation works, even with a dumbbell while standing on a step.', 'اي تمرينه ركبتك مفروده حتي لو مسكت دامبل ناحيه الرجل الي بتلعب ووقفت علي ستيب'),
      e('sa-rear-delt-flies', 'SA Rear Delt Flies', 'https://youtube.com/shorts/-FNusuPYDkM', '0', '1', '6~10', '3~5', [{ name: 'Reverse Pec Dec', videoUrl: 'https://www.youtube.com/shorts/p7PBTzvja4w' }], 'Separate the shoulder blades before you begin and keep the rear delt as the focus.', 'فك لوحين كتفك من قبل متبدا الحركه وحاول تركز علي كتفك الخلفي'),
      e('wrist-curls', 'Wrist Curls', 'https://youtube.com/shorts/2jGS_GuSA90', '0', '1', '6~10', '3~5', [], 'Let the fingers open in the stretch and choose a load that still allows a full contraction.', 'فط صوابعك تحت ف االاستطاله واختار وزن يخليك تعمل انقباض كامل'),
    ],
  },
  {
    id: 'full-body-2',
    index: 2,
    titleEn: 'Full Body #2',
    titleAr: 'اليوم الثاني',
    exercises: [
      e('hack-squat', 'Hack Squat', 'https://youtube.com/shorts/UzXKN92fujQ', '1~3', '1', '5~8', '3~5', [{ name: 'Smith Squat', videoUrl: 'https://www.youtube.com/shorts/auTv65tBsu8' }, { name: 'Leg Press', videoUrl: 'https://youtube.com/shorts/G5SNv5uM84Q' }], 'About one hundred twenty degrees of knee bend is enough to bias the quads, but still try to reach full depth you can control.', '120 درجه من ثني الركبه يكفي لاستهداف الكوادز, بس حاول تنزل للاخر'),
      e('seated-leg-curl-2', 'Seated Leg Curl', 'https://youtube.com/shorts/j1nMlG_e79c', '1~2', '1', '6~10', '3~5', [{ name: 'Lying Leg Curl', videoUrl: 'https://youtube.com/shorts/fsjmpp8SZIQ' }], 'Lock yourself into the seat and avoid rocking the back so the lower back does not take over.', 'ركز ف تثبيت نفسك ع الكرسي متمرجحش ضهرك عشان هتحس اللور باك شد'),
      e('hip-adduction', 'Hip Adduction', 'https://youtube.com/shorts/qfiyJLkQC3s', '1~2', '1', '6~8', '3~5', [{ name: 'Cable Hip Adduction', videoUrl: 'https://youtube.com/shorts/jsNc9yG2x_Q' }], 'Choose an appropriate load and build mobility and control gradually over time.', 'اختار وزن مناسب وحاول تزود مرونه العضله واحده واحده بالوقت'),
      e('t-bar-row-2', 'T Bar Row', 'https://youtube.com/shorts/d0n2wyqP_0U', '1~2', '1', '5~7', '3~5', [{ name: 'Incline DB Row', videoUrl: 'https://youtube.com/shorts/tDJ1930wyyA' }, { name: 'Cable Row', videoUrl: 'https://youtube.com/shorts/cYITDnHHoUs' }], 'Let your elbows travel outward as much as your shoulder comfort allows and aim close to a ninety-degree path.', 'افتح كيعانك لبره علي قد متقدر حاول تقرب من زايه ال90 علي حسب راحه كتفك ومرونتك'),
      e('chest-press-machine', 'Chest Press Machine', 'https://youtube.com/shorts/dnp30xZH2UI', '1~2', '1', '8~10', '3~5', [{ name: 'DB Flat Press', videoUrl: 'https://youtube.com/shorts/jmlQ7szxTqg' }, { name: 'Smith Flat Press', videoUrl: 'https://www.youtube.com/shorts/pbOihKgGiwQ' }], 'If your gym allows it and the machine feels poor, use the cable version instead.', 'لو الجيم يسمح تلعب ع الكيبل العب لو الجهاز مش كويس'),
      e('sa-lat-row', 'SA Lat Row', 'https://youtube.com/shorts/nXwinX8Mf0Y', '0', '1', '6~10', '3~5', [{ name: 'Cable SA Lat Row', videoUrl: 'https://youtube.com/shorts/o5Np1jY_mPU' }, { name: 'DB SA Lat Row', videoUrl: 'https://youtube.com/shorts/ibFuncziJLE' }], 'Do not twist around the rep; keep the body stable for the full motion.', 'بلاش تقعد تلف حوالين نفسك والتزم بثبات جسمك علي مدار الحركه'),
      e('machine-shoulder-press', 'Machine Shoulder Press', 'https://youtube.com/shorts/DtJY_WLvH7Q', '1', '1', '6~10', '3~5', [{ name: 'DB Shoulder Press', videoUrl: 'https://www.youtube.com/shorts/iXgTZx1RKrY' }], 'Pushing the hips forward should not turn into an exaggerated arch; keep the pelvis forward with the spine tall.', 'مش معني انك قدمت وسطك يبقي هتعمل ارش ملهاش علاقه خلي حوضك لقدام ولكن ضهرك مفرود مش متني'),
      e('db-preacher-curl-2', 'DB Preacher Curl', 'https://youtube.com/shorts/QSlGOTEGY6U', '0', '1', '6~10', '3~5', [{ name: 'Face Away Curl', videoUrl: 'https://youtube.com/shorts/ydM2_VRtEes' }, { name: 'DB Curls', videoUrl: 'https://youtube.com/shorts/x1SHMISDxxU' }], 'Do not create extra range from the shoulder or swing your torso; keep the curl driven by the elbow.', 'بلاش مدي حركي زياده من الكتف ومتمرجحش جسمك خلي الحركه كلها جايه من كوعك'),
      e('sa-tricep-pushdown-2', 'SA Tricep Pushdown', undefined, '0', '1', '6~10', '3~5', [{ name: 'Double Rope Pushdown' }], 'Do not overuse the core or move the shoulder around; the motion should be elbow extension only.', 'متدخلش الكور بزياده وتتمرجح وتحرك كتفك هي فرد للكوع فقط'),
      e('reverse-pec-dec', 'Reverse Pec Dec', 'https://www.youtube.com/shorts/p7PBTzvja4w', '0', '1', '6~10', '3~5', [{ name: 'SA Rear Delt Flies', videoUrl: 'https://youtube.com/shorts/-FNusuPYDkM' }], 'Separate the shoulder blades before you begin and keep the rear delt as the focus.', 'فك لوحين كتفك من قبل متبدا الحركه وحاول تركز علي كتفك الخلفي'),
      e('lat-pulldown-crunches', 'Lat Pulldown Crunches', 'https://youtube.com/shorts/PoJb1yOd6Y4', '0', '1', '6~10', '3~5', [{ name: 'Cable Crunch', videoUrl: 'https://www.youtube.com/shorts/hC35L2es1bs' }], 'Make the movement come from spinal flexion and extension instead of throwing the whole back around.', 'ركز ان الحركه تبقي طالعه من تني وفرد عمودك الفقري مش ضهرك كله بيتحرك'),
    ],
  },
  {
    id: 'full-body-3',
    index: 3,
    titleEn: 'Full Body #3',
    titleAr: 'اليوم الثالث',
    exercises: [
      e('sldl', 'SLDL', 'https://youtube.com/shorts/6RM-fjPM7sg', '1~3', '1', '5~7', '3~5', [{ name: 'RDL' }, { name: 'Hip Extension' }], 'If your mobility does not support SLDL yet, bend the knees slightly and use an RDL.', 'لو مرونتك متسمحش للsldl تقدر تتني ركبتك وتتمرن RDL'),
      e('45d-t-bar-row', '45D T Bar Row', 'https://youtube.com/shorts/d0n2wyqP_0U', '1~2', '2', '5~7', '3~5', [{ name: '45d Incline DB Row', videoUrl: 'https://youtube.com/shorts/tDJ1930wyyA' }, { name: '45D Cable Row', videoUrl: 'https://youtube.com/shorts/cYITDnHHoUs' }], 'Tuck the elbows in a little and aim for roughly a forty-five-degree path within your shoulder comfort.', 'اقفل كيعانك لجوه شويه حاول تقرب من زايه ال45 علي حسب راحه كتفك ومرونتك'),
      e('incline-chest-press-machine', 'Incline Chest Press Machine', 'https://youtube.com/shorts/Z5SvP3R_Szg', '1~2', '2', '6~8', '3~5', [{ name: 'DB Incline Press', videoUrl: 'https://www.youtube.com/shorts/YaDodATLCDY' }, { name: 'Smith Incline Press', videoUrl: 'https://www.youtube.com/shorts/pXnB5KhUxsQ' }], 'If your gym allows it and the machine feels poor, use the cable version instead.', 'لو الجيم يسمح تلعب ع الكيبل العب لو الجهاز مش كويس'),
      e('leg-extension-3', 'Leg Extension', 'https://youtube.com/shorts/feQt2tJe_ks', '1~2', '2', '6~10', '3~5', [], 'If the machine is unavailable, use a banded leg extension variation.', 'لو الجهاز مش موجود العب BANDED LEG EXTENSTION'),
      e('sa-y-raises', 'SA Y Raises', 'https://youtube.com/shorts/bknqqpRe8tE', '0', '2', '6~8', '3~5', [{ name: 'Machine Lateral Raises', videoUrl: 'https://youtube.com/shorts/ay-KscqBbd8' }, { name: 'DB Lateral Raises', videoUrl: 'https://youtube.com/shorts/AMK2ju7Q68c' }], 'Drive the movement from the shoulder itself and avoid swinging the whole body.', 'حاول علي قد متقدر الحركه تبقي طالعه من كتفك لوحده مش جسمك كله'),
      e('face-away-curl', 'Face Away Curl', 'https://youtube.com/shorts/ydM2_VRtEes', '0', '1', '6~10', '3~5', [{ name: 'DB Preacher Curl', videoUrl: 'https://youtube.com/shorts/QSlGOTEGY6U' }, { name: 'DB Curls', videoUrl: 'https://youtube.com/shorts/x1SHMISDxxU' }], 'Do not create extra range from the shoulder or swing your torso; keep the curl driven by the elbow.', 'بلاش مدي حركي زياده من الكتف ومتمرجحش جسمك خلي الحركه كلها جايه من كوعك'),
      e('overhead-extension', 'Overhead Extension', 'https://youtube.com/shorts/0sNnjugunwo', '0', '1', '6~10', '3~5', [{ name: 'DB Skull Crusher', videoUrl: 'https://www.youtube.com/shorts/mAAJpc4Gwiw' }], 'If the elbows feel irritated, switch to a regular pushdown instead.', 'لو كوعم وجعك العب بوش داون عادي جدااااا'),
      e('hip-adduction-3', 'Hip Adduction', 'https://youtube.com/shorts/qfiyJLkQC3s', '1~2', '1', '6~8', '3~5', [{ name: 'Cable Hip Adduction', videoUrl: 'https://youtube.com/shorts/jsNc9yG2x_Q' }], 'Brace firmly on the handle and do not let the body slide around the machine.', 'ثبت نفسك بالمقبض كويس ومتحركش نفسك ع الجهاز'),
      e('leg-press-calf-raises-3', 'Leg Press Calf Raises', 'https://youtube.com/shorts/wfFMMCjSDDg', '1~2', '2', '6~8', '3~5', [{ name: 'Smith Calf Raises', videoUrl: 'https://www.youtube.com/shorts/8YuFuc9gqYg' }], 'Any straight-knee calf variation works, even with a dumbbell while standing on a step.', 'اي تمرينه ركبتك مفروده حتي لو مسكت دامبل ناحيه الرجل الي بتلعب ووقفت علي ستيب'),
      e('wrist-curls-3', 'Wrist Curls', 'https://youtube.com/shorts/2jGS_GuSA90', '0', '1', '6~10', '3~5', [], 'Let the fingers open in the stretch and choose a load that still allows a full contraction.', 'فط صوابعك تحت ف االاستطاله واختار وزن يخليك تعمل انقباض كامل'),
    ],
  },
];

export const workoutDaysById = Object.fromEntries(workoutDays.map((day) => [day.id, day])) as Record<string, WorkoutDayData>;

export const schedule = [
  { id: 'd1', index: 1, titleEn: 'Full Body #1', titleAr: 'اليوم الأول', type: 'workout', dayId: 'full-body-1' },
  { id: 'd2', index: 2, titleEn: 'Rest Day', titleAr: 'يوم راحة', type: 'rest' },
  { id: 'd3', index: 3, titleEn: 'Full Body #2', titleAr: 'اليوم الثاني', type: 'workout', dayId: 'full-body-2' },
  { id: 'd4', index: 4, titleEn: 'Rest Day', titleAr: 'يوم راحة', type: 'rest' },
  { id: 'd5', index: 5, titleEn: 'Full Body #3', titleAr: 'اليوم الثالث', type: 'workout', dayId: 'full-body-3' },
  { id: 'd6', index: 6, titleEn: 'Rest Day', titleAr: 'يوم راحة', type: 'rest' },
] as const;

export const warmupSections: { titleEn: string; titleAr: string; items: WarmupItem[] }[] = [
  {
    titleEn: 'Preparation',
    titleAr: 'تجهيزات للتمرين',
    items: [
      {
        en: 'In less than 10 minutes, use these movements to improve joint function without draining your working-set energy.',
        ar: 'في اقل من 10 دقايق تقدر تتمرن التمارين دي لانها مش بتتعمل في الرفعات الخاصه بالبناء العضلي وهتحتاجها لتحسين وظايف جسمك. حاول تتحسن في رينجات التمارين دي وتقوي فيها بس متجهدش نفسك ف الشده',
      },
      { en: 'Pallof Press - 10 reps per side', ar: 'Pallof Press - 10 عدات لكل ناحية', videoUrl: 'https://youtube.com/shorts/ABKRrQajZIE' },
      { en: 'Pallof Rotation - 10 reps per side', ar: 'Pallof Rotation - 10 عدات لكل ناحية', videoUrl: 'https://youtube.com/shorts/nbbkibIUTSc' },
      { en: 'External Rotation - 10 reps', ar: 'External Rotation - 10 عدات', videoUrl: 'https://youtube.com/shorts/y0zmesZewlA' },
      { en: 'Scapula Push Plus - 10 reps', ar: 'Scapula Push Plus - 10 عدات', videoUrl: 'https://youtube.com/shorts/-kcan1ahMxk' },
    ],
  },
  {
    titleEn: 'Exercise-Specific Warm-Up',
    titleAr: 'مجاميع التسخين التخصصيه',
    items: [
      {
        en: 'One warm-up set for a light exercise: use about 60% of the working weight for 3 to 6 reps.',
        ar: 'مجموعه تسخين واحده (تمرين مش تقيل): استخدم حوالي 60% من الوزن الفعلي من 3 عدات ل 6 عدات تفتكر بيهم الحركه وترفع حراره جسمك',
      },
      {
        en: 'Two warm-up sets for a medium exercise: start near 50%, then use 75% to 80% for 3 reps.',
        ar: 'مجموعتين تسخين (تمرين متوسط الشده): استخدم حوالي 50% من الوزن الفعلي من 3 عدات ل 6 عدات في اول مجموعه. تاني مجموعه اختار من 75 ل 80% من وزنك الفعلي ل 3 عدات',
      },
      {
        en: 'Two to four warm-up sets for a heavy exercise: ramp from about 50%, then 75% to 80%, then 85% to 90% for 1 to 3 reps.',
        ar: '2-4 مجاميع تسخين (تمرين تقيل): استخدم حوالي 50% من الوزن الفعلي من 3 عدات ل 6 عدات. تاني مجموعه اختار من 75 ل 80% من وزنك الفعلي ل 3 عدات. اختار من 85 ل 90% من وزنك الفعلي ل 1-3 عدات',
      },
    ],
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
    'لا تغير البرنامج لمدة 12 أسبوع.',
    'لا تضيف مجموعات إضافية.',
    'لا تبدل التمارين إلا إذا كان الجهاز غير متاح.',
    'التقدم يكون فقط بزيادة الوزن أو العدات.',
    'استخدم روابط الفيديو بين المجموعات لمراجعة الأداء.',
    'تمرن قريب من الفشل العضلي الحقيقي حسب تعليمات الكابتن.',
  ],
};
