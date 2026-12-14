export type GalleryLayoutVariant =
  | "full"
  | "stagger-left"
  | "stagger-right"
  | "cinema";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  amharicCaption: string;
  location: string;
  layout: GalleryLayoutVariant;
  aspect: "aspect-[4/5]" | "aspect-[3/4]" | "aspect-[4/3]";
  objectPosition?: string;
}

export interface CoupleProfile {
  roleAmharic: string;
  nameAmharic: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export interface WeddingConfig {
  couple: {
    amharicTitle: string;
    sectionTitleAmharic: string;
    monogramAmharic: string;
    profiles: [CoupleProfile, CoupleProfile];
  };
  hero: {
    eyebrowAmharic: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    scrollPromptAmharic: string;
  };
  blessing: {
    sectionLabelAmharic: string;
    amharicLines: string[];
    attribution: string;
  };
  gallery: {
    sectionLabelAmharic: string;
    headingAmharic: string;
    tapPrompt: string;
    items: GalleryItem[];
  };
  details: {
    sectionLabelAmharic: string;
    headingAmharic: string;
    dateLabel: string;
    ethiopianDate: string;
    timeLabel: string;
    time: string;
    locationLabel: string;
    venueName: string;
    mapsUrl?: string;
    mapsLabel: string;
    dressNoteAmharic: string;
  };
  outro: {
    image: string;
    imageAlt: string;
    amharicThanks: string;
    amharicSubThanks: string;
    signature: string;
    backToTopLabel: string;
  };
  sideMarginScrollLabel: string;
}

export const weddingConfig: WeddingConfig = {
  couple: {
    amharicTitle: "ራሄል እና ታሪክ",
    sectionTitleAmharic: "ሙሽራዋ እና ሙሽራው",
    monogramAmharic: "ራ • ታ",
    profiles: [
      {
        roleAmharic: "ሙሽራዋ",
        nameAmharic: "ራሄል አየለ",
        image: "/images/bride-solo.jpg",
        imageAlt: "ራሄል አየለ",
        objectPosition: "50% 18%",
      },
      {
        roleAmharic: "ሙሽራው",
        nameAmharic: "ታሪክ ባበይ",
        image: "/images/groom-solo.jpg",
        imageAlt: "ታሪክ ባበይ",
        objectPosition: "50% 18%",
      },
    ],
  },
  hero: {
    eyebrowAmharic: "መልካም ጋብቻ • ሰርጋችን",
    subtitle: "ጅዳ • ሀሙስ ጥር 6 ቀን 2019 ዓ.ም",
    image: "/images/hero-kabba.jpg",
    imageAlt: "ራሄል እና ታሪክ በባህላዊ የኢትዮጵያ ካባና ቀሚስ",
    scrollPromptAmharic: "ወደ ታች ይሸብልሉ",
  },
  blessing: {
    sectionLabelAmharic: "በረከት",
    amharicLines: [
      "«ሁለቱም አንድ ሥጋ ይሆናሉ»",
      "በሚመጣው የሰርጋችን ቀን በደስታችን",
      "ተካፋይ እንድትሆኑ በአክብሮት እንጋብዛለን።"
    ],
    attribution: "እንኳን በሰላም አደረሰን • በፍቅርና በናፍቆት",
  },
  gallery: {
    sectionLabelAmharic: "የፍቅር ጉዞ",
    headingAmharic: "የፍቅር ትዝታዎች",
    tapPrompt: "ፎቶውን ለማየት ይንኩ",
    items: [
      {
        id: "moment-bouquet-portrait",
        src: "/images/couple-bouquet-portrait.jpg",
        alt: "ራሄል እና ታሪክ ነጭ ጽጌረዳ ይዘው",
        amharicCaption: "የፍቅር ጅማሬ",
        location: "የጥምረት ፎቶ",
        layout: "full",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 18%",
      },
      {
        id: "moment-kabba-portrait",
        src: "/images/couple-kabba-portrait.jpg",
        alt: "ራሄል እና ታሪክ በወርቅ ጥበብ ካባና ቀሚስ",
        amharicCaption: "በባህልና በክብር",
        location: "ባህላዊ ካባ",
        layout: "stagger-left",
        aspect: "aspect-[3/4]",
        objectPosition: "50% 20%",
      },
      {
        id: "moment-modern-portrait",
        src: "/images/couple-modern-portrait.jpg",
        alt: "ራሄል እና ታሪክ በነጭ የሰርግ ልብስ",
        amharicCaption: "ጸጥታ የሰፈነበት ፍቅር",
        location: "የሰርግ ስቱዲዮ",
        layout: "stagger-right",
        aspect: "aspect-[3/4]",
        objectPosition: "50% 18%",
      },
      {
        id: "moment-kabba-candid",
        src: "/images/couple-kabba-candid.jpg",
        alt: "ራሄል እና ታሪክ በፈገግታ",
        amharicCaption: "የደስታ ፈገግታ",
        location: "የደስታ ጊዜ",
        layout: "cinema",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 22%",
      },
      {
        id: "moment-bride-gown-back",
        src: "/images/bride-gown-back.jpg",
        alt: "ራሄል በነጭ የሰርግ ቀሚስ",
        amharicCaption: "የሙሽራዋ ውበት",
        location: "የሙሽራዋ ፎቶ",
        layout: "cinema",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 18%",
      },
      {
        id: "moment-outro-kiss",
        src: "/images/outro-modern-kiss.jpg",
        alt: "ራሄል እና ታሪክ በቃል ኪዳን",
        amharicCaption: "ቃል ኪዳን",
        location: "የፍቅር ቃል",
        layout: "stagger-left",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
      {
        id: "moment-modern-candid",
        src: "/images/couple-modern-candid.jpg",
        alt: "ራሄል እና ታሪክ አብረው",
        amharicCaption: "ለዘላለም አብረን",
        location: "የሰርግ ጠዋት",
        layout: "stagger-right",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
      {
        id: "moment-hero-kabba",
        src: "/images/hero-kabba.jpg",
        alt: "ራሄል እና ታሪክ በባህላዊ ልብስ",
        amharicCaption: "የልብ ሰላም",
        location: "የክብር ፎቶ",
        layout: "full",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
    ],
  },
  details: {
    sectionLabelAmharic: "የሰርጉ ቀን",
    headingAmharic: "ሰርጋችን",
    dateLabel: "ቀን",
    ethiopianDate: "ሀሙስ ጥር 6 ቀን 2019 ዓ.ም",
    timeLabel: "ሰዓት",
    time: "ለሊት ስድስት ሰዓት",
    locationLabel: "ቦታ",
    venueName: "ጅዳ",
    mapsLabel: "በካርታ ይመልከቱ",
    dressNoteAmharic: "የባህል ወይም የክብር ልብስ",
  },
  outro: {
    image: "/images/outro-modern-kiss.jpg",
    imageAlt: "ራሄል እና ታሪክ",
    amharicThanks: "ከልብ እናመሰግናለን",
    amharicSubThanks: "በጸሎታችሁና በደስታችን አብራችሁን ስለምትሆኑ እናመሰግናለን",
    signature: "ራሄል እና ታሪክ",
    backToTopLabel: "ወደ ላይ ተመለስ",
  },
  sideMarginScrollLabel: "ይሸብልሉ",
};
