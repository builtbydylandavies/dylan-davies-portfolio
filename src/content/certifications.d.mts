export type Certification = {
  slug?: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  description: string;
  image?: string;
  certificateUrl?: string;
  verificationUrl?: string;
  placeholder?: boolean;
};

export const certifications: Certification[];
export function getCertificationSlug(certification: Certification, index: number): string;
