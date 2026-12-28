import { FamilyReport } from '@ekranlar/FamilyReport/FamilyReport.tsx';
import meta from '@ekranlar/FamilyReport/FamilyReport.stories.tsx';
import { FamilyReport as Haberli } from './rapor/FamilyReport.tsx';
import './rapor.css';

export const Once = () => <FamilyReport {...meta.args} />;
export const Sonra = () => <Haberli {...meta.args} />;
