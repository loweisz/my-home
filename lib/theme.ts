export const lightTheme = {
  white: '#eee',
  black: '#1d2a3a',
  lightRed: '#F5DDDE',
  red: '#E8ACA3',
  darkRed: '#A7646A',
  lightGrey: '#ccc',
  grey: '#DFE0DF',
  darkGrey: '#666666',
  background: '#c3d7ee',
  /** Text links and accents on the page background (4.5:1 contrast or more). */
  link: '#8a3f46',
};

export const darkTheme = {
  white: '#252525',
  black: '#eee',
  lightRed: '#4b2525',
  red: '#87403f',
  darkRed: '#c5676a',
  lightGrey: '#666666',
  grey: '#9f9f9f',
  darkGrey: '#ccc',
  background: '#3f4963',
  link: '#f5b3b5',
};

export type Theme = typeof lightTheme;
