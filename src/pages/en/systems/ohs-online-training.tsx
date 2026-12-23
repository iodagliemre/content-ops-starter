import CasePage from '../../../components/HomePageV2/CasePage';
import { caseProps, type RelatedLink } from '../../../utils/case-props';
import type { Dict } from '../../../../content/dict';
import type { CaseContent } from '../../../../content/cases';

/** PAKET SEO-2 §5: isg-uzaktan-egitim tanıtım sayfası (en). Copy loaded server-side only (getStaticProps). */
export default function Page({ dict, content, related }: { dict: Dict; content: CaseContent; related: RelatedLink[] }) {
    return <CasePage locale="en" dict={dict} content={content} related={related} />;
}

export const getStaticProps = () => caseProps('en', 'isg-uzaktan-egitim');
