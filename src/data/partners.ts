import csisa from '@/assets/logos/csisa.png';
import eia from '@/assets/logos/eialogo.png';
import bmgf from '@/assets/logos/bmgf.png';
import usaid from '@/assets/logos/usaid.png';
import cimmyt from '@/assets/logos/cimmyt.png';
import irri from '@/assets/logos/irri.png';
import ifpri from '@/assets/logos/ifpri.png';
import iwmi from '@/assets/logos/iwmi.png';
import cornell from '@/assets/logos/cornell.png';

export const PARTNER_GROUPS = [
  {
    label: 'Developed by',
    logos: [
      { name: 'Cereal Systems Initiative for South Asia (CSISA)', src: csisa, url: 'https://csisa.org' },
      { name: 'Excellence in Agronomy (EiA)', src: eia, url: 'https://www.cgiar.org/initiative/excellence-in-agronomy/' },
    ],
  },
  {
    label: 'Funded by',
    logos: [
      { name: 'Bill & Melinda Gates Foundation', src: bmgf, url: 'https://www.gatesfoundation.org' },
      { name: 'USAID', src: usaid, url: 'https://www.usaid.gov' },
    ],
  },
  {
    label: 'Partners',
    logos: [
      { name: 'CIMMYT', src: cimmyt, url: 'https://www.cimmyt.org' },
      { name: 'IRRI', src: irri, url: 'https://www.irri.org' },
      { name: 'IFPRI', src: ifpri, url: 'https://www.ifpri.org' },
      { name: 'IWMI', src: iwmi, url: 'https://www.iwmi.org' },
      { name: 'Cornell University', src: cornell, url: 'https://www.cornell.edu' },
    ],
  },
];
