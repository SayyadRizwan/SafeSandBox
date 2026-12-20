// Neutral demo lesson used to exercise the branching engine.
// Schema (see lessonValidator.js for the rules):
//   lesson: { id, title{en,hi}, startNode, takeaway{en,hi}, nodes{} }
//   decision node: { id, message{en,hi}, tip?{en,hi}, options[2..3] }
//   option: { id, text{en,hi}, next, explanation{en,hi}, correct?, tip?{en,hi} }
//   end node: { id, end: true, message{en,hi}, takeaway{en,hi} }

export const demoLibraryLesson = {
  id: 'demo-library-visit',
  title: { en: 'A Visit to the Library', hi: 'पुस्तकालय की सैर' },
  startNode: 'start',
  takeaway: {
    en: 'Asking for help early and noting important details makes everyday tasks easier.',
    hi: 'जल्दी मदद माँगने और ज़रूरी बातें लिख लेने से रोज़मर्रा के काम आसान हो जाते हैं।',
  },
  nodes: {
    start: {
      id: 'start',
      message: {
        en: 'You walk into the library to find a book about gardening. What do you do first?',
        hi: 'आप बागवानी की किताब ढूँढने पुस्तकालय जाते हैं। सबसे पहले आप क्या करते हैं?',
      },
      options: [
        {
          id: 'ask',
          text: { en: 'Ask the librarian for help', hi: 'पुस्तकालयाध्यक्ष से मदद माँगें' },
          next: 'librarian',
          correct: true,
          explanation: {
            en: 'Librarians know the catalogue and can point you to the right shelf quickly.',
            hi: 'पुस्तकालयाध्यक्ष सूची जानते हैं और आपको सही अलमारी तक जल्दी पहुँचा सकते हैं।',
          },
        },
        {
          id: 'browse',
          text: { en: 'Browse the shelves by yourself', hi: 'खुद अलमारियाँ देखें' },
          next: 'wander',
          correct: false,
          explanation: {
            en: 'Browsing can be pleasant, but without knowing the section it may take a long time.',
            hi: 'देखना अच्छा लग सकता है, लेकिन सही हिस्सा पता न हो तो बहुत समय लग सकता है।',
          },
        },
      ],
    },
    wander: {
      id: 'wander',
      message: {
        en: 'Ten minutes later you still have not found it. All the shelves look alike.',
        hi: 'दस मिनट बाद भी किताब नहीं मिली। सारी अलमारियाँ एक जैसी दिखती हैं।',
      },
      tip: {
        en: 'It is never too late to ask for help.',
        hi: 'मदद माँगने में कभी देर नहीं होती।',
      },
      options: [
        {
          id: 'ask_now',
          text: { en: 'Ask the librarian now', hi: 'अब पुस्तकालयाध्यक्ष से पूछें' },
          next: 'librarian',
          correct: true,
          explanation: {
            en: 'Asking now saves you more wasted time.',
            hi: 'अभी पूछने से और समय बर्बाद नहीं होगा।',
          },
        },
        {
          id: 'leave',
          text: { en: 'Give up and leave', hi: 'हार मानकर चले जाएँ' },
          next: 'end_left',
          correct: false,
          explanation: {
            en: 'Leaving means the trip was wasted when help was just a few steps away.',
            hi: 'मदद पास होते हुए भी लौट जाने से पूरी यात्रा बेकार हो जाती है।',
          },
        },
      ],
    },
    librarian: {
      id: 'librarian',
      message: {
        en: 'The librarian points you to shelf 7B and asks whether you have a library card.',
        hi: 'पुस्तकालयाध्यक्ष आपको अलमारी 7B दिखाते हैं और पूछते हैं कि क्या आपके पास पुस्तकालय कार्ड है।',
      },
      options: [
        {
          id: 'show_card',
          text: { en: 'Show your card', hi: 'अपना कार्ड दिखाएँ' },
          next: 'borrow',
          correct: true,
          explanation: {
            en: 'With a card you can borrow the book right away.',
            hi: 'कार्ड होने पर आप किताब तुरंत ले जा सकते हैं।',
          },
        },
        {
          id: 'no_card',
          text: { en: 'Say you left it at home', hi: 'बताएँ कि कार्ड घर पर छूट गया' },
          next: 'register',
          correct: false,
          explanation: {
            en: 'Being honest is good, but you now need extra steps to borrow the book.',
            hi: 'सच बताना अच्छा है, पर अब किताब लेने के लिए अतिरिक्त कदम उठाने होंगे।',
          },
        },
      ],
    },
    register: {
      id: 'register',
      message: {
        en: 'Without the card you cannot borrow, but the librarian offers to make you a new one.',
        hi: 'कार्ड के बिना आप किताब नहीं ले सकते, लेकिन पुस्तकालयाध्यक्ष नया कार्ड बनाने का प्रस्ताव देते हैं।',
      },
      options: [
        {
          id: 'sign_up',
          text: { en: 'Sign up for a new card', hi: 'नया कार्ड बनवाएँ' },
          next: 'end_good',
          correct: true,
          explanation: {
            en: 'A new card takes a few minutes and solves the problem.',
            hi: 'नया कार्ड कुछ ही मिनटों में बन जाता है और समस्या हल हो जाती है।',
          },
        },
        {
          id: 'come_back',
          text: { en: 'Say you will come back another day', hi: 'कहें कि किसी और दिन आएँगे' },
          next: 'end_left',
          correct: false,
          explanation: {
            en: 'Coming back later means another trip for the same book.',
            hi: 'बाद में आने का मतलब उसी किताब के लिए दोबारा आना होगा।',
          },
        },
      ],
    },
    borrow: {
      id: 'borrow',
      message: {
        en: 'At the desk, the librarian says the book is due back in two weeks.',
        hi: 'काउंटर पर पुस्तकालयाध्यक्ष बताते हैं कि किताब दो हफ़्ते में लौटानी है।',
      },
      tip: {
        en: 'Dates are easy to forget unless you write them down.',
        hi: 'तारीख़ें लिखकर न रखें तो आसानी से भूल जाती हैं।',
      },
      options: [
        {
          id: 'note_date',
          text: { en: 'Write the due date down', hi: 'वापसी की तारीख़ लिख लें' },
          next: 'end_good',
          correct: true,
          explanation: {
            en: 'A written date is a reminder you can check later.',
            hi: 'लिखी हुई तारीख़ बाद में देखने के लिए याद दिलाती है।',
          },
        },
        {
          id: 'ask_renew',
          text: { en: 'Ask how to renew if you need more time', hi: 'पूछें कि ज़्यादा समय चाहिए तो नवीनीकरण कैसे होगा' },
          next: 'end_good',
          correct: true,
          explanation: {
            en: 'Knowing the renewal rules avoids late fees.',
            hi: 'नवीनीकरण के नियम जानने से देर का शुल्क नहीं लगता।',
          },
        },
        {
          id: 'ignore',
          text: { en: 'Nod, but do not note it down', hi: 'सिर हिलाएँ, पर कुछ न लिखें' },
          next: 'end_late',
          correct: false,
          explanation: {
            en: 'Without a note it is easy to forget the date.',
            hi: 'बिना लिखे तारीख़ भूल जाना आसान है।',
          },
        },
      ],
    },
    end_good: {
      id: 'end_good',
      end: true,
      message: {
        en: 'You leave with your book and you know when to return it.',
        hi: 'आप किताब लेकर निकलते हैं और आपको वापसी की तारीख़ पता है।',
      },
      takeaway: {
        en: 'Asking for help and noting key details makes tasks easier.',
        hi: 'मदद माँगने और ज़रूरी बातें लिखने से काम आसान हो जाते हैं।',
      },
    },
    end_late: {
      id: 'end_late',
      end: true,
      message: {
        en: 'Two weeks later you realise the book is overdue.',
        hi: 'दो हफ़्ते बाद आपको याद आता है कि किताब लौटाने की तारीख़ निकल चुकी है।',
      },
      takeaway: {
        en: 'Write down important dates so you do not miss them.',
        hi: 'ज़रूरी तारीख़ें लिख लें ताकि वे छूट न जाएँ।',
      },
    },
    end_left: {
      id: 'end_left',
      end: true,
      message: {
        en: 'You leave the library without the book.',
        hi: 'आप किताब के बिना पुस्तकालय से निकल जाते हैं।',
      },
      takeaway: {
        en: 'Asking for help early saves time and effort.',
        hi: 'जल्दी मदद माँगने से समय और मेहनत बचती है।',
      },
    },
  },
};

export default demoLibraryLesson;
