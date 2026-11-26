export const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m",
};

export const c = {
  cyan: (text: string | number) => `${colors.cyan}${text}${colors.reset}`,
  yellow: (text: string | number) => `${colors.yellow}${text}${colors.reset}`,
  green: (text: string | number) => `${colors.green}${text}${colors.reset}`,
  red: (text: string | number) => `${colors.red}${text}${colors.reset}`,
  boldCyan: (text: string | number) => `${colors.bold}${colors.cyan}${text}${colors.reset}`,
  boldYellow: (text: string | number) => `${colors.bold}${colors.yellow}${text}${colors.reset}`,
  dim: (text: string | number) => `${colors.dim}${text}${colors.reset}`,
  bold: (text: string | number) => `${colors.bold}${text}${colors.reset}`,
};

