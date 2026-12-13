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
  englishCaption: string;
  location: string;
  layout: GalleryLayoutVariant;
  aspect: "aspect-[4/5]" | "aspect-[3/4]" | "aspect-[4/3]";
  objectPosition?: string;
}

export interface CoupleProfile {
  roleAmharic: string;
  roleEnglish: string;
  nameAmharic: string;
  nameEnglish: string;
  bio?: string;
  image: string;
  imageAlt: string;
  /** Useful when framing a couple portrait on one partner; set to "50% 20%" for solo portraits */
  objectPosition: string;
}

export interface WeddingConfig {
  couple: {
    amharicTitle: string;
    englishTitle: string;
    monogramAmharic: string;
    monogramLatin: string;
    profiles: [CoupleProfile, CoupleProfile];
  };
  hero: {
    eyebrowAmharic: string;
    eyebrowEnglish: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    scrollPromptAmharic: string;
    scrollPromptEnglish: string;
  };
  blessing: {
    sectionLabelAmharic: string;
    sectionLabelEnglish: string;
    amharicLines: string[];
    englishLines: string[];
    attribution: string;
  };
  gallery: {
    sectionLabelAmharic: string;
    sectionLabelEnglish: string;
    headingAmharic: string;
    headingEnglish: string;
    items: GalleryItem[];
  };
  details: {
    sectionLabelAmharic: string;
    sectionLabelEnglish: string;
    headingAmharic: string;
    headingEnglish: string;
    gregorianDate: string;
    ethiopianDate: string;
    time: string;
    venueName: string;
    venueAddress?: string;
    mapsUrl?: string;
    dressNoteAmharic: string;
    dressNoteEnglish: string;
  };
  outro: {
    image: string;
    imageAlt: string;
    amharicThanks: string;
    englishThanks: string;
    signature: string;
    backToTopLabel: string;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    amharicTitle: "ራሄል እና ታሪክ",
    englishTitle: "Rahel & Tarik",
    monogramAmharic: "ራ • ታ",
    monogramLatin: "R & T",
    profiles: [
      {
        roleAmharic: "ሙሽሪት",
        roleEnglish: "The Bride",
        nameAmharic: "ራሄል አየለ",
        nameEnglish: "Rahel Ayele",
        image: "/images/couple-modern-portrait.jpg",
        imageAlt: "Portrait of Rahel Ayele in lace bridal gown and traditional headwrap",
        objectPosition: "75% 18%",
      },
      {
        roleAmharic: "ሙሽራው",
        roleEnglish: "The Groom",
        nameAmharic: "ታሪክ ባበይ",
        nameEnglish: "Tarik Babey",
        image: "/images/groom-portrait.jpg",
        imageAlt: "Portrait of Tarik Babey in tailored black tuxedo",
        objectPosition: "38% 22%",
      },
    ],
  },
  hero: {
    eyebrowAmharic: "መልካም ጋብቻ • ሰርጋችን",
    eyebrowEnglish: "Together in Covenant",
    subtitle: "Jidha • Thursday, January 14, 2027",
    image: "/images/hero-kabba.jpg",
    imageAlt:
      "Tarik and Rahel in traditional Ethiopian Kabba and Habesha Kemis sharing a quiet moment",
    scrollPromptAmharic: "ወደ ታች ይሸብልሉ",
    scrollPromptEnglish: "Scroll to begin",
  },
  blessing: {
    sectionLabelAmharic: "በረከት",
    sectionLabelEnglish: "A Blessing",
    amharicLines: [
      "«ሁለቱም አንድ ሥጋ ይሆናሉ»",
      "በሚመጣው የሰርጋችን ቀን በደስታችን",
      "ተካፋይ እንድትሆኑ በአክብሮት እንጋብዛለን፤"
    ],
    englishLines: [
      "“And the two shall become one.”",
      "As we look ahead to the day we unite in covenant,",
      "we warmly invite you to join us in prayer, joy, and celebration.",
    ],
    attribution: "እንኳን በሰላም አደረሰን • With Love & Anticipation",
  },
  gallery: {
    sectionLabelAmharic: "የፍቅር ጉዞ",
    sectionLabelEnglish: "The Journey",
    headingAmharic: "የፍቅር ትዝታዎች",
    headingEnglish: "Moments & Heritage",
    items: [
      {
        id: "moment-kabba-portrait",
        src: "/images/couple-kabba-portrait.jpg",
        alt: "Rahel and Tarik in traditional gold-embroidered Kabba and Habesha Kemis",
        amharicCaption: "በባህልና በክብር",
        englishCaption: "Woven in Gold & Heritage",
        location: "Traditional Kabba Portrait",
        layout: "full",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
      {
        id: "moment-modern-portrait",
        src: "/images/couple-modern-portrait.jpg",
        alt: "Rahel and Tarik in classic white gown and dark tailored suit",
        amharicCaption: "ጸጥታ የሰፈነበት ፍቅር",
        englishCaption: "Stillness Before Forever",
        location: "Editorial Studio",
        layout: "stagger-left",
        aspect: "aspect-[3/4]",
        objectPosition: "50% 18%",
      },
      {
        id: "moment-kabba-candid",
        src: "/images/couple-kabba-candid.jpg",
        alt: "Candid smiling mirror portrait in traditional Habesha wedding attire",
        amharicCaption: "የደስታ ፈገግታ",
        englishCaption: "Unscripted Joy",
        location: "Behind the Scenes",
        layout: "stagger-right",
        aspect: "aspect-[3/4]",
        objectPosition: "50% 22%",
      },
      {
        id: "moment-outro-kiss",
        src: "/images/outro-modern-kiss.jpg",
        alt: "Tarik kissing Rahel's forehead in white wedding attire",
        amharicCaption: "ቃል ኪዳን",
        englishCaption: "A Quiet Promise",
        location: "Bridal Suite",
        layout: "cinema",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
      {
        id: "moment-modern-candid",
        src: "/images/couple-modern-candid.jpg",
        alt: "Smiling mirror selfie in white wedding gown and tuxedo",
        amharicCaption: "ለዘላለም አብረን",
        englishCaption: "Always Side by Side",
        location: "Celebration Morning",
        layout: "stagger-left",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
      {
        id: "moment-hero-kabba",
        src: "/images/hero-kabba.jpg",
        alt: "Intimate profile portrait in traditional Ethiopian Kabba and Kemis",
        amharicCaption: "የልብ ሰላም",
        englishCaption: "Peace in Your Presence",
        location: "Ceremonial Portraits",
        layout: "stagger-right",
        aspect: "aspect-[4/5]",
        objectPosition: "50% 20%",
      },
    ],
  },
  details: {
    sectionLabelAmharic: "የሰርጉ ቀን",
    sectionLabelEnglish: "The Wedding Day",
    headingAmharic: "ሰርጋችን",
    headingEnglish: "Essential Details",
    gregorianDate: "Thursday, January 14, 2027",
    ethiopianDate: "ሀሙስ ጥር 6 ቀን 2019 ዓ.ም",
    time: "ለሊት ስድስት ሰዓት (12:00 AM)",
    venueName: "Jidha",
    venueAddress: "ጅዳ",
    dressNoteAmharic: "የባህል ወይም የክብር ልብስ",
    dressNoteEnglish: "Habesha Traditional or Formal Attire",
  },
  outro: {
    image: "/images/outro-modern-kiss.jpg",
    imageAlt: "Rahel and Tarik sharing a tender forehead kiss",
    amharicThanks: "ከልብ እናመሰግናለን",
    englishThanks: "With all our hearts, thank you.",
    signature: "ራሄል እና ታሪክ • Rahel & Tarik",
    backToTopLabel: "Back to Top",
  },
};
