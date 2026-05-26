import { Course, Unit } from '@/types';

export const courses: Record<string, Course[]> = {
  english: [
    { id: 'en-a1', language: 'english', level: 'A1', title: '英语入门', description: '从零开始学习英语基础，掌握日常问候、数字、颜色等基本表达', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+english+learning+with+big+ben+silhouette%2C+books+and+alphabet+letters%2C+navy+blue+and+coral+color+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 6 },
    { id: 'en-a2', language: 'english', level: 'A2', title: '英语初级', description: '扩展基础词汇与语法，学习购物、旅行、餐厅等场景对话', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+travel+and+shopping+in+London%2C+colorful+storefronts%2C+navy+blue+and+coral+color+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 8 },
    { id: 'en-b1', language: 'english', level: 'B1', title: '英语中级', description: '提升听说读写综合能力，学习职场沟通与观点表达', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+business+meeting+and+office+communication%2C+professional+setting%2C+navy+blue+and+coral+color+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 10 },
    { id: 'en-b2', language: 'english', level: 'B2', title: '英语中高级', description: '深入学术与商务英语，掌握复杂语法结构和地道表达', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+university+campus+and+academic+research%2C+library+books%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 10 },
    { id: 'en-c1', language: 'english', level: 'C1', title: '英语高级', description: '流利表达与批判性思维训练，文化深度理解与专业写作', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+public+speaking+and+debate%2C+stage+podium%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 8 },
    { id: 'en-c2', language: 'english', level: 'C2', title: '英语精通', description: '母语级语言运用能力，文学赏析、专业演讲与跨文化谈判', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+world+literature+and+diplomacy%2C+globe+and+books%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 6 },
  ],
  japanese: [
    { id: 'ja-a1', language: 'japanese', level: 'A1', title: '日语入门', description: '五十音图学习，掌握基本问候语、自我介绍与数字表达', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Japanese+temple+and+cherry+blossoms%2C+hiragana+characters+floating%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 6 },
    { id: 'ja-a2', language: 'japanese', level: 'A2', title: '日语初级', description: '日常对话场景练习，购物、餐厅、交通等实用表达', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Tokyo+street+and+ramen+shop%2C+Japanese+urban+life%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 8 },
    { id: 'ja-b1', language: 'japanese', level: 'B1', title: '日语中级', description: '敬语体系深入，商务礼仪与邮件写作，日剧理解训练', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Japanese+office+workers+bowing%2C+modern+business+setting%2C+navy+blue+and+coral+palette%2C+clean+style&image_size=landscape_4_3', unitCount: 10 },
    { id: 'ja-b2', language: 'japanese', level: 'B2', title: '日语中高级', description: '新闻阅读与讨论，日本社会文化深度理解，面试日语', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Japanese+newspaper+and+tea+ceremony%2C+cultural+scenes%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 10 },
    { id: 'ja-c1', language: 'japanese', level: 'C1', title: '日语高级', description: '文学作品赏析，商务谈判模拟，NHK纪录片听解', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Japanese+literature+and+business+meeting%2C+calligraphy%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 8 },
    { id: 'ja-c2', language: 'japanese', level: 'C2', title: '日语精通', description: '同声传译训练，学术论文读写，日本古典文学理解', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+ancient+Japanese+scrolls+and+modern+conference%2C+gold+accents%2C+navy+blue+and+coral+palette%2C+clean+style&image_size=landscape_4_3', unitCount: 6 },
  ],
  korean: [
    { id: 'ko-a1', language: 'korean', level: 'A1', title: '韩语入门', description: '韩文字母（한글）学习，掌握基本问候与自我介绍', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Korean+palace+and+hanbok%2C+hangeul+characters%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 6 },
    { id: 'ko-a2', language: 'korean', level: 'A2', title: '韩语初级', description: '日常对话场景，购物、点餐、问路等实用韩语表达', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Seoul+street+food+and+shopping%2C+bustling+Myeongdong%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 8 },
    { id: 'ko-b1', language: 'korean', level: 'B1', title: '韩语中级', description: '韩剧台词理解，敬语与非敬语转换，职场基础韩语', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Korean+drama+set+and+office+workers%2C+modern+Seoul%2C+navy+blue+and+coral+palette%2C+clean+style&image_size=landscape_4_3', unitCount: 10 },
    { id: 'ko-b2', language: 'korean', level: 'B2', title: '韩语中高级', description: '新闻阅读与讨论，韩国社会热点话题，商务邮件写作', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Korean+news+studio+and+cafe+culture%2C+laptop+and+coffee%2C+navy+blue+and+coral+palette%2C+clean+style&image_size=landscape_4_3', unitCount: 10 },
    { id: 'ko-c1', language: 'korean', level: 'C1', title: '韩语高级', description: '文学作品阅读，K-pop歌词深度分析，学术韩语写作', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+Korean+literature+and+music+production%2C+vinyl+records%2C+navy+blue+and+coral+palette%2C+clean+modern+style&image_size=landscape_4_3', unitCount: 8 },
    { id: 'ko-c2', language: 'korean', level: 'C2', title: '韩语精通', description: '同声传译训练，学术论文读写，韩国古典文学理解', coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist+flat+illustration+of+ancient+Korean+manuscripts+and+modern+diplomacy%2C+celadon+pottery%2C+navy+blue+and+coral+palette%2C+clean+style&image_size=landscape_4_3', unitCount: 6 },
  ],
};

export const units: Record<string, Unit[]> = {
  'en-a1': [
    { id: 'en-a1-u1', courseId: 'en-a1', title: '你好！初次见面', orderIndex: 0, modules: ['vocabulary', 'grammar', 'speaking', 'listening'] },
    { id: 'en-a1-u2', courseId: 'en-a1', title: '数字与时间', orderIndex: 1, modules: ['vocabulary', 'grammar', 'listening'] },
    { id: 'en-a1-u3', courseId: 'en-a1', title: '我的家庭', orderIndex: 2, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'en-a1-u4', courseId: 'en-a1', title: '美食与饮品', orderIndex: 3, modules: ['vocabulary', 'speaking', 'listening'] },
    { id: 'en-a1-u5', courseId: 'en-a1', title: '日常活动', orderIndex: 4, modules: ['vocabulary', 'grammar', 'speaking', 'listening'] },
    { id: 'en-a1-u6', courseId: 'en-a1', title: '旅行与交通', orderIndex: 5, modules: ['vocabulary', 'grammar', 'listening'] },
  ],
  'en-a2': [
    { id: 'en-a2-u1', courseId: 'en-a2', title: '购物体验', orderIndex: 0, modules: ['vocabulary', 'speaking', 'listening'] },
    { id: 'en-a2-u2', courseId: 'en-a2', title: '餐厅点餐', orderIndex: 1, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'en-a2-u3', courseId: 'en-a2', title: '问路与方向', orderIndex: 2, modules: ['vocabulary', 'listening'] },
    { id: 'en-a2-u4', courseId: 'en-a2', title: '天气与季节', orderIndex: 3, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'en-a2-u5', courseId: 'en-a2', title: '健康与医疗', orderIndex: 4, modules: ['vocabulary', 'speaking', 'listening'] },
    { id: 'en-a2-u6', courseId: 'en-a2', title: '兴趣爱好', orderIndex: 5, modules: ['vocabulary', 'grammar'] },
    { id: 'en-a2-u7', courseId: 'en-a2', title: '社交聚会', orderIndex: 6, modules: ['speaking', 'listening'] },
    { id: 'en-a2-u8', courseId: 'en-a2', title: '电话沟通', orderIndex: 7, modules: ['vocabulary', 'speaking'] },
  ],
  'ja-a1': [
    { id: 'ja-a1-u1', courseId: 'ja-a1', title: '五十音图（平假名）', orderIndex: 0, modules: ['vocabulary', 'listening'] },
    { id: 'ja-a1-u2', courseId: 'ja-a1', title: '五十音图（片假名）', orderIndex: 1, modules: ['vocabulary', 'listening'] },
    { id: 'ja-a1-u3', courseId: 'ja-a1', title: '初次见面', orderIndex: 2, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'ja-a1-u4', courseId: 'ja-a1', title: '数字与购物', orderIndex: 3, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'ja-a1-u5', courseId: 'ja-a1', title: '时间与日期', orderIndex: 4, modules: ['vocabulary', 'grammar', 'listening'] },
    { id: 'ja-a1-u6', courseId: 'ja-a1', title: '我的日常', orderIndex: 5, modules: ['vocabulary', 'grammar', 'speaking', 'listening'] },
  ],
  'ko-a1': [
    { id: 'ko-a1-u1', courseId: 'ko-a1', title: '한글 字母（辅音）', orderIndex: 0, modules: ['vocabulary', 'listening'] },
    { id: 'ko-a1-u2', courseId: 'ko-a1', title: '한글 字母（元音）', orderIndex: 1, modules: ['vocabulary', 'listening'] },
    { id: 'ko-a1-u3', courseId: 'ko-a1', title: '你好！안녕하세요', orderIndex: 2, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'ko-a1-u4', courseId: 'ko-a1', title: '这是什么？', orderIndex: 3, modules: ['vocabulary', 'grammar', 'speaking'] },
    { id: 'ko-a1-u5', courseId: 'ko-a1', title: '数字与价格', orderIndex: 4, modules: ['vocabulary', 'grammar', 'listening'] },
    { id: 'ko-a1-u6', courseId: 'ko-a1', title: '我的兴趣', orderIndex: 5, modules: ['vocabulary', 'speaking', 'listening'] },
  ],
};