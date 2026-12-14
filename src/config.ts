export const LINKS = {
  repo: "https://github.com/pavlenchichikov/Atratus",
  windowsInstaller: "https://github.com/pavlenchichikov/Atratus/releases/latest/download/Atratus-Setup.exe",
  macosInstaller: "https://github.com/pavlenchichikov/Atratus/releases/latest/download/Atratus-macOS.dmg",
  releases: "https://github.com/pavlenchichikov/Atratus/releases/latest",
  github: "https://github.com/pavlenchichikov",
  email: "sammolet@yahoo.com",
};

// Public assets are referenced through BASE_URL so the relative-base build works
// on GitHub Pages project pages and plain file servers alike.
export const asset = (name: string): string => `${import.meta.env.BASE_URL}${name}`;
