import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../shared/SectionHeader';
import SectionDecoration from '../shared/SectionDecoration';
import cLogo from '../../assets/logos/c.svg';
import postgresqlLogo from '../../assets/logos/postgresql.svg';
import flutterLogo from '../../assets/logos/flutter.svg';
import typescriptLogo from '../../assets/logos/typescript.svg';
import gitLogo from '../../assets/logos/git.svg';

const importedLogos: Record<string, string> = {
  C: cLogo,
  PostgreSQL: postgresqlLogo,
  Flutter: flutterLogo,
  TypeScript: typescriptLogo,
  Git: gitLogo
};

type CategoryId = 'languages' | 'frameworks' | 'databases' | 'tools' | 'infrastructure' | 'soft';

interface SkillNode {
  name: string;
  category: CategoryId;
  x: number;
  y: number;
}

const categories: Record<CategoryId, { label: string; short: string }> = {
  languages: { label: 'Languages', short: 'Languages' },
  frameworks: { label: 'Frameworks & Backend', short: 'Frameworks' },
  databases: { label: 'Databases', short: 'Databases' },
  tools: { label: 'Tools & Design', short: 'Tools' },
  infrastructure: { label: 'Infrastructure', short: 'Infrastructure' },
  soft: { label: 'Soft Skills', short: 'Soft Skills' }
};

const categoryOrder: CategoryId[] = ['languages', 'frameworks', 'databases', 'tools', 'infrastructure', 'soft'];

const skillNodes: SkillNode[] = [
  { name: 'Python', category: 'languages', x: 13, y: 24 },
  { name: 'C', category: 'languages', x: 30, y: 22 },
  { name: 'C++', category: 'languages', x: 43, y: 26 },
  { name: 'JavaScript', category: 'languages', x: 57, y: 16 },
  { name: 'Java', category: 'languages', x: 77, y: 24 },
  { name: 'TypeScript', category: 'languages', x: 90, y: 10 },
  { name: 'Dart', category: 'languages', x: 22, y: 51 },
  { name: 'HTML', category: 'languages', x: 37, y: 44 },
  { name: 'CSS', category: 'languages', x: 55, y: 43 },
  { name: 'React', category: 'frameworks', x: 68, y: 46 },
  { name: 'Flutter', category: 'frameworks', x: 89, y: 36 },
  { name: 'Node.js', category: 'frameworks', x: 62, y: 70 },
  { name: 'Express.js', category: 'frameworks', x: 76, y: 70 },
  { name: 'PostgreSQL', category: 'databases', x: 16, y: 76 },
  { name: 'Oracle', category: 'databases', x: 32, y: 66 },
  { name: 'MySQL', category: 'databases', x: 46, y: 80 },
  { name: 'MongoDB', category: 'databases', x: 30, y: 90 },
  { name: 'Linux', category: 'tools', x: 6, y: 40 },
  { name: 'Git', category: 'tools', x: 21, y: 32 },
  { name: 'GitHub', category: 'tools', x: 46, y: 56 },
  { name: 'Google AI Studio', category: 'tools', x: 62, y: 32 },
  { name: 'Canva', category: 'tools', x: 79, y: 52 },
  { name: 'Figma', category: 'tools', x: 93, y: 60 },
  { name: 'VS Code', category: 'tools', x: 10, y: 56 },
  { name: 'Jupyter', category: 'tools', x: 2, y: 70 },
  { name: 'Supabase', category: 'tools', x: 20, y: 11 },
  { name: 'AWS', category: 'infrastructure', x: 57, y: 90 },
  { name: 'GCP', category: 'infrastructure', x: 69, y: 87 },
  { name: 'Vercel', category: 'infrastructure', x: 81, y: 88 },
  { name: 'Claude', category: 'infrastructure', x: 54, y: 62 },
  { name: 'Leadership', category: 'soft', x: 10, y: 90 },
  { name: 'Collaboration', category: 'soft', x: 36, y: 8 },
  { name: 'Adaptability', category: 'soft', x: 70, y: 8 },
  { name: 'Problem-solving', category: 'soft', x: 95, y: 80 }
];

const domainLinks = categoryOrder.flatMap((category) => {
  const nodes = skillNodes.filter((node) => node.category === category);
  return nodes.slice(1).map((node, index) => [nodes[index].name, node.name] as const);
});

