import { Lesson } from '@/types';

export const lessons: Record<string, Lesson[]> = {
  'en-a1-u1': [
    {
      id: 'en-a1-u1-vocab',
      unitId: 'en-a1-u1',
      type: 'vocabulary',
      title: '问候语词汇',
      content: {
        words: [
          { id: 'v1', word: 'Hello', pronunciation: '/həˈloʊ/', meaning: '你好', example: 'Hello, how are you?', exampleTranslation: '你好，你怎么样？' },
          { id: 'v2', word: 'Goodbye', pronunciation: '/ɡʊdˈbaɪ/', meaning: '再见', example: 'Goodbye, see you tomorrow.', exampleTranslation: '再见，明天见。' },
          { id: 'v3', word: 'Thank you', pronunciation: '/θæŋk juː/', meaning: '谢谢', example: 'Thank you for your help.', exampleTranslation: '谢谢你的帮助。' },
          { id: 'v4', word: 'Please', pronunciation: '/pliːz/', meaning: '请', example: 'Please sit down.', exampleTranslation: '请坐下。' },
          { id: 'v5', word: 'Sorry', pronunciation: '/ˈsɒri/', meaning: '对不起', example: 'Sorry, I am late.', exampleTranslation: '对不起，我迟到了。' },
          { id: 'v6', word: 'Yes', pronunciation: '/jes/', meaning: '是的', example: 'Yes, I understand.', exampleTranslation: '是的，我明白了。' },
          { id: 'v7', word: 'No', pronunciation: '/noʊ/', meaning: '不', example: 'No, thank you.', exampleTranslation: '不，谢谢。' },
          { id: 'v8', word: 'Excuse me', pronunciation: '/ɪkˈskjuːz miː/', meaning: '打扰一下', example: 'Excuse me, where is the station?', exampleTranslation: '打扰一下，车站在哪里？' },
        ],
      },
    },
    {
      id: 'en-a1-u1-grammar',
      unitId: 'en-a1-u1',
      type: 'grammar',
      title: 'Be动词与主格人称',
      content: {
        explanation: 'Be动词（am/is/are）是英语中最基础的动词，表示"是"的意思。根据主语的不同，be动词的形式也不同：I → am，He/She/It → is，You/We/They → are。',
        questions: [
          { id: 'q1', question: 'I ___ a student.', options: ['am', 'is', 'are', 'be'], correctIndex: 0, hint: 'I 后面用 am' },
          { id: 'q2', question: 'She ___ from Japan.', options: ['am', 'is', 'are', 'be'], correctIndex: 1, hint: 'She 是第三人称单数' },
          { id: 'q3', question: 'They ___ my friends.', options: ['am', 'is', 'are', 'be'], correctIndex: 2, hint: 'They 是复数' },
          { id: 'q4', question: 'We ___ happy today.', options: ['am', 'is', 'are', 'be'], correctIndex: 2, hint: 'We 是复数主语' },
        ],
      },
    },
    {
      id: 'en-a1-u1-speaking',
      unitId: 'en-a1-u1',
      type: 'speaking',
      title: '自我介绍',
      content: {
        sentences: [
          { id: 's1', original: 'Hello, my name is John.', pronunciation: '/həˈloʊ, maɪ neɪm ɪz dʒɒn/', translation: '你好，我叫John。' },
          { id: 's2', original: 'Nice to meet you.', pronunciation: '/naɪs tuː miːt juː/', translation: '很高兴认识你。' },
          { id: 's3', original: 'I am from China.', pronunciation: '/aɪ æm frɒm ˈtʃaɪnə/', translation: '我来自中国。' },
          { id: 's4', original: 'How are you today?', pronunciation: '/haʊ ɑːr juː təˈdeɪ/', translation: '你今天怎么样？' },
        ],
      },
    },
    {
      id: 'en-a1-u1-listening',
      unitId: 'en-a1-u1',
      type: 'listening',
      title: '听问候对话',
      content: {
        questions: [
          { id: 'l1', type: 'choice', question: '对话中的人在说什么？', options: ['问候', '告别', '点餐', '问路'], correctAnswer: '问候' },
          { id: 'l2', type: 'choice', question: '第一个人叫什么名字？', options: ['Tom', 'John', 'Mary', 'Peter'], correctAnswer: 'John' },
          { id: 'l3', type: 'fill', question: '第二句话是 "Nice to ___ you."', correctAnswer: 'meet' },
          { id: 'l4', type: 'choice', question: '对话发生在什么场景？', options: ['学校', '商店', '初次见面', '电话中'], correctAnswer: '初次见面' },
        ],
      },
    },
  ],
  'en-a1-u2': [
    {
      id: 'en-a1-u2-vocab',
      unitId: 'en-a1-u2',
      type: 'vocabulary',
      title: '数字1-20',
      content: {
        words: [
          { id: 'v1', word: 'One', pronunciation: '/wʌn/', meaning: '一', example: 'I have one book.', exampleTranslation: '我有一本书。' },
          { id: 'v2', word: 'Two', pronunciation: '/tuː/', meaning: '二', example: 'Two cups of coffee.', exampleTranslation: '两杯咖啡。' },
          { id: 'v3', word: 'Three', pronunciation: '/θriː/', meaning: '三', example: 'Three days ago.', exampleTranslation: '三天前。' },
          { id: 'v4', word: 'Four', pronunciation: '/fɔːr/', meaning: '四', example: 'Four seasons.', exampleTranslation: '四季。' },
          { id: 'v5', word: 'Five', pronunciation: '/faɪv/', meaning: '五', example: 'Five minutes.', exampleTranslation: '五分钟。' },
          { id: 'v6', word: 'Ten', pronunciation: '/ten/', meaning: '十', example: 'Ten people.', exampleTranslation: '十个人。' },
          { id: 'v7', word: 'Twenty', pronunciation: '/ˈtwenti/', meaning: '二十', example: 'Twenty dollars.', exampleTranslation: '二十美元。' },
          { id: 'v8', word: 'Hundred', pronunciation: '/ˈhʌndrəd/', meaning: '一百', example: 'One hundred years.', exampleTranslation: '一百年。' },
        ],
      },
    },
    {
      id: 'en-a1-u2-grammar',
      unitId: 'en-a1-u2',
      type: 'grammar',
      title: '一般现在时',
      content: {
        explanation: '一般现在时用于表达经常发生的动作或状态。主语为第三人称单数（he/she/it）时，动词需要加 -s 或 -es。',
        questions: [
          { id: 'q1', question: 'She ___ English every day.', options: ['study', 'studies', 'studying', 'studied'], correctIndex: 1, hint: 'She 是第三人称单数' },
          { id: 'q2', question: 'They ___ to school by bus.', options: ['go', 'goes', 'going', 'went'], correctIndex: 0, hint: 'They 是复数主语' },
          { id: 'q3', question: 'He ___ breakfast at 7 AM.', options: ['eat', 'eats', 'eating', 'ate'], correctIndex: 1, hint: 'He 是第三人称单数' },
          { id: 'q4', question: 'We ___ in Beijing.', options: ['live', 'lives', 'living', 'lived'], correctIndex: 0, hint: 'We 是复数主语' },
        ],
      },
    },
    {
      id: 'en-a1-u2-listening',
      unitId: 'en-a1-u2',
      type: 'listening',
      title: '听数字与时间',
      content: {
        questions: [
          { id: 'l1', type: 'choice', question: '现在几点？', options: ['7:00', '8:00', '9:00', '10:00'], correctAnswer: '8:00' },
          { id: 'l2', type: 'choice', question: '有多少人在房间里？', options: ['3', '5', '7', '10'], correctAnswer: '5' },
          { id: 'l3', type: 'fill', question: '电话号码的最后四位是 ___', correctAnswer: '5678' },
          { id: 'l4', type: 'choice', question: '会议在周几？', options: ['周一', '周三', '周五', '周日'], correctAnswer: '周三' },
        ],
      },
    },
  ],
  'ja-a1-u3': [
    {
      id: 'ja-a1-u3-vocab',
      unitId: 'ja-a1-u3',
      type: 'vocabulary',
      title: '问候语',
      content: {
        words: [
          { id: 'v1', word: 'こんにちは', pronunciation: 'kon-ni-chi-wa', meaning: '你好（白天）', example: 'こんにちは、元気ですか？', exampleTranslation: '你好，你还好吗？' },
          { id: 'v2', word: 'おはようございます', pronunciation: 'o-ha-you-go-zai-ma-su', meaning: '早上好', example: 'おはようございます、先生。', exampleTranslation: '早上好，老师。' },
          { id: 'v3', word: 'こんばんは', pronunciation: 'kon-ban-wa', meaning: '晚上好', example: 'こんばんは、お疲れ様です。', exampleTranslation: '晚上好，辛苦了。' },
          { id: 'v4', word: 'ありがとう', pronunciation: 'a-ri-ga-tou', meaning: '谢谢', example: 'ありがとう、助かりました。', exampleTranslation: '谢谢，帮大忙了。' },
          { id: 'v5', word: 'すみません', pronunciation: 'su-mi-ma-sen', meaning: '对不起/打扰了', example: 'すみません、駅はどこですか？', exampleTranslation: '打扰一下，车站在哪里？' },
          { id: 'v6', word: 'はい', pronunciation: 'hai', meaning: '是的', example: 'はい、日本人です。', exampleTranslation: '是的，我是日本人。' },
          { id: 'v7', word: 'いいえ', pronunciation: 'ii-e', meaning: '不', example: 'いいえ、学生じゃありません。', exampleTranslation: '不，我不是学生。' },
          { id: 'v8', word: 'さようなら', pronunciation: 'sa-you-na-ra', meaning: '再见', example: 'さようなら、また明日。', exampleTranslation: '再见，明天见。' },
        ],
      },
    },
    {
      id: 'ja-a1-u3-grammar',
      unitId: 'ja-a1-u3',
      type: 'grammar',
      title: '〜です/〜ます 礼貌体',
      content: {
        explanation: '日语中，です（desu）和ます（masu）是礼貌体的结尾形式。です接在名词和形容词后，ます接在动词词干后。这是日常对话中最常用的礼貌表达方式。',
        questions: [
          { id: 'q1', question: '私は学生___。', options: ['です', 'ます', 'だ', 'である'], correctIndex: 0, hint: '名词后面用 です' },
          { id: 'q2', question: '毎日、学校へ行き___。', options: ['です', 'ます', 'だ', 'る'], correctIndex: 1, hint: '动词后面用 ます' },
          { id: 'q3', question: 'この本は面白い___。', options: ['です', 'ます', 'だ', 'である'], correctIndex: 0, hint: '形容词后面用 です' },
        ],
      },
    },
    {
      id: 'ja-a1-u3-speaking',
      unitId: 'ja-a1-u3',
      type: 'speaking',
      title: '自我介绍',
      content: {
        sentences: [
          { id: 's1', original: 'はじめまして、田中です。', pronunciation: 'ha-ji-me-ma-shi-te, ta-na-ka de-su', translation: '初次见面，我是田中。' },
          { id: 's2', original: '中国から来ました。', pronunciation: 'chuu-go-ku ka-ra ki-ma-shi-ta', translation: '我来自中国。' },
          { id: 's3', original: 'よろしくお願いします。', pronunciation: 'yo-ro-shi-ku o-ne-gai shi-ma-su', translation: '请多关照。' },
        ],
      },
    },
  ],
  'ko-a1-u3': [
    {
      id: 'ko-a1-u3-vocab',
      unitId: 'ko-a1-u3',
      type: 'vocabulary',
      title: '问候语',
      content: {
        words: [
          { id: 'v1', word: '안녕하세요', pronunciation: 'an-nyeong-ha-se-yo', meaning: '你好', example: '안녕하세요, 반갑습니다.', exampleTranslation: '你好，很高兴见到你。' },
          { id: 'v2', word: '감사합니다', pronunciation: 'gam-sa-ham-ni-da', meaning: '谢谢', example: '감사합니다, 도움이 됐어요.', exampleTranslation: '谢谢，帮了大忙。' },
          { id: 'v3', word: '죄송합니다', pronunciation: 'joe-song-ham-ni-da', meaning: '对不起', example: '죄송합니다, 늦었어요.', exampleTranslation: '对不起，我迟到了。' },
          { id: 'v4', word: '네', pronunciation: 'ne', meaning: '是的', example: '네, 맞아요.', exampleTranslation: '是的，没错。' },
          { id: 'v5', word: '아니요', pronunciation: 'a-ni-yo', meaning: '不', example: '아니요, 괜찮아요.', exampleTranslation: '不，没关系。' },
          { id: 'v6', word: '안녕히 계세요', pronunciation: 'an-nyeong-hi gye-se-yo', meaning: '再见（对留下的人）', example: '안녕히 계세요, 내일 봐요.', exampleTranslation: '再见，明天见。' },
          { id: 'v7', word: '안녕히 가세요', pronunciation: 'an-nyeong-hi ga-se-yo', meaning: '再见（对离开的人）', example: '안녕히 가세요, 조심히 가세요.', exampleTranslation: '再见，路上小心。' },
          { id: 'v8', word: '반갑습니다', pronunciation: 'ban-gap-seum-ni-da', meaning: '很高兴见到你', example: '처음 뵙겠습니다, 반갑습니다.', exampleTranslation: '初次见面，很高兴认识你。' },
        ],
      },
    },
    {
      id: 'ko-a1-u3-grammar',
      unitId: 'ko-a1-u3',
      type: 'grammar',
      title: '입니다/습니다 格式体',
      content: {
        explanation: '韩语中，입니다（imnida）和습니다（seumnida）是最高敬语的结尾形式。입니다接在名词后表示"是"，습니다接在动词/形容词词干后。',
        questions: [
          { id: 'q1', question: '저는 학생___。', options: ['입니다', '습니다', '예요', '이에요'], correctIndex: 0, hint: '名词后用 입니다' },
          { id: 'q2', question: '매일 학교에 갑___。', options: ['입니다', '습니다', '니다', '이다'], correctIndex: 2, hint: '动词词干后用 ᄂ/습니다' },
          { id: 'q3', question: '이 책은 재미있___。', options: ['습니다', '입니다', '어요', '아요'], correctIndex: 0, hint: '形容词后用 습니다' },
        ],
      },
    },
    {
      id: 'ko-a1-u3-speaking',
      unitId: 'ko-a1-u3',
      type: 'speaking',
      title: '自我介绍',
      content: {
        sentences: [
          { id: 's1', original: '안녕하세요, 저는 민수입니다.', pronunciation: 'an-nyeong-ha-se-yo, jeo-neun min-su-im-ni-da', translation: '你好，我是敏秀。' },
          { id: 's2', original: '중국에서 왔습니다.', pronunciation: 'jung-guk-e-seo wat-seum-ni-da', translation: '我来自中国。' },
          { id: 's3', original: '잘 부탁드립니다.', pronunciation: 'jal bu-tak-deu-rim-ni-da', translation: '请多关照。' },
        ],
      },
    },
  ],
};