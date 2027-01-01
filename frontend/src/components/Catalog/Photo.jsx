import { photoOf } from './data';
import PhoneArt from './PhoneArt';

const Photo = ({ m, color, className }) => (photoOf(m)
  ? <img src={`/phones/${encodeURIComponent(photoOf(m))}`} alt={`${m.b} ${m.n}`} loading="lazy" className={`${className} object-contain`} />
  : <PhoneArt color={color} keypad={m.k === 1} className={className} />);

export default Photo;
