import fitxclubData from "./fitxclub.json";

export type RawFitXClubData = typeof fitxclubData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

const sec = fitxclubData.FitXClub.sections;

export type FitXClubBrandData = typeof sec.Brand.variants.FitXClubBrand1;
export type FitXClubTopBarData = typeof sec.TopBar.variants.FitXClubTopBar1;
export type FitXClubHeaderData = typeof sec.Header.variants.FitXClubHeader1;
export type FitXClubBannerData = typeof sec.Banner.variants.FitXClubBanner1;
export type FitXClubMarqueeData = typeof sec.Marquee.variants.FitXClubMarquee1;
export type FitXClubAboutData = typeof sec.AboutSection.variants.FitXClubAbout1;
export type FitXClubGalleryData = typeof sec.Gallery.variants.FitXClubGallery1;
export type FitXClubProgramsData = typeof sec.Programs.variants.FitXClubPrograms1;
export type FitXClubWhyChooseUsData = typeof sec.WhyChooseUs.variants.FitXClubWhy1;
export type FitXClubTestimonialData = typeof sec.Testimonial.variants.FitXClubTestimonial1;
export type FitXClubJoinData = typeof sec.JoinSection.variants.FitXClubJoin1;
export type FitXClubFooterData = typeof sec.Footer.variants.FitXClubFooter1;

export const site = {
  brand: sec.Brand.variants.FitXClubBrand1,
  topBar: sec.TopBar.variants.FitXClubTopBar1,
  navbar: sec.Header.variants.FitXClubHeader1,
  banner: sec.Banner.variants.FitXClubBanner1,
  marquee: sec.Marquee.variants.FitXClubMarquee1,
  about: sec.AboutSection.variants.FitXClubAbout1,
  gallery: sec.Gallery.variants.FitXClubGallery1,
  programs: sec.Programs.variants.FitXClubPrograms1,
  whyChooseUs: sec.WhyChooseUs.variants.FitXClubWhy1,
  testimonial: sec.Testimonial.variants.FitXClubTestimonial1,
  join: sec.JoinSection.variants.FitXClubJoin1,
  footer: sec.Footer.variants.FitXClubFooter1,
};

export default fitxclubData;
