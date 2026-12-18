interface Profile {
  name: string;
  role: string;
  github: string;
  linkedin: string;
  email?: string;
}

export const profile: Profile = {
  name: 'Saketh Vadlamudi',
  role: 'Software Engineer',
  github: 'https://github.com/saketh023',
  linkedin: 'https://www.linkedin.com/in/saketh-vadlamudi',
};
