import ContactForm from './ContactForm.jsx';
import Logo from './Logo.jsx';
import OlcuAleti from './OlcuAleti.jsx';
import Sema from './Sema.jsx';
import { AD, GITHUB, ISLER } from './veri.js';

const dis = { target: '_blank', rel: 'noopener' };
const Resim = ({ id, ad, boy, ilk }) => <img src={`./isler/${id}-1280.webp`} srcSet={`./isler/${id}-640.webp 640w, ./isler/${id}-1280.webp 1280w`} sizes={boy} width="1280" height="800" alt={`${ad} ekran görüntüsü`} loading={ilk ? 'eager' : 'lazy'} />;

function Is({ i, ilk }) {
  return (
    <article id={i.id} className={`is ${ilk ? 'is-ilk' : ''}`}>
      <a href={i.adres} {...dis} className="is-gorsel" tabIndex={-1} aria-hidden="true">{i.tur === 'elektronik' ? <Sema /> : <Resim id={i.id} ad={i.ad} boy="(min-width: 60rem) 56vw, 92vw" ilk={ilk} />}</a>
      <div className="is-yazi"><h3>{i.ad}</h3><p>{i.metin}</p><a href={i.adres} {...dis} className="bag">{i.dugme || 'Siteyi aç'}<span className="gizli"> ({i.ad}, yeni sekmede)</span></a></div>
    </article>
  );
}
export default function App() {
  const isler = ISLER.filter((i) => i.metin), siteler = ISLER.filter((i) => !i.metin);
  return (
    <>
      <header className="ust"><a href="#ana" className="ad"><Logo /></a><nav aria-label="Sayfa"><a href="#isler">İşler</a><a href="#iletisim">İletişim</a><a href={GITHUB} {...dis}>GitHub</a></nav></header>
      <main id="ana">
        <section className="giris">
          <div className="giris-yazi">
            <h1>Devreyi de kurarım, siteyi de.</h1>
            <p>Elektronikçiyim. Web sitesi, web uygulaması ve SaaS geliştiriyorum. Kadranı çevirin, neler yaptığıma bakın.</p>
            <a href="#iletisim" className="dolu">Projenizi anlatın</a>
          </div>
          <OlcuAleti />
        </section>
        <section id="isler" className="isler"><h2 className="gizli">Yaptığım işler</h2>
          {isler.map((i, n) => <Is key={i.id} i={i} ilk={n === 0} />)}
        </section>
        <section id="siteler" className="siteler">
          <h2>Tanıtım siteleri</h2><p>Kurgu işletmeler için hazırladığım örnekler. Hepsi yayında, gezebilirsiniz.</p>
          <ul>{siteler.map((i) => <li key={i.id}><a href={i.adres} {...dis}><Resim id={i.id} ad={i.ad} boy="(min-width: 48rem) 45vw, 92vw" /><span>{i.ad}</span></a></li>)}</ul>
        </section>
        <section id="iletisim" className="iletisim">
          <div><h2>Bir devre, bir site ya da ikisi birden.</h2><p>Aklınızdakini birkaç cümleyle yazın, nasıl yapılabileceğini konuşalım.</p></div>
          <ContactForm />
        </section>
      </main>
      <footer className="alt"><span>© {new Date().getFullYear()} {AD}</span><a href={GITHUB} {...dis}>github.com/muratonat91</a></footer>
    </>
  );
}
