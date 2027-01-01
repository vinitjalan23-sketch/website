import { photosOf, photoUrl } from './data';
import PhoneArt from './PhoneArt';

const Photo = ({ m, color, className }) => {
  const [first] = photosOf(m, color);
  return first
    ? <img src={photoUrl(first)} alt={`${m.b} ${m.n}`} loading="lazy" className={`${className} object-contain`} />
    : <PhoneArt color={color} keypad={m.k === 1} className={className} />;
};

export default Photo;
