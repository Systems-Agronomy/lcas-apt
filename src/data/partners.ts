import csisa from '@/assets/logos/csisa.png';
import eia from '@/assets/logos/eialogo.png';
import bmgf from '@/assets/logos/bmgf.png';
import usaid from '@/assets/logos/usaid.png';
import cimmyt from '@/assets/logos/cimmyt.png';
import irri from '@/assets/logos/irri.png';
import ifpri from '@/assets/logos/ifpri.png';
import iwmi from '@/assets/logos/iwmi.png';
import cornell from '@/assets/logos/cornell.png';
import cgiarSustainableFarming from '@/assets/logos/CGIAR-Sustainable-Farming.png';
import africaRice from '@/assets/logos/AfricaRice.png';
import iita from '@/assets/logos/IITA.png';
import hohenheim from '@/assets/logos/university-of-hohenheim.png';
import cgiar from '@/assets/logos/CGIAR green.jpg';

// `content` is the [left, top, width, height] box of the logo itself inside the image file, for files
// that have empty margins around the logo. The wall sizes logos by that box, so padded
// files don't look smaller than the rest.
export const PARTNER_GROUPS: {
  label: string;
  logos: { name: string; src: ImageMetadata; url: string; content?: [number, number, number, number] }[];
}[] = [
  {
    label: 'Developed by',
    logos: [
      { name: 'Cereal Systems Initiative for South Asia (CSISA)', src: csisa, url: 'https://csisa.org' },
      { name: 'Excellence in Agronomy (EiA)', src: eia, url: 'https://www.cgiar.org/initiative/excellence-in-agronomy/' },
      { name: 'CGIAR Sustainable Farming Program', src: cgiarSustainableFarming, url: 'https://www.cgiar.org' },
    ],
  },
  {
    label: 'Funded by',
    logos: [
      { name: 'Bill & Melinda Gates Foundation', src: bmgf, url: 'https://www.gatesfoundation.org' },
      { name: 'USAID', src: usaid, url: 'https://www.usaid.gov' },
      { name: 'CGIAR', src: cgiar, content: [32, 15, 358, 419], url: 'https://www.cgiar.org' },
    ],
  },
  {
    label: 'Partners',
    logos: [
      { name: 'CIMMYT', src: cimmyt, content: [18, 150, 862, 200], url: 'https://www.cimmyt.org' },
      { name: 'IRRI', src: irri, url: 'https://www.irri.org' },
      { name: 'IFPRI', src: ifpri, content: [18, 18, 319, 164], url: 'https://www.ifpri.org' },
      { name: 'IWMI', src: iwmi, url: 'https://www.iwmi.org' },
      { name: 'AfricaRice', src: africaRice, content: [14, 9, 1018, 302], url: 'https://www.africarice.org' },
      { name: 'IITA', src: iita, content: [34, 13, 513, 163], url: 'https://www.iita.org' },
    ],
  },
  {
    // University partners: shown as a second row under Partners, without its own heading.
    label: '',
    logos: [
      { name: 'Cornell University', src: cornell, url: 'https://www.cornell.edu' },
      { name: 'University of Hohenheim', src: hohenheim, url: 'https://www.uni-hohenheim.de' },
    ],
  },
];
