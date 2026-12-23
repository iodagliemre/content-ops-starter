// PAKET SEO-2 §5: OHS Online Training intro page (EN). Translated from content/tr/cases/isg-uzaktan-egitim.ts (translation awaits Emre's approval).
// Publish switch: content/locale.ts ISG_EGITIM_LIVE.
import type { CaseContent } from '../../cases';
import { sysImg } from '../../cases';
import { CAL_COM, CONTACT_FORM } from '../../finalCta';

export const isgUzaktanEgitim: CaseContent = {
    slug: 'isg-uzaktan-egitim',
    eyebrow: 'SYSTEM WE BUILT',
    name: 'OHS Online Training',
    h1: 'OHS Online Training Software',
    definition: "Online training software installed under your OSGB's own name and logo: ready-made courses, time tracking, exams and certificates in one panel.",
    status: 'live',
    liveUrl: 'https://egitim.doveify.io/',
    image: sysImg('isg-uzaktan-egitim', 'hero.webp', 1328, 885, 'OHS Online Training — panel overview and live feed'),
    meta: {
        title: 'OHS Online Training Software for OSGBs | Doveify',
        description: 'OHS online training software for OSGBs: ready-made videos, time tracking, exams and certificates. Your own brand, paid in 5 instalments.',
        ogImage: '/og/isg-uzaktan-egitim-en.png'
    },
    forWhom: {
        title: "Who it's for",
        body: 'OSGBs (occupational health and safety service providers) that train the employees of their client companies, track the training and certify it.'
    },
    problem: {
        title: 'The problem',
        items: [
            'Who has completed the training has to be looked up in separate lists.',
            'In an inspection it is hard to show that the employee really watched the training.',
            'On a rented platform you pay every year and the system never becomes yours.'
        ]
    },
    built: {
        title: 'What it does',
        items: [
            { title: 'Ready-made training programmes', description: 'Initial and refresher training for the less hazardous, hazardous and very hazardous classes: 6 programmes, 138 videos, 750 questions.' },
            { title: 'Viewing control', description: 'The video cannot be skipped forward and stops when the user switches tabs; questions along the way check participation.' },
            { title: 'Records and reports', description: 'Logins and logouts, viewing time, completion and exam results are recorded; an Excel report can be exported.' },
            { title: 'Exam and certificate', description: 'A training certificate is prepared for employees who pass; those who fail take the exam again.' },
            { title: 'Face-to-face training records', description: 'Topics taught face to face are recorded in the same panel and combined with the certificate.' },
            { title: 'Your own content', description: 'Videos, questions and lesson hours can be changed one by one; you can add your own video or presentation.' },
            { title: 'Excel import', description: 'Company and employee lists are loaded from an Excel file.' }
        ]
    },
    offer: {
        title: 'Price',
        price: '60,000 TL',
        priceValue: 60000,
        items: [
            { title: 'Two programs together', description: 'OHS Online Training and OSGB Management are installed for the same price.' },
            { title: '5 instalments, no price difference', description: 'Paid at once or in 5 equal instalments of 12,000 TL.' },
            { title: 'Installed under your brand', description: "Installed separately with your OSGB's name, logo and address." },
            { title: 'No fee per employee', description: 'Because the software is yours, the licence cost does not grow with the number of employees.' }
        ]
    },
    screens: [
        sysImg('isg-uzaktan-egitim', 'screen-1.webp', 1200, 800, 'Training assignment'),
        sysImg('isg-uzaktan-egitim', 'screen-2.webp', 1200, 800, 'Content management'),
        sysImg('isg-uzaktan-egitim', 'screen-3.webp', 1200, 800, 'Training certificate')
    ],
    tech: { title: 'Technology', items: ['React', 'TypeScript', 'Supabase', 'Resend'] },
    faq: [
        {
            q: 'How much does the OHS online training software cost?',
            a: 'OHS Online Training and OSGB Management together cost 60,000 TL. This is a one-time installation fee and can be paid in 5 instalments with no price difference.'
        },
        {
            q: 'Which OHS training can be given online?',
            a: 'Under the regulation dated 2 April 2026, the general, health and technical topics of basic training can be given online in all hazard classes. Topics specific to the job and the workplace can be given online only in less hazardous workplaces; in hazardous and very hazardous workplaces they are taught face to face. Induction training is face to face in every case.'
        },
        {
            q: 'What does the regulation require from an online training system?',
            a: 'Article 12 of the regulation requires that logins and logouts, completion rates and exam results are monitored and reported; that actions such as skipping forward and closing the tab are prevented; and that short questions or information windows appear at regular intervals. The software was built to these requirements.'
        },
        {
            q: 'What is the pass mark in the exam?',
            a: 'Under the regulation at least 60 points out of 100 are needed. An employee who fails the first exam can take it at most two more times.'
        },
        {
            q: "Does the software run under our OSGB's name?",
            a: 'Yes. A separate installation is made for each OSGB; the address, the logo and the data belong to your OSGB. The data is not kept in the same system as another OSGB.'
        },
        {
            q: 'Can we use our own videos?',
            a: 'Yes. You can use the ready-made training, change it item by item, or upload your own video and presentation.'
        }
    ],
    articles: ['saas-mi-ozel-yazilim-mi', 'excelden-sisteme-gecis'],
    relatedSystems: ['osgb-yonetim'],
    cta: {
        heading: "Let's set it up for your OSGB.",
        subline: 'We can show you the software live in a 20-minute meeting.',
        primary: { label: 'BOOK A MEETING', href: CAL_COM },
        secondary: CONTACT_FORM.en
    }
};
