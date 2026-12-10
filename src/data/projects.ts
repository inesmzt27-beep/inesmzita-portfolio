export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  type: string;
  whatLearned: string;
  technologies: string[];
  year: string;
  images: string[];
  video?: { type: 'youtube' | 'mp4'; src: string };
  accent: 'blush' | 'mauve' | 'lavender' | 'dusty';
};

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const PROJECTS: Project[] = [
  {
    id: 'biblionova',
    title: 'BiblioNova – AI-Powered Book Discovery Website',
    subtitle: 'A book discovery website featuring Bibliobot, an intelligent AI chatbot.',
    description:
      'A book discovery website designed to help users explore books, featuring an intelligent AI chatbot called Bibliobot.',
    type: 'Developed in a pair.',
    whatLearned:
      'Understanding how to develop a web application, collaborate on a project, and integrate AI-powered features into a website.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    year: '',
    images: [asset('bib_1.jpeg'), asset('bib2.jpeg'), asset('bib3.jpeg'), asset('bib4.jpeg'), asset('bib5.jpeg')],
    accent: 'blush',
  },
  {
    id: 'infolab',
    title: 'InfoLab – University Club Website',
    subtitle: 'A website created for a university computer science club.',
    description:
      'A website created for a university computer science club to present the club and its activities.',
    type: 'Individually developed by me.',
    whatLearned:
      'Strengthening my front-end development skills, improving my understanding of website structure and design, and gaining experience in developing a complete website independently.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    year: '',
    images: [asset('infolab1.png'), asset('infolab2.png'), asset('infolab3.png'), asset('infolab4.png')],
    accent: 'mauve',
  },
];