const ambientLinks: Array<readonly [string, string]> = [
  ...domainLinks,
  ['Python', 'Dart'],
  ['C++', 'HTML'],
  ['JavaScript', 'React'],
  ['JavaScript', 'Node.js'],
  ['JavaScript', 'TypeScript'],
  ['TypeScript', 'React'],
  ['CSS', 'Figma'],
  ['React', 'Canva'],
  ['Node.js', 'Express.js'],
  ['Express.js', 'MongoDB'],
  ['PostgreSQL', 'AWS'],
  ['MySQL', 'Vercel'],
  ['Git', 'GitHub'],
  ['GitHub', 'Vercel'],
  ['Google AI Studio', 'Claude'],
  ['GCP', 'Claude'],
  ['Linux', 'VS Code'],
  ['VS Code', 'Jupyter'],
  ['Jupyter', 'Supabase'],
  ['Leadership', 'Collaboration'],
  ['Collaboration', 'Adaptability'],
  ['Adaptability', 'Problem-solving'],
  ['Linux', 'Git'],
  ['Oracle', 'Java']
];

const brandColors: Record<string, string> = {
  Python: '#3776AB',
  C: '#A8B9CC',
  'C++': '#00599C',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Java: '#E76F00',
  Dart: '#0175C2',
  HTML: '#E34F26',
  CSS: '#1572B6',
  React: '#61DAFB',
  Flutter: '#02569B',
  'Node.js': '#5FA04E',
  'Express.js': '#F5F5F5',
  PostgreSQL: '#4169E1',
  Oracle: '#F80000',
  MySQL: '#4479A1',
  MongoDB: '#47A248',
  Linux: '#FCC624',
  Git: '#F05032',
  GitHub: '#F5F5F5',
  'Google AI Studio': '#8AB4F8',
  Canva: '#00C4CC',
  Figma: '#F24E1E',
  'VS Code': '#007ACC',
  Jupyter: '#F37626',
  Supabase: '#3FCF8E',
  AWS: '#FF9900',
  GCP: '#4285F4',
  Vercel: '#F5F5F5',
  Claude: '#D97757',
  Leadership: '#FF2E4D',
  Collaboration: '#FF2E4D',
  Adaptability: '#FF2E4D',
  'Problem-solving': '#FF2E4D'
};

const getNode = (name: string) => skillNodes.find((node) => node.name === name)!;

