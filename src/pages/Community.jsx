import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { site } from '../data/siteData';
import '../styles/community.css';

const content = {
  en: {
    eyebrow: 'KEYVOSTRA GROUP · PEOPLE & PLACES', title: 'Building skills, restoring places, connecting communities.', intro: 'Our vision brings property, skilled trades, youth development and local partnerships together.', apply: 'Express your interest', pillars: 'Four connected pillars', pillarItems: [
      ['Property, investment & management', 'Feasibility, valuation and strategic advice for apartments, buildings, land, hotels and commercial or industrial properties, with disciplined asset management coordination.'],
      ['Maintenance, restoration & trades', 'Coordinating rehabilitation with independent professionals in structural work, plumbing, electricity, plaster, carpentry, tiling, marble, painting, aluminum, glazing and HVAC.'],
      ['Academy, seminars & community impact', 'Practical learning, graduate integration, ideas, seminars, volunteering and cultural exchange for young people and recent graduates.'],
      ['Keyvostra Lifestyle', 'Connecting clients, property owners and young people with local businesses in home furnishings, fitness, cafés and everyday services.'],
    ], restoration: 'Renewing older properties', restorationText: 'We assist property owners and investors in restoring older houses, worn apartments, and underused buildings. We scope and coordinate the work with independent professionals, while creating opportunities for young people to learn alongside experienced tradespeople.', programs: 'Youth development & community', programIntro: 'The academy vision supports young people and recent graduates through the following areas:', programItems: [
      ['Hands-on trade training', 'Practical learning in carpentry, plumbing, plaster and gypsum, painting, electrical work, tiling, property management and feasibility analysis, with referrals for other trades.'],
      ['Graduate integration', 'Skills assessment, experience with real projects and preparation for working life.'],
      ['Idea lab & micro-projects', 'Exchange ideas, connect skills and explore studied business models.'],
      ['Seminars & awareness', 'In-person and online discussions about entrepreneurship, trades and professional life.'],
      ['Volunteering & cultural exchange', 'Community restoration, career guidance and international cultural exchange.'],
    ], initiatives: 'Ideas for bringing the vision to life', initiativeItems: [
      ['Monthly Pitch & Coffee', 'A five-minute pitch and feedback on feasibility and pricing.'],
      ['Job Shadowing Day', 'Spend a day alongside an experienced craftsperson or property adviser.'],
      ['Reverse mentoring', 'Share digital marketing and photography skills in exchange for practical trade knowledge.'],
      ['Financial literacy & professional discipline', 'Explore pricing, budgeting and professional commitment.'],
    ], lifestyle: 'Everyday life, local connections', lifestyleText: 'Keyvostra Lifestyle aims to build a local partner network across home furnishings, fitness, cafés and everyday services, supporting emerging businesses and exploring benefits for the community. Partner offers and availability are subject to confirmation.', formTitle: 'Tell us what interests you', formIntro: 'Send an expression of interest to Keyvostra. This is an inquiry, not confirmation of a place or partnership.', name: 'Full name', age: 'Age', background: 'Education or trade background', city: 'City', phone: 'Phone number', phoneHelp: 'Use 6 to 25 characters, starting with a digit or + followed by a digit.', interest: 'Area of interest', select: 'Choose an area', options: ['Trade training', 'Graduate integration', 'Project idea', 'Seminars', 'Volunteering', 'Lifestyle partner', 'Real estate advisory', 'Property renovation', 'UK inquiry'], summary: 'Your skills, project idea or goals', send: 'Send inquiry', note: 'Your inquiry is sent through FormSubmit; an anti-spam verification may be required. Delivery depends on the service and recipient configuration. Fields are required.', propertyLink: 'Explore property services', maintenanceLink: 'Explore maintenance services'
  },
  fr: {
    eyebrow: 'KEYVOSTRA GROUP · PERSONNES & LIEUX', title: 'Transmettre les savoir-faire, rénover les lieux, créer des liens.', intro: 'Notre vision réunit immobilier, métiers, développement des jeunes et partenariats locaux.', apply: 'Exprimer mon intérêt', pillars: 'Quatre piliers complémentaires', pillarItems: [
      ['Immobilier, investissement et gestion', 'Études de faisabilité, évaluation et conseil pour appartements, immeubles, terrains, hôtels et locaux industriels ou commerciaux, avec coordination de la gestion.'],
      ['Maintenance, restauration et métiers', 'Coordination de rénovations avec des professionnels indépendants : structure, plomberie, électricité, plâtre, menuiserie, carrelage, marbre, peinture, aluminium, vitrage et ventilation.'],
      ['Académie, conférences et impact', 'Formation pratique, insertion des diplômés, idées, conférences, bénévolat et échanges culturels pour les jeunes et diplômés.'],
      ['Keyvostra Lifestyle', 'Des liens entre clients, propriétaires et jeunes et des acteurs locaux de l’ameublement, du sport, des cafés et des services quotidiens.'],
    ], restoration: 'Redonner vie aux biens anciens', restorationText: 'Nous accompagnons propriétaires et investisseurs dans la réhabilitation de maisons anciennes, d’appartements dégradés et de bâtiments sous-utilisés. Nous cadrons et coordonnons les travaux avec des professionnels indépendants, en offrant aux jeunes des occasions d’apprendre auprès de métiers expérimentés.', programs: 'Jeunesse et engagement citoyen', programIntro: 'La vision de l’académie accompagne les jeunes et les nouveaux diplômés autour de ces axes :', programItems: [
      ['Formation pratique aux métiers', 'Apprentissage de la menuiserie, plomberie, plâtre et gypse, peinture, électricité, carrelage, gestion immobilière et étude de faisabilité, avec orientation vers d’autres métiers.'],
      ['Insertion des diplômés', 'Évaluation des compétences, immersion dans des projets réels et préparation à la vie professionnelle.'],
      ['Laboratoire d’idées et microprojets', 'Échanger des idées, réunir les compétences et découvrir des modèles étudiés.'],
      ['Conférences et sensibilisation', 'Rencontres en présentiel et en ligne sur l’entrepreneuriat, les métiers et la vie professionnelle.'],
      ['Bénévolat et échanges culturels', 'Rénovation solidaire, orientation professionnelle et échanges culturels internationaux.'],
    ], initiatives: 'Des idées pour concrétiser cette vision', initiativeItems: [
      ['Monthly Pitch & Coffee', 'Présenter une idée en cinq minutes et recevoir un retour sur sa faisabilité et son prix.'],
      ['Job Shadowing Day', 'Passer une journée auprès d’un artisan ou conseiller immobilier expérimenté.'],
      ['Mentorat inversé', 'Échanger compétences numériques et photographie contre savoir-faire de terrain.'],
      ['Culture financière et discipline professionnelle', 'Aborder les prix, le budget et l’engagement professionnel.'],
    ], lifestyle: 'Vie quotidienne et liens locaux', lifestyleText: 'Keyvostra Lifestyle vise à développer un réseau local dans l’ameublement, le sport, les cafés et les services quotidiens, à soutenir les entreprises émergentes et à rechercher des avantages pour la communauté. Les offres et leur disponibilité restent à confirmer.', formTitle: 'Parlez-nous de votre intérêt', formIntro: 'Envoyez une manifestation d’intérêt à Keyvostra. Cette demande ne confirme pas une place ou un partenariat.', name: 'Nom complet', age: 'Âge', background: 'Formation ou métier', city: 'Ville', phone: 'Numéro de téléphone', phoneHelp: 'Utilisez 6 à 25 caractères, en commençant par un chiffre ou + suivi d’un chiffre.', interest: 'Domaine d’intérêt', select: 'Choisir un domaine', options: ['Formation aux métiers', 'Insertion des diplômés', 'Idée de projet', 'Conférences', 'Bénévolat', 'Partenaire Lifestyle', 'Conseil immobilier', 'Projet de rénovation', 'Demande depuis le Royaume-Uni'], summary: 'Vos compétences, votre idée ou vos objectifs', send: 'Envoyer la demande', note: 'Votre demande passe par FormSubmit ; une vérification anti-spam peut être demandée. La livraison dépend du service et de la configuration du destinataire. Tous les champs sont obligatoires.', propertyLink: 'Découvrir les services immobiliers', maintenanceLink: 'Découvrir la maintenance'
  },
  ar: {
    eyebrow: 'KEYVOSTRA GROUP · الإنسان والمكان', title: 'ننقل المهارات، نُحيي الأماكن، ونبني الروابط.', intro: 'تجمع رؤيتنا بين العقار والحرف ومواكبة الشباب والشراكات المحلية.', apply: 'عبّر عن اهتمامك', pillars: 'أربعة أركان متكاملة', pillarItems: [
      ['العقار والاستثمار والتسيير', 'دراسات الجدوى والتقييم والتوجيه للشقق والعمارات والأراضي والفنادق والمرافق الصناعية والتجارية، مع تنسيق تسيير الأصول.'],
      ['الصيانة والترميم والحرف', 'تنسيق ترميم العقارات مع مهنيين مستقلين في الهيكلة والسباكة والكهرباء والجبص والنجارة والتبليط والرخام والصباغة والألمنيوم والزجاج والتكييف والتهوية.'],
      ['الأكاديمية والندوات والأثر المجتمعي', 'التكوين العملي وإدماج الخريجين والأفكار والندوات والتطوع والتبادل الثقافي للشباب والخريجين.'],
      ['Keyvostra Lifestyle', 'ربط العملاء والملاك والشباب بمشاريع محلية في التجهيز المنزلي والرياضة والمقاهي والخدمات اليومية.'],
    ], restoration: 'إعادة إحياء العقارات القديمة', restorationText: 'نواكب الملاك والمستثمرين في إعادة إحياء المنازل القديمة والشقق المتهالكة والعقارات غير المستغلة. نؤطر وننسق أعمال الترميم مع مهنيين مستقلين، ونتيح للشباب فرص التعلم الميداني إلى جانب أصحاب الخبرة.', programs: 'مواكبة الشباب والأثر المجتمعي', programIntro: 'تدعم رؤية الأكاديمية الشباب والخريجين الجدد عبر المسارات التالية:', programItems: [
      ['التكوين الحرفي الميداني', 'تعلم النجارة والسباكة والجبص والصباغة والكهرباء والتبليط والتسيير العقاري ودراسة الجدوى، مع التوجيه إلى حرف أخرى.'],
      ['إدماج الخريجين', 'تقييم المهارات والانغماس في مشاريع حقيقية والاستعداد للحياة المهنية.'],
      ['مختبر الأفكار والمشاريع الصغيرة', 'تبادل الأفكار وربط المهارات واستكشاف نماذج مشاريع مدروسة.'],
      ['الندوات ونشر الوعي', 'لقاءات حضورية وعن بُعد حول ريادة الأعمال والحرف والحياة المهنية.'],
      ['التطوع والتبادل الثقافي', 'ترميم مجتمعي وتوجيه مهني وتبادل ثقافي دولي.'],
    ], initiatives: 'مبادرات لتفعيل الرؤية', initiativeItems: [
      ['مقهى المشاريع الشهري', 'عرض فكرة في خمس دقائق والحصول على توجيه حول الجدوى والتسعير.'],
      ['يوم مهنة في الميدان', 'مرافقة حرفي أو مستشار عقاري متمرس ليوم كامل.'],
      ['التوجيه العكسي', 'تبادل مهارات التصوير والتسويق الرقمي مع الخبرة الحرفية الميدانية.'],
      ['الثقافة المالية والانضباط المهني', 'مناقشة التسعير والميزانية والالتزام المهني.'],
    ], lifestyle: 'جودة الحياة والروابط المحلية', lifestyleText: 'تسعى Keyvostra Lifestyle إلى بناء شبكة محلية في التجهيز المنزلي والرياضة والمقاهي والخدمات اليومية، ودعم المشاريع الناشئة واستكشاف مزايا للمجتمع. تخضع عروض الشركاء وتوفرها للتأكيد.', formTitle: 'أخبرنا بمجال اهتمامك', formIntro: 'أرسل طلب اهتمام إلى Keyvostra. لا يؤكد هذا الطلب الحصول على مقعد أو شراكة.', name: 'الاسم الكامل', age: 'السن', background: 'المستوى الدراسي أو الحرفي', city: 'المدينة', phone: 'رقم الهاتف', phoneHelp: 'استخدم من 6 إلى 25 محرفاً، بدءاً برقم أو علامة + يتبعها رقم.', interest: 'المسار المطلوب', select: 'اختر المسار', options: ['التدريب الحرفي', 'إدماج الخريجين', 'فكرة مشروع', 'الندوات', 'التطوع', 'شريك Lifestyle', 'استشارة عقارية', 'مشروع ترميم', 'تواصل من بريطانيا'], summary: 'نبذة عن مهاراتك أو فكرة مشروعك أو أهدافك', send: 'إرسال الطلب', note: 'يُرسل الطلب عبر FormSubmit وقد يُطلب تحقق ضد الرسائل المزعجة. يعتمد التسليم على الخدمة وإعدادات المستلم. جميع الحقول إلزامية.', propertyLink: 'اكتشف الخدمات العقارية', maintenanceLink: 'اكتشف خدمات الصيانة'
  }
};
const optionValues = ['trade-training', 'graduate-integration', 'project', 'seminars', 'volunteering', 'lifestyle-partner', 'real-estate-advisory', 'renovation', 'uk-inquiry'];
export default function Community() {
  const { language } = useTranslation();
  const c = content[language];
  return <div className="community-page">
    <SEO title={`${c.title} | Keyvostra Group`} description={c.intro} path="/community" />
    <section className="community-hero"><div className="community-wrap"><p className="community-eyebrow">{c.eyebrow}</p><h1>{c.title}</h1><p>{c.intro}</p><a className="kv-button" href="#application">{c.apply} ↗</a></div></section>
    <section className="community-wrap community-section"><h2>{c.pillars}</h2><div className="community-grid">{c.pillarItems.map(([title, text], i) => <article key={title}><span className="community-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="community-links"><Link to="/invest">{c.propertyLink} ↗</Link><Link to="/maintenance">{c.maintenanceLink} ↗</Link></div></section>
    <section className="community-band"><div className="community-wrap"><h2>{c.restoration}</h2><p>{c.restorationText}</p></div></section>
    <section className="community-wrap community-section" id="youth"><h2>{c.programs}</h2><p>{c.programIntro}</p><div className="community-grid">{c.programItems.map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="community-wrap community-section community-initiatives"><h2>{c.initiatives}</h2><div className="community-grid">{c.initiativeItems.map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="community-band" id="lifestyle"><div className="community-wrap"><h2>{c.lifestyle}</h2><p>{c.lifestyleText}</p></div></section>
    <section className="community-wrap community-section" id="application"><h2>{c.formTitle}</h2><p>{c.formIntro}</p><form className="kv-form community-form" action={`https://formsubmit.co/${site.contact.email}`} method="POST">
      <input type="hidden" name="_subject" value="Keyvostra — Community inquiry"/><input type="hidden" name="_template" value="table"/>
      <div className="form-row"><label>{c.name} *<input name="name" autoComplete="name" required maxLength={100}/></label><label>{c.age} *<input name="age" type="number" min="1" max="120" required /></label></div>
      <label>{c.background} *<input name="background" required maxLength={200}/></label><div className="form-row"><label>{c.city} *<input name="city" autoComplete="address-level2" required maxLength={100}/></label><label>{c.phone} *<input name="phone" type="tel" dir="ltr" autoComplete="tel" title={c.phoneHelp} pattern="\+?[0-9][0-9 \(\).\-]{5,24}" required /></label></div>
      <label>{c.interest} *<select name="interest" defaultValue="" required><option value="" disabled>{c.select}</option>{c.options.map((option,i)=><option value={optionValues[i]} key={optionValues[i]}>{option}</option>)}</select></label>
      <label>{c.summary} *<textarea name="summary" rows="4" required minLength={10} maxLength={3000}/></label><button className="kv-button" type="submit">{c.send} ↗</button><p className="form-note">{c.note}</p>
    </form></section>
  </div>;
}
