import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../shared/SectionHeader';
import SectionDecoration from '../shared/SectionDecoration';
import cLogo from '../../assets/logos/c.svg';
import postgresqlLogo from '../../assets/logos/postgresql.svg';
import flutterLogo from '../../assets/logos/flutter.svg';
import typescriptLogo from '../../assets/logos/typescript.svg';
import gitLogo from '../../assets/logos/git.svg';
import cppLogo from '../../assets/logos/cplusplus.svg';
import dartLogo from '../../assets/logos/dart.svg';
import pythonLogo from '../../assets/logos/python.svg';
import supabaseLogo from '../../assets/logos/supabase.svg';
import javascriptLogo from '../../assets/logos/javascript.svg';
import oracleLogo from '../../assets/logos/oracle.svg';
import javaLogo from '../../assets/logos/java.svg';
import mysqlLogo from '../../assets/logos/mysql.svg';
import linuxLogo from '../../assets/logos/linux.svg';
import htmlLogo from '../../assets/logos/html5.svg';
import cssLogo from '../../assets/logos/css.svg';
import reactLogo from '../../assets/logos/react.svg';
import mongodbLogo from '../../assets/logos/mongodb.svg';
import githubLogo from '../../assets/logos/github-light.svg';
import figmaLogo from '../../assets/logos/figma.svg';
import jupyterLogo from '../../assets/logos/jupyter.svg';
import awsLogo from '../../assets/logos/aws-mono.svg';
import googleCloudLogo from '../../assets/logos/googlecloud.svg';

const importedLogos: Record<string, string> = {
  C: cLogo,
  PostgreSQL: postgresqlLogo,
  Flutter: flutterLogo,
  TypeScript: typescriptLogo,
  Git: gitLogo,
  'C++': cppLogo,
  Dart: dartLogo,
  Python: pythonLogo,
  Supabase: supabaseLogo,
  JavaScript: javascriptLogo,
  Oracle: oracleLogo,
  Java: javaLogo,
  MySQL: mysqlLogo,
  Linux: linuxLogo,
  HTML: htmlLogo,
  CSS: cssLogo,
  React: reactLogo,
  MongoDB: mongodbLogo,
  GitHub: githubLogo,
  Figma: figmaLogo,
  Jupyter: jupyterLogo,
  AWS: awsLogo,
  GCP: googleCloudLogo
};

const monochromeLightLogos = new Set(['AWS', 'GitHub']);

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
  { name: 'Dart', category: 'languages', x: 25, y: 60 },
  { name: 'HTML', category: 'languages', x: 37, y: 44 },
  { name: 'CSS', category: 'languages', x: 55, y: 43 },
  { name: 'React', category: 'frameworks', x: 68, y: 46 },
  { name: 'Flutter', category: 'frameworks', x: 89, y: 36 },
  { name: 'Node.js', category: 'frameworks', x: 62, y: 70 },
  { name: 'Express.js', category: 'frameworks', x: 76, y: 70 },
  { name: 'PostgreSQL', category: 'databases', x: 16, y: 76 },
  { name: 'Oracle', category: 'databases', x: 37, y: 66 },
  { name: 'MySQL', category: 'databases', x: 46, y: 80 },
  { name: 'MongoDB', category: 'databases', x: 30, y: 90 },
  { name: 'Linux', category: 'tools', x: 6, y: 40 },
  { name: 'Git', category: 'tools', x: 21, y: 40 },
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
        style={{
          opacity: muted,
          filter: monochromeLightLogos.has(name) ? 'brightness(0) invert(0.96)' : undefined
        }}
      />
    );
  }

  switch (name) {
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="#5FA04E" fillOpacity={muted} aria-hidden="true">
          <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path d="M32 13 56 52H8L32 13Z" fill="#F5F5F5" opacity={muted} />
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
    case 'VS Code':
      return (
        <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
          <path fill="#0065a9" fillOpacity={muted} d="m29.01 5.03-5.766-2.776a1.74 1.74 0 0 0-1.989.338L2.38 19.8a1.166 1.166 0 0 0-.08 1.647q.037.04.077.077l1.541 1.4a1.165 1.165 0 0 0 1.489.066L28.142 5.75A1.158 1.158 0 0 1 30 6.672v-.067a1.75 1.75 0 0 0-.99-1.575" />
          <path fill="#007acc" fillOpacity={muted} d="m29.01 26.97-5.766 2.777a1.745 1.745 0 0 1-1.989-.338L2.38 12.2a1.166 1.166 0 0 1-.08-1.647q.037-.04.077-.077l1.541-1.4A1.165 1.165 0 0 1 5.41 9.01l22.732 17.24A1.158 1.158 0 0 0 30 25.328v.072a1.75 1.75 0 0 1-.99 1.57" />
          <path fill="#1f9cf0" fillOpacity={muted} d="M23.244 29.747a1.745 1.745 0 0 1-1.989-.338A1.025 1.025 0 0 0 23 28.684V3.316a1.024 1.024 0 0 0-1.749-.724 1.74 1.74 0 0 1 1.989-.339l5.765 2.772A1.75 1.75 0 0 1 30 6.6v18.8a1.75 1.75 0 0 1-.991 1.576Z" />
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
