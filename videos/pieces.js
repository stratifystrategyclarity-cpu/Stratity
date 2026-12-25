// Each entry is one video on the page, in order. The first one opens the page.
// To swap a video: put name.mp4 and name.webp (its still picture) in media/ and edit the entry.
// bg, ink, soft, accent are the colours the page takes around that video.
const PIECES = [
  {
    file: 'gold', bg: '#1f0a08', ink: '#fbf1e4', soft: '#d9bfae', accent: '#e3ba5f', on: '#1f0a08',
    ar: {
      title: 'كلمة من القرآن، وبيت شعر يشرحها',
      text: 'فيديو قصير لدرس في غريب القرآن. تظهر كل كلمة مع صوت القارئ، وتُضاء الكلمة المشروحة وحدها.',
      note: 'نموذج من إنتاجنا. الصوت من تسجيل لمشاري العفاسي.'
    },
    en: {
      title: 'One word from the Quran, and the verse of poetry that explains it',
      text: 'A short lesson on rare Quranic words. Each word appears with the reciter\'s voice, and only the word being explained lights up.',
      note: 'A sample we made ourselves. The voice is from a recording by Mishary Alafasy.'
    }
  },
  {
    file: 'muallaqa', bg: '#f2ecde', ink: '#2a1a14', soft: '#5f4a3f', accent: '#9b2c1f', on: '#ffffff',
    ar: {
      title: 'معلّقة امرئ القيس في أقل من دقيقة',
      text: 'أربعة أبيات، وبعد كل بيت بطاقة فيها الكلمة القرآنية وسورتها ومعناها. التصميم نفسه يصلح لسلسلة كاملة من الدروس.',
      note: 'من سلسلة فيديوهات عن المعلّقات صنعناها. الصوت من تسجيل لمشاري العفاسي.'
    },
    en: {
      title: 'The Mu\'allaqa of Imru\' al‑Qays in under a minute',
      text: 'Four verses, each followed by a card with the Quranic word, its surah and its meaning. The same design can carry a whole series of lessons.',
      note: 'From a series on the Mu\'allaqat that we made. The voice is from a recording by Mishary Alafasy.'
    }
  },
  {
    file: 'sweets', bg: '#1d2b10', ink: '#f8f6e9', soft: '#c9d2b4', accent: '#f2a13c', on: '#1d1606',
    ar: {
      title: 'محل حلويات، من الشاشة إلى الطلب',
      text: 'إعلان بمشهد ثلاثي الأبعاد: تتبدّل الحلوى فيتبدّل ضوء الغرفة معها، ثم يصل الطلب على واتساب.',
      note: 'نموذج من إنتاجنا لمحل وهمي اسمه زهر.'
    },
    en: {
      title: 'A sweets shop, from the screen to the order',
      text: 'An ad set in a 3D room: when the sweet changes, the light in the room changes with it, then the order arrives on WhatsApp.',
      note: 'A sample we made for a made-up shop called Zahr.'
    }
  }
];
