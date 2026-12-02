// PAKET-P6 A1: TR sözlüğü (meta). Tip ve dilden bağımsız sabitler: content/meta.ts.
import type { MetaContent } from '../meta';
import { organization } from '../meta';

export const meta: MetaContent = {
    title: 'Doveify — Özel Yazılım ve Yapay Zekâ Sistemleri | İstanbul', // SEO-1
    description: 'Kodu, verisi ve altyapısı size ait özel yazılım. OSGB, klinik, emlak ve kuru temizleme için kurulu sistemler. İstanbul ve Londra.', // SEO-1 (≤140)
    ogImage: '/og/og-home.png'
};
