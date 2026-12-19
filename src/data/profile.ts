interface Profile {
  name: string;
  role: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  email?: string;
}

export const profile: Profile = {
  name: 'Saketh Vadlamudi',
  role: 'Software Engineer',
  github: 'https://github.com/saketh023',
  linkedin: 'https://www.linkedin.com/in/saketh-vadlamudi',
  resumeUrl: 'https://drive.google.com/file/d/1RXL9P9YMhDs6uwiu2Rn1eeS0IRBzbgbH/view?usp=sharing',
  email: 'saketh.nyc@gmail.com',
};
