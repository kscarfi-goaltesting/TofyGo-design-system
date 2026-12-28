import { useRef, useState } from 'react';
import { Accordion, Badge, Button, Heading, SegmentedControl, Surface, Switch, Text } from '@ds/react';
import { Canli, Karsilastir, type Boy, type Tema } from './Cerceve.tsx';
import { alanlar, olculer, toplam, type Alan } from './alanlar.ts';
import { ornekler, ornekNotu } from './ornekler.ts';
import { bul, fikirler, oneriler, sistemde, siram, vazgecilenler, type Oneri } from './veri.ts';
import './sayfa.css';

const boylar = [{ value: 'telefon', label: 'Telefon' }, { value: 'tablet', label: 'Tablet' }, { value: 'masaustu', label: 'Masaüstü' }];
const temalar = [{ value: 'light', label: 'Açık' }, { value: 'dark', label: 'Koyu' }];

const ortalama = (satirlar: Alan[]) => (Math.round((satirlar.reduce((sum, { puan }) => sum + puan, 0) / satirlar.length) * 10) / 10).toLocaleString('tr');

const kalanlar = [...fikirler, ...oneriler].filter(({ id }) => !sistemde.has(id));
/** Sıradan sistemde olanlar çıkar. */
const sirada = siram.filter(({ id }) => !sistemde.has(id));

/** Bir alana ya da örneğe cevap veren önerilerin numaraları. */
function Cevaplar({ liste }: { liste: string[] }) {
  const cevap = liste.map(bul).filter((oneri) => oneri !== undefined);
  return cevap.length > 0 && <>Önerisi: {cevap.map(({ no }, i) => <span key={no}>{i > 0 && ', '}<a href={`#oneri-${no}`}>{no}</a></span>)}</>;
}

