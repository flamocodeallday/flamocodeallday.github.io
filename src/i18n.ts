// Every piece of interface text lives here, in English and Vietnamese.
// The site is built in LOCALE. The Vietnamese copy is ready for a future EN/VI switch.
export type Lang = 'en' | 'vi';
export const LOCALE = 'en' as Lang;

export interface Topic { name: string; subtopics: Record<string, string> }

const en = {
  description: 'This is my personal website where I write about AI, math and science, the subjects that captivate me and keep me motivated.',
  // The four menu items. Rename "Blog" here and it changes everywhere.
  menuLabel: 'Main menu',
  menu: { about: 'About', blog: 'Blog', music: 'Music', library: 'Library' },

  notAvailable: 'Not available yet',
  contents: 'Contents',
  draft: 'Draft',
  updated: 'Updated {date}',
  readTime: '{n} min read',
  skip: 'Skip to main content',
  theme: 'Switch between light and dark',
  notFound: 'Page not found',
  notFoundBody: 'The address may have changed.',
  home: 'Go to the front page',
  all: 'All',

  about: {
    title: 'Welcome to Brian’s world',
    // One item per paragraph. Links are written [words](address).
    intro: [
      'Hello, my friend. My name is Quang Minh, but you can call me Brian. I am a third-year student majoring in Artificial Intelligence at the University of Engineering and Technology, Vietnam National University, Hanoi.',
      'This is my personal website where I write about AI, math and science, the subjects that captivate me and keep me motivated. Do visit my [music](/music/) and [library](/library/) sections too, and see if we share anything in common. If we do, feel free to [reach out](#contact). I would love to talk about it.',
    ],
    partsLabel: 'Parts of this site',
    blog: 'My posts on Math, AI & ML and Science.',
    music: 'Concerts I have attended, and my posts about music.',
    library: 'The books I have read, presented by Zeph.',
    sections: { values: 'Values', hopes: 'Hopes', experience: 'Experience', contact: 'Contact' },
  },

  blog: {
    description: 'Posts on Math, AI & ML and Science.',
    topicsLabel: 'Topics',
    subtopicsLabel: 'Subtopics',
    moreIn: 'More on this topic',
    seriesLabel: 'Posts in this series',
    previous: 'Previous',
    next: 'Next',
    translated: 'Originally written in Vietnamese. Translated into English and rearranged by Claude.',
    versionLabel: 'Language of this post',
  },
  // Blog topics and subtopics, in the order shown. The key is the address and the folder name.
  // A new topic also needs a drawing in lib/motifs.ts and an accent colour in styles/colours.css.
  topics: {
    math: { name: 'Math', subtopics: { 'linear-algebra': 'Linear Algebra', probability: 'Probability' } },
    'ai-ml': { name: 'AI & ML', subtopics: { llms: 'LLMs', 'world-models': 'World Models' } },
    science: { name: 'Science', subtopics: { psychology: 'Psychology', cogsci: 'CogSci', neuroscience: 'Neuroscience' } },
  } as Record<string, Topic>,

  music: {
    description: 'Concerts Brian attended, and his posts about music.',
    kindLabel: 'Show',
    yearLabel: 'Year',
    kinds: { blog: 'Blog', vnso: 'VNSO', sso: 'SSO', others: 'Others' },
    notice: 'Programme texts and posters from the Viet Nam National Symphony Orchestra are used with permission and remain theirs. This page is a personal, non-commercial record. To reuse the material, please contact the orchestra.',
    facts: { date: 'Date', time: 'Time', venue: 'Venue', orchestra: 'Orchestra', conductor: 'Conductor', soloists: 'Soloists', season: 'Season', partners: 'Partners', sponsor: 'Sponsor' },
    poster: 'Poster of {title}. Open it full size.',
    introduction: 'Introduction',
    programme: 'Programme',
    interval: 'Interval',
    programmeNote: 'Programme note',
    soloist: 'Soloist: {name}',
    performer: 'Performer: {name}',
    performers: 'Performers',
    orchestra: 'About the orchestra',
    credits: 'Credits',
    creditFor: { poster: 'Poster', programme: 'Programme', notes: 'Programme notes', orchestra: 'About the orchestra' },
  },

  library: {
    title: 'Brian’s Library',
    description: 'The books Brian has read, presented by Zeph.',
    shelves: { heavy: 'Brian’s Heavy Hitters', stars: 'Stars', all: 'All books' },
    zeph: 'Zeph',
    zephRole: 'The librarian',
    lineOf: '{n} of {total}',
    back: 'Back',
    next: 'Next',
    showZeph: 'Show Zeph',
    close: 'Close',
    yearLabel: 'Year read',
    tagsLabel: 'Tags',
    booksLabel: 'About each book',
    cover: 'Cover of {title}',
    facts: { year: 'Year read', languages: 'Language' },
    languages: { Vietnamese: 'Vietnamese', English: 'English' } as Record<string, string>,
    summary: 'Summary',
    thoughts: 'Brian’s thoughts',
    credit: 'Summary based on Goodreads',
  },
};

