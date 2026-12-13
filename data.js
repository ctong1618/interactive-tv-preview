// PUBLIC PREVIEW: every name and quote here is made up.
// Later this comes from a Google Sheet, one row per person.
// Each person is [title, name, role, quote, who said it first].
const DEPARTMENTS = [
  { id: 'leaders', en: 'School Leaders', zh: '学校领导', people: [
    ["Ms", "Alicia Tan Wei Ling", 'Principal', "Every student can learn, given time and the right support."],
    ["Mr", "Benjamin Lim Jun Hao", 'Vice-Principal 1', "Teaching is about the person first, and the subject second."],
    ["Mdm", "Chua Mei Fang", 'Vice-Principal 2', "Small steps, taken every day, add up to big journeys."],
    ["Mr", "Daniel Wong Kai Xiang", 'Vice-Principal (Admin)', "Curiosity is the start of all learning. Keep asking why."],
  ]},
  { id: 'aesthetics', en: 'Aesthetics', zh: '美育', people: [
    ["Ms", "Elaine Koh Hui Min", 'Head of Department / Student Leadership & Community Engagement', "We grow best when we learn together and look out for one another."],
    ["Mr", "Farid bin Osman", 'Subject Head / Aesthetics', "Mistakes are proof that you are trying. Learn from them and keep going."],
    ["Mdm", "Grace Ng Siew Lan", 'Teacher', "Values guide the way, and knowledge lights the path."],
    ["Mr", "Harish Kumar", 'Teacher', "Give your best, and help others to give theirs."],
    ["Ms", "Irene Yeo Pei Shan", 'Teacher', "Learning happens everywhere, not only in the classroom."],
    ["Mr", "Jonathan Teo Zhi Wei", 'Teacher', "Be kind, be curious, and be brave enough to try."],
    ["Mdm", "Kavitha Raman", 'Teacher', "学而不思则罔，思而不学则殆。\nLearning without thought is labour lost; thought without learning is perilous."],
    ["Mr", "Leonard Goh Boon Heng", 'Teacher', "Every student can learn, given time and the right support."],
    ["Ms", "Melissa Ong Xin Yi", 'Teacher'],
    ["Mr", "Nicholas Chan Wei Jie", 'Teacher'],
  ]},
  { id: 'english', en: 'English', zh: '英文', people: [
    ["Mdm", "Nurul Ain bte Hassan", 'Head of Department / English Language & Literature', "Teaching is about the person first, and the subject second."],
    ["Mr", "Patrick Low Chee Meng", 'Subject Head / English Language', "Small steps, taken every day, add up to big journeys."],
    ["Ms", "Rachel Seah Li Ting", 'Senior Teacher / English Literature', "Curiosity is the start of all learning. Keep asking why."],
    ["Mr", "Samuel Hu Jia Le", 'Teacher', "We grow best when we learn together and look out for one another."],
    ["Mdm", "Tan Bee Choo", 'Teacher', "Mistakes are proof that you are trying. Learn from them and keep going."],
    ["Mr", "Vincent Leong Kah Wai", 'Teacher', "Values guide the way, and knowledge lights the path."],
    ["Ms", "Wendy Phua Shu Qi", 'Teacher', "Give your best, and help others to give theirs."],
    ["Mr", "Xavier Toh Ming Hui", 'Teacher', "Learning happens everywhere, not only in the classroom."],
    ["Mdm", "Yap Swee Lian", 'Teacher', "Be kind, be curious, and be brave enough to try."],
    ["Mr", "Zachary Quah Yi Xuan", 'Teacher', "学而不思则罔，思而不学则殆。\nLearning without thought is labour lost; thought without learning is perilous."],
    ["Ms", "Amanda Sim Jia Hui", 'Teacher', "Every student can learn, given time and the right support."],
    ["Mr", "Bryan Heng Wei Ming", 'Teacher', "Teaching is about the person first, and the subject second."],
    ["Mdm", "Catherine Loh Ai Ling", 'Teacher', "Small steps, taken every day, add up to big journeys."],
    ["Mr", "Desmond Yeoh Kok Wai", 'Teacher', "Curiosity is the start of all learning. Keep asking why."],
    ["Ms", "Esther Lau Qian Hui", 'Teacher', "We grow best when we learn together and look out for one another."],
    ["Mr", "Gabriel Soh Jun Wei", 'Teacher', "Mistakes are proof that you are trying. Learn from them and keep going."],
    ["Mdm", "Hamidah binte Salleh", 'Teacher', "Values guide the way, and knowledge lights the path."],
  ]},
  { id: 'mathematics', en: 'Mathematics', zh: '数学', people: [
    ["Mr", "Ivan Chia Wen Jie", 'Head of Department / Mathematics', "Give your best, and help others to give theirs."],
    ["Ms", "Jolene Kwek Yu Ting", 'Subject Head / Mathematics', "Learning happens everywhere, not only in the classroom."],
    ["Mr", "Kenneth Tay Hong Wei", 'Year Head / Lower Sec', "Be kind, be curious, and be brave enough to try."],
    ["Mdm", "Lakshmi Devi", 'Lead Teacher', "学而不思则罔，思而不学则殆。\nLearning without thought is labour lost; thought without learning is perilous."],
    ["Mr", "Marcus Foo Zhen Yu", 'Senior Teacher', "Every student can learn, given time and the right support."],
    ["Ms", "Natalie Chee Wan Ting", 'Teacher', "Teaching is about the person first, and the subject second."],
    ["Mr", "Oliver Pang Jian Hong", 'Teacher', "Small steps, taken every day, add up to big journeys."],
    ["Mdm", "Priya Nair", 'Teacher', "Curiosity is the start of all learning. Keep asking why."],
    ["Mr", "Ryan Ang Yong Sheng", 'Teacher', "We grow best when we learn together and look out for one another."],
    ["Ms", "Sharon Lee Pei Ying", 'Teacher', "Mistakes are proof that you are trying. Learn from them and keep going."],
    ["Mr", "Terence Kang Wei Lun", 'Teacher', "Values guide the way, and knowledge lights the path."],
    ["Mdm", "Usha Menon", 'Teacher', "Give your best, and help others to give theirs."],
  ]},
  { id: 'science', en: 'Science', zh: '科学', people: [] },
  { id: 'mother-tongue', en: 'Mother Tongue', zh: '母语', people: [] },
  { id: 'humanities', en: 'Humanities', zh: '人文', people: [
    ["Mr", "Victor Chong Kah Leong", 'Head of Department / Curriculum & Assessment', "Learning happens everywhere, not only in the classroom."],
    ["Ms", "Wong Hui Ling Vivian", 'Subject Head / Geography', "Be kind, be curious, and be brave enough to try."],
    ["Mr", "Yusof bin Rahim", 'Subject Head / Citizenship Education', "学而不思则罔，思而不学则殆。\nLearning without thought is labour lost; thought without learning is perilous."],
    ["Mdm", "Zhang Li Hua", 'Teacher', "Every student can learn, given time and the right support."],
    ["Mr", "Adrian Neo Chun Kiat", 'Teacher', "Teaching is about the person first, and the subject second."],
    ["Ms", "Bernice Lum Shi Hui", 'Teacher', "Small steps, taken every day, add up to big journeys."],
    ["Mr", "Calvin Sng Wee Kiat", 'Teacher', "Curiosity is the start of all learning. Keep asking why."],
    ["Mdm", "Doris Kwan Mei Ling", 'Teacher', "We grow best when we learn together and look out for one another."],
    ["Mr", "Edwin Tham Yong Jie", 'Teacher', "Mistakes are proof that you are trying. Learn from them and keep going."],
    ["Ms", "Fiona Gan Xue Ning", 'Teacher', "Values guide the way, and knowledge lights the path."],
    ["Mr", "Gerald Png Jun Yi", 'Teacher', "Give your best, and help others to give theirs."],
  ]},
  { id: 'pe', en: 'Physical Education', zh: '体育', people: [
    ["Mdm", "Halimah binte Idris", 'Subject Head (I) / Student Management', "Learning happens everywhere, not only in the classroom."],
    ["Mr", "Isaac Tiong Kai Wen", 'Subject Head / Physical Education', "Be kind, be curious, and be brave enough to try."],
    ["Ms", "Jasmine Liew Hui Wen", 'Subject Head / CCA', "学而不思则罔，思而不学则殆。\nLearning without thought is labour lost; thought without learning is perilous."],
    ["Mr", "Keith Yong Zheng Hao", 'Subject Head (I) / Character & Citizenship Education', "Every student can learn, given time and the right support."],
    ["Mdm", "Lee Siew Hoon", 'Teacher', "Teaching is about the person first, and the subject second."],
    ["Mr", "Matthew Kok Wei Xiang", 'Teacher', "Small steps, taken every day, add up to big journeys."],
  ]},
  { id: 'ict', en: 'ICT', zh: '资讯科技', people: [
    ["Ms", "Nadia binte Ahmad", 'Head of Department / EdTech & E-Pedagogy', "Curiosity is the start of all learning. Keep asking why."],
    ["Mr", "Owen Lai Jun Kai", 'Subject Head / EdTech', "We grow best when we learn together and look out for one another."],
    ["Mdm", "Phua Gek Hoon", 'ICT Manager', "Mistakes are proof that you are trying. Learn from them and keep going."],
    ["Mr", "Raymond Hew Teck Seng", 'Desktop Engineer'],
    ["Ms", "Stephanie Ow Jia Min", 'Desktop Engineer'],
  ]},
  { id: 'admin', en: 'Executive & Administrative Staff', zh: '行政人员', people: [] },
];