function Alanlar({ satirlar }: { satirlar: Alan[] }) {
  return (
    <ul className="sayfa__alan">
      {satirlar.map(({ id, ad, hal, puan, oneriler: liste, yeterli }) => (
        <li key={id}>
          <img src={`./goruntu/alan-${id}.webp`} alt="" loading="lazy" />
          <div>
            <div className="sayfa__ad"><Heading level={4}>{ad}</Heading><strong className="sayfa__puan">{puan.toLocaleString('tr')}</strong></div>
            <Text>{hal}</Text>
            <Text tone="soft">{yeterli ?? <Cevaplar liste={liste} />}</Text>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Telefonda hiçbir şeyi değiştirmeyen öneriler: dar ekranda da tabletle açılır. */
const yalnizGenis = new Set(['kahraman', 'pencere']);

function Kart({ oneri, buyuk }: { oneri: Oneri; buyuk?: boolean }) {
  const [boy, setBoy] = useState<Boy>(() => (innerWidth < 700 && !yalnizGenis.has(oneri.id) ? 'telefon' : (oneri.boy ?? 'telefon')));
  const [tema, setTema] = useState<Tema>('light');
  const [ses, setSes] = useState(false);
  const [tur, setTur] = useState(0);
  const ikisi = useRef<{ oynat: () => void }>(null);
  const { no, id, ad, ozet, sorun, goruntu, oneri: ne, neden, bedel, klon, yer, etki, kitle, oynar, duran } = oneri;
  return (
    <article id={`oneri-${no}`} className="oneri" data-boy={boy} aria-labelledby={`ad-${no}`}>
      <header className="oneri__bas">
        <span className="oneri__no" aria-hidden="true">{no}</span>
        <div>
          <Heading level={3} id={`ad-${no}`}><span className="oneri__sayi">{`${no}. `}</span>{ad}</Heading>
          <Text>{ozet}</Text>
          {sistemde.has(id) && <p className="oneri__hal"><Badge tone="correct">Sistemde</Badge></p>}
        </div>
      </header>
      <div className="oneri__ayar">
        <SegmentedControl label="Ekran boyu" hideLabel size="sm" options={boylar} value={boy} onChange={(value) => setBoy(value as Boy)} />
        <SegmentedControl label="Tema" hideLabel size="sm" options={temalar} value={tema} onChange={(value) => setTema(value as Tema)} />
        {buyuk && <Switch label="Ses ve titreşim" checked={ses} onChange={setSes} />}
      </div>
      <div className="oneri__sahne">
        {buyuk ? <Canli id={id} ad={ad} boy={boy} tema={tema} ses={ses} tur={tur} /> : <Karsilastir ref={ikisi} id={id} ad={ad} boy={boy} tema={tema} kitle={kitle} kes={oneri.kes?.[boy]} />}
        <div className="oneri__dugme">
          {buyuk && <Button variant="secondary" size="sm" onPress={() => setTur(tur + 1)}>Baştan oyna</Button>}
          {!buyuk && oynar && <Button variant="secondary" size="sm" onPress={() => ikisi.current?.oynat()}>İkisini oynat</Button>}
          {duran && <p className="oneri__duran">Dururken ikisi aynı. Fark, oynayınca görünür.</p>}
          <a className="oneri__ac" href={`./ekran.html?o=${id}&tema=${tema}${kitle ? `&kitle=${kitle}` : ''}`} target="_blank" rel="noreferrer">Tam ekran aç</a>
        </div>
      </div>
      <dl className="oneri__soz">
        <div><dt>Sorun</dt><dd>{sorun}{goruntu && <img src={`./goruntu/${goruntu}`} alt={`${ad}: bugünkü ekran`} loading="lazy" />}</dd></div>
        <div><dt>Öneri</dt><dd>{ne}</dd></div>
        <div><dt>Neden</dt><dd>{neden}</dd></div>
        <div><dt>Bedel</dt><dd>{bedel}</dd></div>
        <div><dt>Klonlara etkisi</dt><dd>{klon}</dd></div>
      </dl>
      <footer className="oneri__alt">
        <Badge tone={etki === 'yüksek' ? 'accent' : 'neutral'}>{`Etkisi ${etki}`}</Badge>
        <Badge tone="neutral">{`Yeri: ${yer}`}</Badge>
      </footer>
    </article>
  );
}

export function Sayfa() {
  return (
    <div className="sayfa">
      <Surface tone="finale" padding="none" className="sayfa__kapak">
        <header className="sayfa__ic">
          <Heading level={1}>Öneriler</Heading>
          <Text>{`${sistemde.size} öneri artık sistemde. Kalan ${kalanlar.length} öneri burada çalışıyor: ${kalanlar.map(({ no }) => no).join(', ')}. Beğendiğinin numarasını yazman yeter.`}</Text>
          <nav aria-label="Bölümler">
            <a href="#fikirler">Üç büyük fikir</a>
            {oneriler.length > 0 && <a href="#oneriler">Öneriler</a>}
            {sirada.length > 0 && <a href="#siram">Benim sıram</a>}
            {alanlar.length > 0 && <a href="#puanlar">Puanlar</a>}
            <a href="#ornekler">Ödüllü örnekler</a>
          </nav>
        </header>
      </Surface>
      <main className="sayfa__ic">
        <section id="fikirler" aria-labelledby="b-fikir">
          <Heading level={2} id="b-fikir">Üç büyük fikir</Heading>
          <Text tone="soft">Bu sistemin akılda kalacak tek anı ne olabilir? Üçü birbirinden farklı üç cevap: el, ses, kulak.</Text>
          {fikirler.map((fikir) => <Kart key={fikir.id} oneri={fikir} buyuk />)}
        </section>
        {oneriler.length > 0 && (
          <section id="oneriler" aria-labelledby="b-oneri">
            <Heading level={2} id="b-oneri">Öneriler, etkisi büyükten küçüğe</Heading>
            <Text tone="soft">Tutamağı kaydır: solda önerinin yazıldığı günkü ekran, sağda öneri. İkisi de çalışan ekrandır.</Text>
            {oneriler.map((oneri) => <Kart key={oneri.id} oneri={oneri} />)}
          </section>
        )}
        {sirada.length > 0 && (
          <section id="siram" aria-labelledby="b-sira">
            <Heading level={2} id="b-sira">Ben olsam bu sırayla yapardım</Heading>
            <Text tone="soft">Kalanlardan önce bunları yapardım, yukarıdan aşağıya. Dairedeki sayı önerinin numarasıdır.</Text>
            <ol className="sayfa__sira">
              {sirada.map(({ id, neden }) => {
                const { no, ad } = bul(id)!;
                return (
                  <li key={id}>
                    <span className="oneri__no" aria-hidden="true">{no}</span>
                    <div><a href={`#oneri-${no}`} aria-label={`${no}. ${ad}`}>{ad}</a><Text>{neden}</Text></div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
        {alanlar.length > 0 && (
          <section id="puanlar" aria-labelledby="b-puan">
            <Heading level={2} id="b-puan">Bugünkü puanlar</Heading>
            <Text tone="soft">On üzerinden, bir ödül jürisinin sorularıyla verildi. Puan ödül sözü değildir; zayıf yeri bulmak içindir.</Text>
            {olculer.length > 0 && (
              <div className="sayfa__olculer">
                {olculer.map((olcu) => (
                  <section key={olcu.ad} className="sayfa__olcu" aria-label={olcu.ad}>
                    <img src={`./goruntu/${olcu.goruntu}`} alt="" loading="lazy" />
                    <div className="sayfa__ad"><Heading level={3}>{olcu.ad}</Heading><strong className="sayfa__puan">{toplam(olcu).toLocaleString('tr')}</strong></div>
                    <Text tone="soft">{olcu.olcu}</Text>
                    <dl>
                      {olcu.satirlar.map(({ ad, pay, puan, neden }) => (
                        <div key={ad}>
                          <dt>{pay ? `${ad}, %${pay}` : ad}</dt>
                          <dd><strong>{puan.toLocaleString('tr')}</strong> {neden}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            )}
            <Accordion
              multiple
              level={3}
              items={[...new Set(alanlar.map(({ grup }) => grup))].map((grup) => {
                const satirlar = alanlar.filter((alan) => alan.grup === grup);
                return { id: grup, title: `${grup}: ${ortalama(satirlar)}`, content: <Alanlar satirlar={satirlar} /> };
              })}
            />
          </section>
        )}
        <section id="ornekler" aria-labelledby="b-ornek">
          <Heading level={2} id="b-ornek">Ödüllü örneklerin yanında</Heading>
          <Text tone="soft">Altı örnek: nerede gerideyiz, bizi ne ayırıyor.</Text>
          <div className="sayfa__olculer">
            {ornekler.map(({ ad, odul, kaynak, onlar, geride, ayiran, oneriler: liste }) => (
              <section key={ad} className="sayfa__olcu" aria-label={ad}>
                <Heading level={3}>{ad}</Heading>
                <a href={kaynak} target="_blank" rel="noreferrer">{odul}</a>
                <dl>
                  <div><dt>Onlar</dt><dd>{onlar}</dd></div>
                  <div><dt>Gerideyiz</dt><dd>{geride} <Cevaplar liste={liste} /></dd></div>
                  <div><dt>Bizi ayıran</dt><dd>{ayiran}</dd></div>
                </dl>
              </section>
            ))}
          </div>
          <Text tone="soft">{ornekNotu}</Text>
        </section>
        {vazgecilenler.length > 0 && (
          <section aria-labelledby="b-vaz">
            <Heading level={2} id="b-vaz">Denedim, vazgeçtim</Heading>
            <ul className="sayfa__vaz">{vazgecilenler.map((satir) => <li key={satir}>{satir}</li>)}</ul>
          </section>
        )}
      </main>
    </div>
  );
}
