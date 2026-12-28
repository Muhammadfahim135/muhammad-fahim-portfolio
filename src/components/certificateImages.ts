import developershub from '../assets/cert-developershub.webp';
import developershubSmall from '../assets/cert-developershub-640.webp';
import tezhost from '../assets/cert-tezhost.webp';
import tezhostSmall from '../assets/cert-tezhost-640.webp';
import type { Certificate } from '../content';

interface CertificateImage {
  large: string;
  small: string;
  width: number;
  height: number;
}

export const certificateImages: Record<Certificate['id'], CertificateImage> = {
  developershub: { large: developershub, small: developershubSmall, width: 1400, height: 990 },
  tezhost: { large: tezhost, small: tezhostSmall, width: 1400, height: 1019 },
};
