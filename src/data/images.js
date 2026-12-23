// Then and now pairs. Both pictures of a pair share one frame, so the main lines meet under the wipe.
// author, date, licence and page are copied from each Wikimedia Commons file page (opened 22 December 2026).

const PDM = 'https://creativecommons.org/publicdomain/mark/1.0/';
const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0';
const CROPPED = { ar: 'صورة مقصوصة ومصغرة', en: 'cropped and resized' };

export const PLACES = [
  {
    id: 'bab-zuweila',
    landmark: 'bab-zuweila',
    title: { ar: 'باب زويلة', en: 'Bab Zuweila' },
    then: {
      src: 'images/bab-zuweila-then.jpg', w: 1050, h: 1400,
      author: 'Louis Haghe',
      date: '1848',
      title: 'Egypt and Nubia, Volume III: Minarets, and Grand Entrance of the Metwaleys, at Cairo',
      licence: 'CC0 1.0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
      page: 'https://commons.wikimedia.org/wiki/File:Louis_Haghe_-_Egypt_and_Nubia,_Volume_III-_Minarets,_and_Grand_Entrance_of_the_Metwaleys,_-_2012.194_-_Cleveland_Museum_of_Art.jpg',
      changes: CROPPED,
      caption: {
        ar: 'باب زويلة من داخل المدينة في لوحة مطبوعة سنة 1848 عن رسم لديفيد روبرتس، وفوق البوابة مبانٍ لم تعد موجودة.',
        en: 'Bab Zuweila from inside the city, in a print of 1848 after David Roberts, with buildings on top of the gate that are gone today.',
      },
    },
    now: {
      src: 'images/bab-zuweila-now.jpg', w: 1050, h: 1400,
      author: 'Djehouty',
      date: '2 November 2019',
      title: 'Bab Zuweila 2019-11-02a',
      licence: 'CC BY-SA 4.0',
      licenceUrl: BY_SA_4,
      page: 'https://commons.wikimedia.org/wiki/File:Bab_Zuweila_2019-11-02a.jpg',
      changes: CROPPED,
      caption: {
        ar: 'البوابة نفسها في نوفمبر 2019، والمئذنتان ما زالتا فوقها.',
        en: 'The same gate in November 2019, with its two minarets still standing above it.',
      },
    },
  },
  {
    id: 'bab-nasr',
    landmark: 'bab-nasr',
    title: { ar: 'باب النصر', en: 'Bab al-Nasr' },
    then: {
      src: 'images/bab-nasr-then.jpg', w: 1400, h: 1050,
      author: 'Impr. impériale',
      date: '1809',
      title: 'Le Kaire [Cairo]. Vue perspective de la porte appelée Bab el-Nasr',
      licence: 'Public domain',
      licenceUrl: PDM,
      page: 'https://commons.wikimedia.org/wiki/File:Le_Kaire_(Cairo)._Vue_perspective_de_la_porte_appel%C3%A9e_Bab_el-Nasr_(NYPL_b14212718-1268757).jpg',
      caption: {
        ar: 'باب النصر من خارج السور في كتاب «وصف مصر» سنة 1809، وعلى اليمين قبور عند أسفل البرج.',
        en: 'Bab al-Nasr from outside the wall in the Description de l’Égypte, 1809, with graves at the foot of the right tower.',
      },
    },
    now: {
      src: 'images/bab-nasr-now.jpg', w: 1400, h: 1050,
      author: 'R Prazeres',
      date: '18 June 2019',
      title: 'Bab al-Nasr DSCF9983',
      licence: 'CC BY-SA 4.0',
      licenceUrl: BY_SA_4,
      page: 'https://commons.wikimedia.org/wiki/File:Bab_al-Nasr_DSCF9983.jpg',
      changes: CROPPED,
      caption: {
        ar: 'باب النصر في يونيو 2019: البرجان كما هما، ومكان القبور رصيف وسيارات.',
        en: 'Bab al-Nasr in June 2019: the two towers look the same, with pavement and parked cars where the graves were.',
      },
    },
  },
  {
    id: 'qaitbay',
    landmark: 'qaitbay',
    title: { ar: 'مسجد السلطان قايتباي', en: 'Mosque of Sultan Qaitbay' },
    then: {
      src: 'images/qaitbay-then.jpg', w: 1050, h: 1400,
      author: 'Maison Bonfils (Beirut, Lebanon), photographer',
      date: '1867',
      title: 'Tombeaux des Khalifes. Kait-Beit. Egypte / Bonfils',
      licence: 'Public domain',
      licenceUrl: PDM,
      page: 'https://commons.wikimedia.org/wiki/File:Tombeaux_des_Khalifes._Kait-Beit._Egypte_-_Bonfils._LCCN2004668124.jpg',
      caption: {
        ar: 'مسجد قايتباي في القرافة الشمالية حوالي سنة 1867، والأرض حوله تراب وحجارة.',
        en: 'The Qaitbay mosque in the northern cemetery, about 1867, with bare earth and rubble around it.',
      },
    },
    now: {
      src: 'images/qaitbay-now.jpg', w: 1050, h: 1400,
      author: 'R Prazeres',
      date: '18 June 2019',
      title: 'Qaytbay complex DSCF0423',
      licence: 'CC BY-SA 4.0',
      licenceUrl: BY_SA_4,
      page: 'https://commons.wikimedia.org/wiki/File:Qaytbay_complex_DSCF0423.jpg',
      changes: CROPPED,
      caption: {
        ar: 'المسجد في يونيو 2019: القبة والمئذنة في مكانهما، وأمامه صف من السيارات.',
        en: 'The mosque in June 2019: the dome and minaret are still there, behind a row of cars.',
      },
    },
  },
  {
    id: 'sultan-hassan',
    landmark: 'sultan-hassan',
    title: { ar: 'مسجد السلطان حسن من القلعة', en: 'Sultan Hassan from the Citadel' },
    then: {
      src: 'images/sultan-hassan-then.jpg', w: 1200, h: 900,
      author: 'Photoglob Co., publisher',
      date: '1890',
      title: 'Kairo, Mosquée Sultan Hassan',
      licence: 'Public domain',
      licenceUrl: PDM,
      page: 'https://commons.wikimedia.org/wiki/File:Kairo,_Mosqu%C3%A9e_Sultan_Hassan_LCCN2017657142.jpg',
      caption: {
        ar: 'مسجد السلطان حسن حوالي سنة 1890، وعلى يمينه مسجد الرفاعي قبل أن يكتمل بناؤه.',
        en: 'The mosque of Sultan Hassan about 1890, with the Rifai mosque still unfinished to its right.',
      },
    },
    now: {
      src: 'images/sultan-hassan-now.jpg', w: 1200, h: 900,
      author: 'Djehouty',
      date: '14 November 2015',
      title: 'Historisches Kairo 2015-11-14a',
      licence: 'CC BY-SA 4.0',
      licenceUrl: BY_SA_4,
      page: 'https://commons.wikimedia.org/wiki/File:Historisches_Kairo_2015-11-14a.jpg',
      changes: CROPPED,
      caption: {
        ar: 'المنظر نفسه في نوفمبر 2015: مسجد الرفاعي اكتمل بمئذنتيه، والعمارات وصلت إلى الأفق.',
        en: 'The same view in November 2015: the Rifai mosque has its two minarets, and buildings reach the horizon.',
      },
    },
  },
  {
    id: 'qasr-nil-bridge',
    landmark: 'qasr-nil-bridge',
    title: { ar: 'أسود كوبري قصر النيل', en: 'The Qasr al-Nil lions' },
    then: {
      src: 'images/qasr-nil-bridge-then.jpg', w: 1400, h: 1050,
      author: 'Matson Collection',
      date: 'between 1934 and 1939',
      title: 'Egypt. River scenes. The Nile. Kasr-en-Nile. The large bronze lions next to the tower',
      licence: 'Public domain',
      licenceUrl: 'https://www.loc.gov/rr/print/res/258_mats.html', // rights page linked from the file page's licence box
      page: 'https://commons.wikimedia.org/wiki/File:Egypt._River_scenes._The_Nile._Kasr-en-Nile._The_large_bronze_lions_next_to_the_tower_LOC_matpc.17999.jpg',
      caption: {
        ar: 'أحد أسود كوبري قصر النيل بين سنتي 1934 و1939، وبجانبه رجل يلبس الطربوش.',
        en: 'One of the Qasr al-Nil bridge lions between 1934 and 1939, with a man in a tarboosh beside it.',
      },
    },
    now: {
      src: 'images/qasr-nil-bridge-now.jpg', w: 1400, h: 1050,
      author: 'Marwa elchazly',
      date: '13 March 2021',
      title: 'مدخل كوبري قصر النيل',
      licence: 'CC BY-SA 4.0',
      licenceUrl: BY_SA_4,
      page: 'https://commons.wikimedia.org/wiki/File:%D9%85%D8%AF%D8%AE%D9%84_%D9%83%D9%88%D8%A8%D8%B1%D9%8A_%D9%82%D8%B5%D8%B1_%D8%A7%D9%84%D9%86%D9%8A%D9%84.jpg',
      changes: CROPPED,
      caption: {
        ar: 'اثنان من أسود الكوبري عند مدخله من ناحية ميدان التحرير في مارس 2021.',
        en: 'Two of the bridge lions at the Tahrir Square end, in March 2021.',
      },
    },
  },
];