// Groups that aren't staff. They aren't in the staff directory.
const GROUPS = {
  sac: { en: 'School Advisory Committee', zh: '学校咨询委员会', people: [
    ["Mr", "Timothy Siow Kian Wee", 'Chairman'], ["Mdm", "Vasanthi Pillai", 'Honorary Secretary'],
    ["Mr", "Wilson Chew Boon Kiat", 'Member'], ["Ms", "Yvonne Goh Shu Fen", 'Member'],
    ["Mr", "Aaron Lee Jun Wei", 'Member'], ["Mdm", "Betty Teng Ah Moi", 'Member'],
    ["Mr", "Clement Ho Kok Leong", 'Member'], ["Ms", "Deborah Ng Su Lin", 'Member'],
    ["Mr", "Eugene Tan Kian Hock", 'Member'], ["Mdm", "Fatimah binte Yusof", 'Member'],
  ]},
  psg: { en: 'Parent Support Group 2025', zh: '家长支援组', people: [
    ["", "Gordon Lim Teck Huat", 'Alumni'], ["", "Hazel Yap Xin Hui", 'Alumni'], ["", "Ian Koh Zhi Hao", 'Alumni'],
    ["", "June Seow Bee Lian", 'Alumni'], ["", "Kelvin Chan Yew Meng", 'Alumni'], ["", "Lydia Tng Rui Qi", 'Alumni'],
  ]},
  // Add later years and other awards as new groups like this one.
  msea: { en: 'MOE Service Excellence Award 2024', zh: '教育部卓越服务奖', people: [
    ["", "Martin Poh Chee Keong", 'Silver Award'], ["", "Nancy Lim Geok Lan", 'Silver Award'],
    ["", "Paul Oh Seng Huat", 'Silver Award'], ["", "Queenie Cheong Mei Yan", 'Silver Award'],
    ["", "Ronald Tan Boon Kiat", 'Silver Award'], ["", "Siti Aminah binte Omar", 'Silver Award'],
  ]},
};