const vi: typeof en = {
  description: en.description, // Brian's own words, not translated yet
  menuLabel: 'Menu chính',
  menu: { about: 'Giới thiệu', blog: 'Blog', music: 'Âm nhạc', library: 'Thư viện' },

  notAvailable: 'Chưa có nội dung',
  contents: 'Mục lục',
  draft: 'Bản nháp',
  updated: 'Cập nhật {date}',
  readTime: '{n} phút đọc',
  skip: 'Tới nội dung chính',
  theme: 'Đổi nền sáng/tối',
  notFound: 'Không tìm thấy trang này',
  notFoundBody: 'Địa chỉ có thể đã đổi.',
  home: 'Về trang đầu',
  all: 'Tất cả',

  about: {
    title: en.about.title, // Brian's own words, not translated yet
    intro: en.about.intro,
    partsLabel: 'Các phần của trang',
    blog: 'Các bài viết về Toán, AI & ML và Khoa học.',
    music: 'Những buổi hòa nhạc tôi đã dự và các bài viết về âm nhạc.',
    library: 'Những cuốn sách tôi đã đọc, do Zeph giới thiệu.',
    sections: { values: 'Giá trị', hopes: 'Hy vọng', experience: 'Kinh nghiệm', contact: 'Liên hệ' },
  },

  blog: {
    description: 'Các bài viết về Toán, AI & ML và Khoa học.',
    topicsLabel: 'Chủ đề',
    subtopicsLabel: 'Chủ đề con',
    moreIn: 'Cùng chủ đề',
    seriesLabel: 'Các bài trong loạt này',
    previous: 'Bài trước',
    next: 'Bài sau',
    translated: 'Bài gốc viết bằng tiếng Việt. Claude dịch sang tiếng Anh và sắp xếp lại.',
    versionLabel: 'Ngôn ngữ của bài viết',
  },
  topics: {
    math: { name: 'Toán', subtopics: { 'linear-algebra': 'Đại số tuyến tính', probability: 'Xác suất' } },
    'ai-ml': { name: 'AI & ML', subtopics: { llms: 'LLM', 'world-models': 'World Models' } },
    science: { name: 'Khoa học', subtopics: { psychology: 'Tâm lý học', cogsci: 'Khoa học nhận thức', neuroscience: 'Khoa học thần kinh' } },
  },

  music: {
    description: 'Những buổi hòa nhạc Brian đã dự và các bài viết về âm nhạc.',
    kindLabel: 'Hiển thị',
    yearLabel: 'Năm',
    kinds: { blog: 'Blog', vnso: 'VNSO', sso: 'SSO', others: 'Khác' },
    notice: 'Nội dung chương trình và áp phích của Dàn nhạc Giao hưởng Việt Nam được sử dụng với sự cho phép và vẫn thuộc về dàn nhạc. Trang này là ghi chép cá nhân, phi thương mại. Nếu muốn sử dụng lại, vui lòng liên hệ dàn nhạc.',
    facts: { date: 'Ngày', time: 'Giờ', venue: 'Địa điểm', orchestra: 'Dàn nhạc', conductor: 'Chỉ huy', soloists: 'Nghệ sĩ độc tấu', season: 'Mùa diễn', partners: 'Đối tác', sponsor: 'Nhà tài trợ' },
    poster: 'Áp phích {title}. Mở ảnh cỡ lớn.',
    introduction: 'Giới thiệu',
    programme: 'Chương trình',
    interval: 'Giải lao',
    programmeNote: 'Giới thiệu tác phẩm',
    soloist: 'Độc tấu: {name}',
    performer: 'Biểu diễn: {name}',
    performers: 'Nghệ sĩ biểu diễn',
    orchestra: 'Về dàn nhạc',
    credits: 'Nguồn',
    creditFor: { poster: 'Áp phích', programme: 'Chương trình', notes: 'Giới thiệu tác phẩm', orchestra: 'Về dàn nhạc' },
  },

  library: {
    title: 'Thư viện của Brian',
    description: 'Những cuốn sách Brian đã đọc, do Zeph giới thiệu.',
    shelves: { heavy: 'Heavy Hitters của Brian', stars: 'Stars', all: 'Tất cả sách' },
    zeph: 'Zeph',
    zephRole: 'Người thủ thư',
    lineOf: '{n}/{total}',
    back: 'Trước',
    next: 'Tiếp',
    showZeph: 'Gọi Zeph',
    close: 'Đóng',
    yearLabel: 'Năm đọc',
    tagsLabel: 'Thể loại',
    booksLabel: 'Về từng cuốn sách',
    cover: 'Bìa sách {title}',
    facts: { year: 'Năm đọc', languages: 'Ngôn ngữ' },
    languages: { Vietnamese: 'Tiếng Việt', English: 'Tiếng Anh' },
    summary: 'Tóm tắt',
    thoughts: 'Cảm nhận của Brian',
    credit: 'Tóm tắt dựa trên Goodreads',
  },
};

/** The two versions of a translated post. Each name is written in its own language. */
export const VERSIONS: { lang: Lang; name: string }[] = [
  { lang: 'en', name: 'English' },
  { lang: 'vi', name: 'Tiếng Việt (original)' },
];

export const ui = { en, vi }[LOCALE];
/** fill('{n} min read', { n: 4 }) → '4 min read' */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
export const fmtDate = (d: Date) =>
  d.toLocaleDateString(LOCALE === 'vi' ? 'vi-VN' : 'en-GB', { day: 'numeric', month: LOCALE === 'vi' ? 'numeric' : 'short', year: 'numeric', timeZone: 'UTC' });
