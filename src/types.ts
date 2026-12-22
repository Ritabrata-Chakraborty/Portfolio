export type Links = Record<string, string>;
export type ImageEntry = {
  image?: string;
  title?: string;
  institution?: string;
};
export type Work = { title: string; bullets?: string[] };
export type Experience = {
  institution: string;
  institutionLink: string;
  role: string;
  duration: string;
  location?: string;
  image?: string;
  supervisors: { name: string; link: string }[];
  projects: Work[];
  group?: string;
  groupDuration?: string;
};