// Shown beside one group photo, in the order people stand in it.
const ALUMNI = { en: 'Alumni Association', zh: '校友会', sub: '11th Executive Committee', rows: [
  ['First row, from the left', [
    ["Mr Thomas Liang Wei Hong", 'Secretary'], ["Ms Ursula Ong Pei Qi", 'Vice President'], ["Mr Wesley Chua Jun Xian", 'Vice President'],
    ["Mdm Yeo Lay Kheng", 'Asst PR'],
  ]],
  ['Second row, from the left', [
    ["Mr Alvin Tok Wei Sheng", 'Asst Treasurer'], ["Ms Bella Kum Hui Xin", 'Committee Member'], ["Mr Cedric Low Jia Jun", 'Asst Secretary'],
    ["Mdm Dewi binte Karim", 'Treasurer'], ["Mr Elliot Seet Yong Qiang", 'Committee Member'], ["Ms Felicia Tee Wan Yi", 'President'],
    ["Mr Glenn Hong Zi Xuan", 'Vice President'], ["Mdm Hema Subramaniam", 'Public Relations'], ["Mr Jerome Kee Wei Kiat", 'Committee Member'],
  ]],
]};

// Classes by level. CLASS_TEACHERS will hold the real list, one entry per class:
//   '101': { form: ['Name', 'Name'], subjects: [['English', 'Name'], ['Mathematics', 'Name'], ...] }
// Names must match DEPARTMENTS. Until then the preview makes sample teachers for every class.
const LEVELS = [
  { en: 'Secondary 1', zh: '中一', classes: ['101', '102', '103', '104', '105', '106', '107', '108'] },
  { en: 'Secondary 2', zh: '中二', classes: ['201', '202', '203', '204', '205', '206', '207', '208'] },
  { en: 'Secondary 3', zh: '中三', classes: ['301', '302', '303', '304', '305', '306', '307', '308', '309'] },
  { en: 'Secondary 4', zh: '中四', classes: ['401', '402', '403', '404', '405', '406', '407', '408', '409'] },
];
const CLASS_TEACHERS = {};

// Subjects for the sample, with the department that teaches each one and its Chinese name.
const SAMPLE_SUBJECTS = {
  lower: [['English Language', '英文', 'english'], ['Chinese Language', '华文', 'mother-tongue'], ['Mathematics', '数学', 'mathematics'],
    ['Science', '科学', 'science'], ['Geography', '地理', 'humanities'], ['History', '历史', 'humanities'],
    ['Literature', '文学', 'humanities'], ['Art', '美术', 'aesthetics'], ['Music', '音乐', 'aesthetics'],
    ['Physical Education', '体育', 'pe'], ['Computing', '电脑', 'ict']],
  upper: [['English Language', '英文', 'english'], ['Chinese Language', '华文', 'mother-tongue'], ['Mathematics', '数学', 'mathematics'],
    ['Additional Mathematics', '高级数学', 'mathematics'], ['Physics', '物理', 'science'], ['Chemistry', '化学', 'science'],
    ['Geography', '地理', 'humanities'], ['History', '历史', 'humanities'], ['Art', '美术', 'aesthetics'],
    ['Physical Education', '体育', 'pe'], ['Computing', '电脑', 'ict']],
};