const SkillLogo = ({ name, active }: { name: string; active: boolean }) => {
  const color = brandColors[name] ?? '#F5F5F5';
  const muted = active ? 1 : 0.72;
  const textClass = "font-mono text-[10px] font-bold";
  const importedLogo = importedLogos[name];

  if (importedLogo) {
    return (
      <img
        src={importedLogo}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-full w-full object-contain"
        style={{ opacity: muted }}
      />
    );
  }

  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path fill="#3776AB" fillOpacity={muted} d="M31 6c-10.7 0-13 4.6-13 8.9v6.4h14v2H12.8C8.9 23.3 6 27.4 6 32c0 5.2 3.4 9.1 7.7 9.1H18v-6.2c0-4.9 4.2-9.1 9.1-9.1h12.7c3.8 0 7.1-3.2 7.1-7.1v-3.8C46.9 10.5 43.2 7.2 31 6Z" />
          <path fill="#FFD43B" fillOpacity={muted} d="M33 58c10.7 0 13-4.6 13-8.9v-6.4H32v-2h19.2c3.9 0 6.8-4.1 6.8-8.7 0-5.2-3.4-9.1-7.7-9.1H46v6.2c0 4.9-4.2 9.1-9.1 9.1H24.2c-3.8 0-7.1 3.2-7.1 7.1v3.8C17.1 53.5 20.8 56.8 33 58Z" />
          <circle cx="25" cy="15" r="2" fill="#fff" opacity="0.9" />
          <circle cx="39" cy="49" r="2" fill="#fff" opacity="0.9" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="5" fill="#61DAFB" opacity={muted} />
          {[0, 60, -60].map((rotate) => (
            <ellipse key={rotate} cx="32" cy="32" rx="25" ry="9" stroke="#61DAFB" strokeWidth="3" opacity={muted} transform={`rotate(${rotate} 32 32)`} />
          ))}
        </svg>
      );
    case 'HTML':
    case 'CSS':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path fill={color} fillOpacity={muted} d="M12 6h40l-3.6 46.1L32 58l-16.4-5.9L12 6Z" />
          <path fill="#fff" opacity="0.85" d={name === 'HTML' ? 'M22 18h21l-.4 5H27.4l.4 5h14.4l-1.1 14.1L32 45.2l-9.1-3.1-.6-7h5.1l.3 3.2 4.3 1.4 4.3-1.4.4-5.2H22.1L20.9 18Z' : 'M21 18h23l-.5 5H27l.3 4h15.8L42 42.1l-10 3.2-10-3.2-.6-7h5l.3 3.2 5.3 1.6 5.2-1.6.4-6.1H21.2L21 18Z'} />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" fill="#F7DF1E" opacity={muted} />
          <text x="42" y="47" textAnchor="middle" fill="#050505" className="font-mono text-[17px] font-bold">JS</text>
        </svg>
      );
    case 'C++':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path fill="#00599C" fillOpacity={muted} d="M32 4 56 18v28L32 60 8 46V18L32 4Z" />
          <path fill="#004482" fillOpacity={muted} d="M32 10 50 20.5v21L32 52 14 41.5v-21L32 10Z" />
          <path fill="#fff" fillOpacity="0.95" d="M29.3 44.4c-7.3 0-12.6-5.2-12.6-12.4 0-7.1 5.3-12.3 12.6-12.3 4.4 0 7.8 1.7 10 4.9l-4.9 3c-1.2-1.7-2.8-2.5-4.7-2.5-3.5 0-5.9 2.8-5.9 6.9s2.4 6.9 5.9 6.9c1.9 0 3.5-.8 4.7-2.5l4.9 3c-2.2 3.2-5.6 5-10 5Z" />
          <path stroke="#fff" strokeLinecap="round" strokeWidth="2.6" d="M43 28v8M39 32h8M53 28v8M49 32h8" />
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden="true">
          <path fill={`#0074BD`} fillOpacity={muted} d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z" />
          <path fill={`#EA2D2E`} fillOpacity={muted} d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z" />
          <path fill={`#0074BD`} fillOpacity={muted} d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z" />
          <path fill={`#EA2D2E`} fillOpacity={muted} d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z" />
          <path fill={`#0074BD`} fillOpacity={muted} d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z" />
        </svg>
      );
    case 'Dart':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <path fill="#54C5F8" fillOpacity={muted} d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895z" />
          <path fill="#0175C2" fillOpacity={muted} d="M4.784 4.784v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263z" />
          <path fill="#01579B" fillOpacity={muted} d="M16.839 4.106c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105z" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="#5FA04E" fillOpacity={muted} aria-hidden="true">
          <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
        </svg>
      );
    case 'Linux':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <path fill="#FCC624" fillOpacity={muted} d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 0 0-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 0 0-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 0 1-.004-.021l-.004-.024a1.807 1.807 0 0 1-.15.706.953.953 0 0 1-.213.335.71.71 0 0 0-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 0 0-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 0 0-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 0 0-.205.334 1.18 1.18 0 0 0-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 0 1-.018-.2v-.02a1.772 1.772 0 0 1 .15-.768c.082-.22.232-.406.43-.533a.985.985 0 0 1 .594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 0 0-.166-.267.248.248 0 0 0-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 0 0-.12.27.944.944 0 0 0-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 0 1-.131.068 2.62 2.62 0 0 1-.275-.402 1.772 1.772 0 0 1-.155-.667 1.759 1.759 0 0 1 .08-.668 1.43 1.43 0 0 1 .283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 0 1 .016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 0 1-.448-.067 3.566 3.566 0 0 1-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 0 0-.402-.533 1.45 1.45 0 0 0-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 0 0 .314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 0 1 .647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 0 1-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#F5F5F5" opacity={muted} />
          <path fill="#050505" d="M32 15c-9.7 0-17.5 7.8-17.5 17.4 0 7.7 5 14.2 12 16.5.9.2 1.2-.4 1.2-.9v-3.1c-4.9 1.1-5.9-2.1-5.9-2.1-.8-2-2-2.6-2-2.6-1.6-1.1.1-1.1.1-1.1 1.8.1 2.8 1.9 2.8 1.9 1.6 2.8 4.3 2 5.3 1.5.2-1.2.6-2 1.1-2.5-3.9-.4-8-1.9-8-8.6 0-1.9.7-3.5 1.8-4.7-.2-.4-.8-2.2.2-4.7 0 0 1.5-.5 4.8 1.8a16.7 16.7 0 0 1 8.8 0c3.3-2.3 4.8-1.8 4.8-1.8 1 2.5.4 4.3.2 4.7 1.1 1.2 1.8 2.8 1.8 4.7 0 6.7-4.1 8.2-8 8.6.6.5 1.2 1.6 1.2 3.2V48c0 .5.3 1.1 1.2.9a17.5 17.5 0 0 0 12-16.5C49.5 22.8 41.7 15 32 15Z" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <g transform="translate(32,28) scale(1.3) translate(-32,-28)">
            <path fill="#47A248" fillOpacity={muted} d="M32 5c8.5 9.7 12.6 18.7 12.2 27-.3 8.2-4.4 14.3-12.2 18.4-7.8-4.1-11.9-10.2-12.2-18.4C19.4 23.7 23.5 14.7 32 5Z" />
            <path d="M32 13v40" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          </g>
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 128 128" className="h-full w-full" fillOpacity={muted} aria-hidden="true">
          <path fill="#00618A" d="M117.688 98.242c-6.973-.191-12.297.461-16.852 2.379-1.293.547-3.355.559-3.566 2.18.711.746.82 1.859 1.387 2.777 1.086 1.754 2.922 4.113 4.559 5.352 1.789 1.348 3.633 2.793 5.551 3.961 3.414 2.082 7.223 3.27 10.504 5.352 1.938 1.23 3.859 2.777 5.75 4.164.934.684 1.563 1.75 2.773 2.18v-.195c-.637-.812-.801-1.93-1.387-2.777l-2.578-2.578c-2.52-3.344-5.719-6.281-9.117-8.719-2.711-1.949-8.781-4.578-9.91-7.73l-.199-.199c1.922-.219 4.172-.914 5.949-1.391 2.98-.797 5.645-.59 8.719-1.387l4.164-1.187v-.793c-1.555-1.594-2.664-3.707-4.359-5.152-4.441-3.781-9.285-7.555-14.273-10.703-2.766-1.746-6.184-2.883-9.117-4.363-.988-.496-2.719-.758-3.371-1.586-1.539-1.961-2.379-4.449-3.566-6.738-2.488-4.793-4.93-10.023-7.137-15.066-1.504-3.437-2.484-6.828-4.359-9.91-9-14.797-18.687-23.73-33.695-32.508-3.195-1.867-7.039-2.605-11.102-3.57l-6.543-.395c-1.332-.555-2.715-2.184-3.965-2.977C16.977 3.52 4.223-3.312.539 5.672-1.785 11.34 4.016 16.871 6.09 19.746c1.457 2.012 3.32 4.273 4.359 6.539.688 1.492.805 2.984 1.391 4.559 1.438 3.883 2.695 8.109 4.559 11.695.941 1.816 1.98 3.727 3.172 5.352.727.996 1.98 1.438 2.18 2.973-1.227 1.715-1.297 4.375-1.984 6.543-3.098 9.77-1.926 21.91 2.578 29.137 1.383 2.223 4.641 6.98 9.117 5.156 3.918-1.598 3.043-6.539 4.164-10.902.254-.988.098-1.715.594-2.379v.199l3.57 7.133c2.641 4.254 7.324 8.699 11.297 11.699 2.059 1.555 3.68 4.242 6.344 5.152v-.199h-.199c-.516-.805-1.324-1.137-1.98-1.781-1.551-1.523-3.277-3.414-4.559-5.156-3.613-4.902-6.805-10.27-9.711-15.855-1.391-2.668-2.598-5.609-3.77-8.324-.453-1.047-.445-2.633-1.387-3.172-1.281 1.988-3.172 3.598-4.164 5.945-1.582 3.754-1.789 8.336-2.375 13.082-.348.125-.195.039-.398.199-2.762-.668-3.73-3.508-4.758-5.949-2.594-6.164-3.078-16.09-.793-23.191.59-1.836 3.262-7.617 2.18-9.316-.516-1.691-2.219-2.672-3.172-3.965-1.18-1.598-2.355-3.703-3.172-5.551-2.125-4.805-3.113-10.203-5.352-15.062-1.07-2.324-2.875-4.676-4.359-6.738-1.645-2.289-3.484-3.977-4.758-6.742-.453-.984-1.066-2.559-.398-3.566.215-.684.516-.969 1.191-1.191 1.148-.887 4.352.297 5.547.793 3.18 1.32 5.832 2.578 8.527 4.363 1.289.855 2.598 2.512 4.16 2.973h1.785c2.789.641 5.914.195 8.523.988 4.609 1.402 8.738 3.582 12.488 5.949 11.422 7.215 20.766 17.48 27.156 29.734 1.027 1.973 1.473 3.852 2.379 5.945 1.824 4.219 4.125 8.559 5.941 12.688 1.816 4.113 3.582 8.27 6.148 11.695 1.348 1.801 6.551 2.766 8.918 3.766 1.66.699 4.379 1.43 5.949 2.379 3 1.809 5.906 3.965 8.723 5.945 1.402.992 5.73 3.168 5.945 4.957zm-88.605-75.52c-1.453-.027-2.48.156-3.566.395v.199h.195c.695 1.422 1.918 2.34 2.777 3.566l1.98 4.164.199-.195c1.227-.867 1.789-2.25 1.781-4.363-.492-.52-.562-1.164-.992-1.785-.562-.824-1.66-1.289-2.375-1.98zm0 0" />
        </svg>
      );
    case 'Figma':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <circle cx="25" cy="16" r="9" fill="#F24E1E" opacity={muted} /><circle cx="39" cy="16" r="9" fill="#FF7262" opacity={muted} />
          <circle cx="25" cy="32" r="9" fill="#A259FF" opacity={muted} /><circle cx="39" cy="32" r="9" fill="#1ABCFE" opacity={muted} />
          <circle cx="25" cy="48" r="9" fill="#0ACF83" opacity={muted} />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path d="M32 13 56 52H8L32 13Z" fill="#F5F5F5" opacity={muted} />
        </svg>
      );
    case 'Oracle':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="24" ry="15" fill="none" stroke="#F80000" strokeWidth="8" opacity={muted} />
        </svg>
      );
    case 'GCP':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M24 45h23a10 10 0 0 0 1.8-19.8A17 17 0 0 0 17.5 22 12 12 0 0 0 24 45Z" stroke="#4285F4" strokeWidth="6" strokeLinecap="round" opacity={muted} />
          <path d="M18 28a17 17 0 0 1 14-13" stroke="#EA4335" strokeWidth="6" strokeLinecap="round" opacity={muted} />
          <path d="M24 45H15a10 10 0 0 1 0-20" stroke="#34A853" strokeWidth="6" strokeLinecap="round" opacity={muted} />
          <path d="M47 45a10 10 0 0 0 1-19.9" stroke="#FBBC05" strokeWidth="6" strokeLinecap="round" opacity={muted} />
        </svg>
      );
    case 'AWS':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <g transform="translate(32,32) scale(1.3) translate(-32,-32)">
            <text x="32" y="31" textAnchor="middle" fill="#F5F5F5" className="font-mono text-[15px] font-bold" opacity={muted}>aws</text>
            <path d="M18 40c9 6 20 6 30 0" stroke="#FF9900" strokeWidth="4" strokeLinecap="round" opacity={muted} />
            <path d="m45 38 6 1-4 5" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={muted} />
          </g>
        </svg>
      );
    case 'Canva':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="cg0" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(15.453 70.906) rotate(-49.416) scale(61.873)">
              <stop stopColor="#6420FF" />
              <stop offset="1" stopColor="#6420FF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cg1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(21.179 9.095) rotate(54.703) scale(69.774)">
              <stop stopColor="#00C4CC" />
              <stop offset="1" stopColor="#00C4CC" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cg2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(15.453 70.905) rotate(-45.195) scale(61.124 28.112)">
              <stop stopColor="#6420FF" />
              <stop offset="1" stopColor="#6420FF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="cg3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32.716 10.779) rotate(66.52) scale(62.984 105.512)">
              <stop stopColor="#00C4CC" stopOpacity="0.726" />
              <stop offset="0.0001" stopColor="#00C4CC" />
              <stop offset="1" stopColor="#00C4CC" stopOpacity="0" />
            </radialGradient>
            <clipPath id="cc">
              <rect width="80" height="80" fill="white" />
            </clipPath>
          </defs>
          <g clipPath="url(#cc)" opacity={muted}>
            <circle cx="40" cy="40" r="40" fill="#7D2AE7" />
            <circle cx="40" cy="40" r="40" fill="url(#cg0)" />
            <circle cx="40" cy="40" r="40" fill="url(#cg1)" />
            <circle cx="40" cy="40" r="40" fill="url(#cg2)" />
            <circle cx="40" cy="40" r="40" fill="url(#cg3)" />
            <path d="M57.2691 48.2052C56.939 48.2052 56.6485 48.484 56.3462 49.0928C52.9323 56.0153 47.0358 60.9134 40.2125 60.9134C32.3228 60.9134 27.437 53.7913 27.437 43.9522C27.437 27.2855 36.7232 17.6491 44.8796 17.6491C48.691 17.6491 51.0186 20.0443 51.0186 23.8559C51.0186 28.3796 48.4485 30.7748 48.4485 32.3702C48.4485 33.0864 48.8939 33.5201 49.7773 33.5201C53.3264 33.5201 57.4918 29.4419 57.4918 23.6808C57.4918 18.0947 52.63 13.9888 44.4737 13.9888C30.994 13.9888 19.0142 26.4858 19.0142 43.777C19.0142 57.1614 26.6572 66.0061 38.45 66.0061C50.9668 66.0061 58.2043 53.5526 58.2043 49.5105C58.2043 48.6153 57.7466 48.2052 57.2691 48.2052Z" fill="white" />
          </g>
        </svg>
      );
    case 'Claude':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <path fill="#D97757" fillOpacity={muted} d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
        </svg>
      );
    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <path fill="#F5F5F5" fillOpacity={muted} d="M12.262 16.666h1.146l6.975-9.325H19.22zm9.778 1.441v.004l-4.334-5.706-.557.74 4.873 6.682H.945V4.173h9.505l5.026 6.7.574-.772-4.374-5.928h.003l-.719-.945H0v17.544h24zM10.917 8.705a3.8 3.8 0 0 0-1.292-1.183q-.796-.45-1.916-.45c-.746 0-1.37.14-1.906.424a3.76 3.76 0 0 0-1.31 1.12 4.9 4.9 0 0 0-.75 1.581 7.17 7.17 0 0 0 0 3.696c.148.567.402 1.101.75 1.573a3.5 3.5 0 0 0 1.31 1.066q.803.39 1.906.389 1.77 0 2.739-.868.966-.867 1.328-2.457h-1.139q-.271 1.084-.977 1.734-.704.651-1.952.65-.812 0-1.392-.342a3.1 3.1 0 0 1-.957-.869 3.5 3.5 0 0 1-.551-1.182 5 5 0 0 1-.17-1.133 9 9 0 0 0-.015-.286 4.5 4.5 0 0 1 .015-.829c.047-.418.147-.83.296-1.223A3.7 3.7 0 0 1 5.54 9.05a2.9 2.9 0 0 1 .922-.742q.541-.28 1.246-.28c.47 0 .869.093 1.23.28q.541.281.922.742.379.461.587 1.057t.225 1.246H5.625l.004.957h6.182a7.3 7.3 0 0 0-.18-1.924 4.9 4.9 0 0 0-.715-1.68z" />
        </svg>
      );
    case 'Google AI Studio':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path fill="#4285F4" fillOpacity={muted} d="M32 8 38 25l18 7-18 7-6 17-6-17-18-7 18-7 6-17Z" />
          <path fill="#34A853" fillOpacity={muted} d="m46 10 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" />
        </svg>
      );
    case 'Leadership':
    case 'Collaboration':
    case 'Adaptability':
    case 'Problem-solving':
      return (
        <svg viewBox="0 0 132 32" className="h-full w-full" aria-hidden="true">
          <text x="66" y="20" textAnchor="middle" fill={color} className="font-mono text-[10.5px] font-black uppercase tracking-[0.14em]" opacity={muted}>
            {name}
          </text>
        </svg>
      );
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="sb-g" x1="14.4" y1="4.9" x2="8.3" y2="17.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#249361" />
              <stop offset="100%" stopColor="#3ECF8E" />
            </linearGradient>
          </defs>
          <path fill="url(#sb-g)" fillOpacity={muted} d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
          <path fill="#0065a9" fillOpacity={muted} d="m29.01 5.03-5.766-2.776a1.74 1.74 0 0 0-1.989.338L2.38 19.8a1.166 1.166 0 0 0-.08 1.647q.037.04.077.077l1.541 1.4a1.165 1.165 0 0 0 1.489.066L28.142 5.75A1.158 1.158 0 0 1 30 6.672v-.067a1.75 1.75 0 0 0-.99-1.575" />
          <path fill="#007acc" fillOpacity={muted} d="m29.01 26.97-5.766 2.777a1.745 1.745 0 0 1-1.989-.338L2.38 12.2a1.166 1.166 0 0 1-.08-1.647q.037-.04.077-.077l1.541-1.4A1.165 1.165 0 0 1 5.41 9.01l22.732 17.24A1.158 1.158 0 0 0 30 25.328v.072a1.75 1.75 0 0 1-.99 1.57" />
          <path fill="#1f9cf0" fillOpacity={muted} d="M23.244 29.747a1.745 1.745 0 0 1-1.989-.338A1.025 1.025 0 0 0 23 28.684V3.316a1.024 1.024 0 0 0-1.749-.724 1.74 1.74 0 0 1 1.989-.339l5.765 2.772A1.75 1.75 0 0 1 30 6.6v18.8a1.75 1.75 0 0 1-.991 1.576Z" />
        </svg>
      );
    case 'Jupyter':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <path fill="#F37626" fillOpacity={muted} d="M7.157 22.201A1.784 1.799 0 0 1 5.374 24a1.784 1.799 0 0 1-1.784-1.799 1.784 1.799 0 0 1 1.784-1.799 1.784 1.799 0 0 1 1.783 1.799zM20.582 1.427a1.415 1.427 0 0 1-1.415 1.428 1.415 1.427 0 0 1-1.416-1.428A1.415 1.427 0 0 1 19.167 0a1.415 1.427 0 0 1 1.415 1.427zM4.992 3.336A1.047 1.056 0 0 1 3.946 4.39a1.047 1.056 0 0 1-1.047-1.055A1.047 1.056 0 0 1 3.946 2.28a1.047 1.056 0 0 1 1.046 1.056zm7.336 1.517c3.769 0 7.06 1.38 8.768 3.424a9.363 9.363 0 0 0-3.393-4.547 9.238 9.238 0 0 0-5.377-1.728A9.238 9.238 0 0 0 6.95 3.73a9.363 9.363 0 0 0-3.394 4.547c1.713-2.04 5.004-3.424 8.772-3.424zm.001 13.295c-3.768 0-7.06-1.381-8.768-3.425a9.363 9.363 0 0 0 3.394 4.547A9.238 9.238 0 0 0 12.33 21a9.238 9.238 0 0 0 5.377-1.729 9.363 9.363 0 0 0 3.393-4.547c-1.712 2.044-5.003 3.425-8.772 3.425Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill={color} opacity={muted} />
          <text x="32" y="38" textAnchor="middle" fill="#050505" className={textClass}>{name.slice(0, 2)}</text>
        </svg>
      );
  }
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categoryCounts = useMemo(
    () =>
      categoryOrder.reduce((acc, category) => {
        acc[category] = skillNodes.filter((node) => node.category === category).length;
        return acc;
      }, {} as Record<CategoryId, number>),
    []
  );

  const neighborNames = useMemo(() => {
    if (!hoveredSkill) return new Set<string>();
    return new Set(
      ambientLinks
        .filter(([a, b]) => a === hoveredSkill || b === hoveredSkill)
        .flatMap(([a, b]) => [a, b])
    );
  }, [hoveredSkill]);

  const activeDomainLinks = useMemo(() => {
    if (activeCategory === 'all') return [];
    return domainLinks.filter(([a, b]) => getNode(a).category === activeCategory && getNode(b).category === activeCategory);
  }, [activeCategory]);

  const isFiltered = activeCategory !== 'all';

  return (
    <motion.section
      id="skills"
      className="relative mx-auto max-w-container px-4 py-section sm:px-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      <div className="absolute inset-0 -mx-4 bg-gradient-to-b from-pitch/20 via-pitch/10 to-transparent pointer-events-none sm:-mx-6" />
      <div className="skill-dot-matrix absolute inset-x-0 top-24 h-[34rem] opacity-40 pointer-events-none" />
      <SectionDecoration className="top-12 right-4" />
      <SectionHeader num="02" title="Skills" />

      <motion.div
        className="relative overflow-visible rounded-2xl bg-transparent p-0"
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }
        }}
      >
        <div className="pointer-events-none absolute inset-x-[-12%] top-[5rem] h-[36rem] bg-[radial-gradient(ellipse_at_center,rgba(18,18,18,0.72)_0%,rgba(13,13,13,0.28)_38%,rgba(5,5,5,0)_74%)]" />

        <div className="relative z-10 mb-5 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              activeCategory === 'all'
                ? 'border-[#FF1A3C] bg-[#FF1A3C] text-white shadow-[0_0_22px_rgba(255,26,60,0.5)]'
                : 'border-white/10 bg-white/[0.03] text-primary/55 hover:border-[#FF1A3C]/70 hover:text-primary'
            }`}
          >
            All ({skillNodes.length})
          </button>
          {categoryOrder.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                activeCategory === category
                  ? 'border-[#FF1A3C] bg-[#FF1A3C] text-white shadow-[0_0_22px_rgba(255,26,60,0.5)]'
                  : 'border-white/10 bg-white/[0.03] text-primary/55 hover:border-[#FF1A3C]/70 hover:text-primary'
              }`}
            >
              {categories[category].label}
            </button>
          ))}
        </div>

        <div className="relative z-10">
          <div className="relative h-[42rem] min-w-[52rem] overflow-visible rounded-xl bg-transparent sm:h-[36rem] lg:min-w-0">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(255,26,60,0.08)_0%,rgba(18,18,18,0.18)_32%,rgba(5,5,5,0)_72%)]" />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="skillLineGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="0.85" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {ambientLinks.map(([from, to]) => {
                const a = getNode(from);
                const b = getNode(to);
                const isNeighborLink = hoveredSkill && (from === hoveredSkill || to === hoveredSkill);
                const isDomainLink =
                  activeCategory !== 'all' && a.category === activeCategory && b.category === activeCategory;

                return (
                  <motion.line
                    key={`${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#FF1A3C"
                    strokeWidth={isNeighborLink || isDomainLink ? 0.24 : 0.1}
                    vectorEffect="non-scaling-stroke"
                    initial={false}
                    animate={{
                      opacity: isDomainLink ? 0.72 : isNeighborLink ? 0.42 : isFiltered ? 0.025 : 0.1
                    }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    filter={isDomainLink || isNeighborLink ? 'url(#skillLineGlow)' : undefined}
                  />
                );
              })}

              {activeDomainLinks.map(([from, to], index) => {
                const a = getNode(from);
                const b = getNode(to);
                return (
                  <motion.line
                    key={`active-${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#FF2E4D"
                    strokeWidth="0.32"
                    vectorEffect="non-scaling-stroke"
                    filter="url(#skillLineGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.95 }}
                    transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  />
                );
              })}
            </svg>

            {skillNodes.map((node, index) => {
              const selected = activeCategory !== 'all' && activeCategory === node.category;
              const ambient = activeCategory === 'all';
              const connected = neighborNames.has(node.name);
              const hovered = hoveredSkill === node.name;
              const dimmed = isFiltered && !selected && !connected;
              const isSoftSkill = node.category === 'soft';
              const showLabel = !isSoftSkill && (selected || hovered);

              return (
                <motion.button
                  key={node.name}
                  type="button"
                  aria-label={`${node.name}, ${categories[node.category].label}`}
                  className={`group skill-node absolute flex flex-col items-center gap-2 text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    selected ? 'z-30 skill-node-hot' : connected || hovered ? 'z-20' : 'z-10'
                  } ${
                    hovered
                      ? 'opacity-100 grayscale-0'
                      : dimmed
                      ? 'opacity-15 grayscale'
                      : selected
                      ? 'opacity-100'
                      : ambient
                      ? 'opacity-85'
                      : 'opacity-60'
                  }`}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    animationDelay: `${index * 0.18}s`
                  }}
                  onMouseEnter={() => setHoveredSkill(node.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(node.name)}
                  onBlur={() => setHoveredSkill(null)}
                  whileTap={{ scale: 0.96 }}
                >
                    <span
                      className={`skill-logo-shell relative grid h-12 w-12 place-items-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-14 sm:w-14 rounded-full ${
                        hovered
                        ? 'drop-shadow-[0_0_12px_rgba(255,26,60,0.45)] border border-[#FF1A3C]/35 bg-white/[0.04]'
                        : selected
                          ? 'drop-shadow-[0_0_8px_rgba(255,26,60,0.25)] border border-[#FF1A3C]/15 bg-white/[0.02]'
                        : 'drop-shadow-[0_0_4px_rgba(245,245,245,0.03)] border border-transparent'
                    } ${isSoftSkill ? 'w-32 sm:w-36 rounded-md' : ''}`}
                  >
                    <span
                      className={`absolute inset-[-1.2rem] rounded-full bg-[#FF1A3C]/25 blur-xl transition-all duration-500 ease-out ${
                        hovered ? 'opacity-100 scale-110' : selected ? 'opacity-40 scale-100' : 'opacity-0 scale-75'
                      }`}
                    />
                    <span className={`relative ${isSoftSkill ? 'h-8 w-32 sm:w-36' : 'h-9 w-9 sm:h-11 sm:w-11'}`}>
                      <SkillLogo name={node.name} active={!dimmed || hovered} />
                    </span>
                  </span>
                  <span
                    className={`pointer-events-none min-h-[1rem] whitespace-nowrap font-mono text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white drop-shadow-[0_0_10px_rgba(255,26,60,0.95)] transition-all duration-500 ${
                      showLabel ? 'translate-y-0 opacity-100 scale-105' : '-translate-y-1 opacity-0 scale-95'
                    }`}
                  >
                    {node.name}
                  </span>
                  <span className="sr-only">{categories[node.category].label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary/45">
          {categoryOrder.map((category, index) => (
            <span
              key={category}
              className={`transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                activeCategory === category ? 'text-[#FF2E4D] drop-shadow-[0_0_10px_rgba(255,26,60,0.7)]' : ''
              }`}
            >
              {categoryCounts[category]} {categories[category].short}
              {index < categoryOrder.length - 1 && <span className="ml-3 text-white/15">|</span>}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Skills;
