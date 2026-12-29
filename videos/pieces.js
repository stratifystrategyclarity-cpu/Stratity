// Each entry is one video on the page, in order. The first one opens the page.
// To swap a video: put name.mp4 and name.webp (its still picture) in media/ and edit the entry.
// bg, ink, soft, accent, on are the colours the page takes around that video.
// The colours of the rest of the page are at the top of the <style> in index.html.
const PIECES = [
  {
    file: 'motion', bg: '#140b03', ink: '#fbf3e2', soft: '#d6c3a3', accent: '#f2b63a', on: '#1c1003',
    ar: {
      title: 'بودكاست ودرس وإعلان، في فيديو واحد',
      text: 'كل مشهد يتحول إلى المشهد التالي بلا قطع مفاجئ: الميكروفون، ثم الكاميرا القديمة، ثم المنتج.',
      note: 'نموذج من إنتاجنا. لقطة المتحدث من مكتبة مجانية، وليس عميلًا.'
    },
    en: {
      title: 'A podcast, a lesson and an ad in one video',
      text: 'Each scene turns into the next with no sudden cut: the microphone, then the old camera, then the product.',
      note: 'A sample we made ourselves. The speaker is from a free footage library and is not a client.'
    }
  },
  {
    file: 'lesson', bg: '#dadada', ink: '#222222', soft: '#4a4a4a', accent: '#a80f1c', on: '#ffffff',
    ar: {
      title: 'معلومة مكتوبة، ومعلومة تتحرك',
      text: 'فيديو تعليمي يعرض رقمًا على ورقة ورقمًا يضخّه قلب ثلاثي الأبعاد، ثم يسألك أيهما بقي في ذاكرتك.',
      note: 'نموذج من إنتاجنا للمعلمين.'
    },
    en: {
      title: 'One fact on paper, one fact in motion',
      text: 'A teaching video that shows one number on a page and another pumped by a 3D heart, then asks which one you still remember.',
      note: 'A sample we made for teachers.'
    }
  },
  {
    file: 'gold', bg: '#1f0a08', ink: '#fbf1e4', soft: '#d9bfae', accent: '#e3ba5f', on: '#1f0a08',
    ar: {
      title: 'كلمة من القرآن، وبيت شعر يشرحها',
      text: 'درس قصير في غريب القرآن. تظهر كل كلمة مع صوت القارئ، وتُضاء الكلمة المشروحة وحدها.',
      note: 'نموذج من إنتاجنا. الصوت من تسجيل لمشاري العفاسي.'
    },
    en: {
      title: 'One word from the Quran, and the verse of poetry that explains it',
      text: 'A short lesson on rare Quranic words. Each word appears with the reciter\'s voice, and only the word being explained lights up.',
      note: 'A sample we made ourselves. The voice is from a recording by Mishary Alafasy.'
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
