// Cukur dedektorunun gercek akisi (deponun README dosyasindan): sensor -> ESP32-S3 -> Wi-Fi/MQTT -> bilgisayar
const Kutu = ({ x, y = 96, g, ust, alt }) => (
  <g><rect x={x} y={y} width={g} height="88" rx="8" className="sema-kutu" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + 18 + (i * (g - 36)) / 3} ${y}v-13M${x + 18 + (i * (g - 36)) / 3} ${y + 88}v13`} className="sema-bacak" />)}
    <text x={x + g / 2} y={y + 41} className="sema-ad">{ust}</text><text x={x + g / 2} y={y + 65} className="sema-alt">{alt}</text></g>
);
export default function Sema() {
  return (
    <svg viewBox="0 0 640 280" className="sema" role="img" aria-label="Sistemin şeması: MPU-6050 ivmeölçer ESP32-S3 karta bağlıdır, kart veriyi Wi-Fi ile bilgisayara gönderir, bilgisayar sınıflandırır.">
      <path d="M150 122h56M150 158h56" className="sema-hat" /><circle cx="178" cy="122" r="4" /><circle cx="178" cy="158" r="4" />
      <Kutu x={14} g={136} ust="MPU-6050" alt="ivmeölçer" /><Kutu x={206} g={150} ust="ESP32-S3" alt="araç kartı" />
      <path d="M378 118q18 22 0 44M396 104q30 36 0 72M414 90q42 50 0 100" className="sema-dalga" />
      <rect x="464" y="78" width="162" height="112" rx="8" className="sema-kutu" /><path d="M518 216h54M545 190v26" className="sema-hat" />
      <text x="545" y="128" className="sema-ad">Bilgisayar</text><text x="545" y="152" className="sema-alt">çukur mu tümsek mi</text>
      <path d="M14 250h70c12 0 14 18 30 18s18-18 30-18h92c12 0 14-20 32-20s20 20 32 20h326" className="sema-yol" />
    </svg>
  );
}
