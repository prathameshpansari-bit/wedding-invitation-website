export type Language = 'en' | 'hi' | 'mr';

export interface EventTranslation {
  name: string;
  tagline: string;
  description: string;
}

export interface TranslationBundle {
  meta: {
    languageName: string;
    shortLabel: string;
  };
  nav: {
    home: string;
    invitation: string;
    couple: string;
    story: string;
    countdown: string;
    events: string;
    gallery: string;
    venue: string;
    musicAccess: string;
    openMenu: string;
    closeMenu: string;
  };
  welcome: {
    invitationLabel: string;
    togetherWithFamilies: string;
    requestPleasure: string;
    openButton: string;
    viewCoverAgain: string;
  };
  hero: {
    eyebrow: string;
    subtitle: string;
    exploreEvents: string;
    uploadHint: string;
  };
  invitation: {
    heading: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
  };
  couple: {
    sectionTitle: string;
    sectionSubtitle: string;
    theBride: string;
    theGroom: string;
    daughterOf: string;
    sonOf: string;
    uploadBride: string;
    uploadGroom: string;
    replacePhoto: string;
    placeholderNote: string;
  };
  story: {
    sectionTitle: string;
    sectionSubtitle: string;
    chapter1Title: string;
    chapter1Text: string;
    chapter2Title: string;
    chapter2Text: string;
    chapter3Title: string;
    chapter3Text: string;
  };
  countdown: {
    sectionLabel: string;
    heading: string;
    subtitle: string;
    istNote: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    celebrationMessage: string;
    celebrationSubtext: string;
  };
  events: {
    sectionTitle: string;
    sectionSubtitle: string;
    timeLabel: string;
    venueLabel: string;
    featuredLabel: string;
    items: Record<'ganesh' | 'mehendi' | 'sangeet' | 'haldi' | 'vivah', EventTranslation>;
  };
  gallery: {
    sectionTitle: string;
    sectionSubtitle: string;
    managePhotos: string;
    emptyText: string;
    clickToEnlarge: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    photoCounter: string;
  };
  venue: {
    sectionLabel: string;
    heading: string;
    dateLabel: string;
    addressLabel: string;
    getDirections: string;
    illustrationCaption: string;
  };
  music: {
    play: string;
    pause: string;
    playing: string;
    paused: string;
    noTrack: string;
    uploadSong: string;
    volume: string;
    clickToPlayHint: string;
  };
  studio: {
    title: string;
    subtitle: string;
    storageNotice: string;
    openStudio: string;
    close: string;
    coverPhotoLabel: string;
    coupleHeroLabel: string;
    bridePortraitLabel: string;
    groomPortraitLabel: string;
    gallerySectionLabel: string;
    musicSectionLabel: string;
    uploadButton: string;
    replaceButton: string;
    removeButton: string;
    addGalleryButton: string;
    uploadSongButton: string;
    previewSong: string;
    stopPreview: string;
    resetDefaults: string;
    uploading: string;
    uploadSuccess: string;
    noPhotoYet: string;
    captionPlaceholder: string;
    coverFrameLabel: string;
    frameBalanced: string;
    frameTop: string;
    frameFull: string;
  };
  footer: {
    withLoveBestWishes: string;
    presenceComplete: string;
    togetherForever: string;
    withLove: string;
    manageMediaLink: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    meta: {
      languageName: 'English',
      shortLabel: 'EN',
    },
    nav: {
      home: 'Home',
      invitation: 'Invitation',
      couple: 'Couple',
      story: 'Our Story',
      countdown: 'Countdown',
      events: 'Events',
      gallery: 'Gallery',
      venue: 'Venue',
      musicAccess: 'Wedding Music',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    welcome: {
      invitationLabel: 'The Wedding Invitation',
      togetherWithFamilies: 'Together with their beloved families',
      requestPleasure: 'Request the pleasure of your company at their wedding celebration.',
      openButton: 'OPEN WEDDING INVITATION',
      viewCoverAgain: 'Cover Card',
    },
    hero: {
      eyebrow: 'Wedding Invitation',
      subtitle: 'Two souls united in grace, tradition, and lifelong devotion.',
      exploreEvents: 'Explore Celebrations',
      uploadHint: 'Update Couple Photo',
    },
    invitation: {
      heading: 'A Celebration of Love & Togetherness',
      p1: 'Two hearts, two families, and one beautiful beginning.',
      p2: 'With the blessings of our elders and the love of our family and friends, we joyfully invite you to celebrate the wedding of Nirmal & Dhariya.',
      p3: 'Your gracious presence and blessings will make our special moments even more memorable.',
      p4: 'We look forward to celebrating this beautiful union with you!',
    },
    couple: {
      sectionTitle: 'The Bride & The Groom',
      sectionSubtitle: 'Blessed by the love and wisdom of both families',
      theBride: 'The Bride',
      theGroom: 'The Groom',
      daughterOf: 'Daughter of',
      sonOf: 'Son of',
      uploadBride: 'Upload Bride Photo',
      uploadGroom: 'Upload Groom Photo',
      replacePhoto: 'Replace Photo',
      placeholderNote: 'Portrait frame ready for photograph',
    },
    story: {
      sectionTitle: 'Our Story',
      sectionSubtitle: 'A sacred bond woven from Amravati to Mehsana',
      chapter1Title: 'Two Families Meet',
      chapter1Text:
        'Rooted in warmth, respect, and timeless family traditions, the Jaware and Patel families came together in joyful harmony to bless this union.',
      chapter2Title: 'Promises Under Starlit Skies',
      chapter2Text:
        'What began with shared smiles and heartfelt conversations soon blossomed into an effortless bond filled with laughter, trust, and mutual admiration.',
      chapter3Title: 'The Sacred Beginning',
      chapter3Text:
        'As auspicious rituals begin with Ganesh Gauri Pujan in Amravati and culminate beneath the wedding mandap in Khandosan, every moment awaits your blessings.',
    },
    countdown: {
      sectionLabel: 'Wedding Countdown',
      heading: 'The Countdown Begins!',
      subtitle: 'Every moment brings us closer to celebrating love and togetherness.',
      istNote: '17 January 2027 · 10:00 PM IST',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      celebrationMessage: 'Shubh Vivah Has Begun!',
      celebrationSubtext: 'May Nirmal & Dhariya be blessed with eternal joy, harmony, and love.',
    },
    events: {
      sectionTitle: 'Wedding Events',
      sectionSubtitle: 'Five cherished rituals uniting our families in celebration',
      timeLabel: 'Time',
      venueLabel: 'Venue',
      featuredLabel: 'The Sacred Union',
      items: {
        ganesh: {
          name: 'Ganesh Gauri Pujan',
          tagline: 'Auspicious Invocation & Sacred Blessings',
          description:
            'Beginning our wedding festivities by seeking the divine grace of Lord Ganesha and Goddess Gauri amidst fragrant marigold garlands and devotional hymns.',
        },
        mehendi: {
          name: 'Mehendi',
          tagline: 'Henna Artistry, Music & Joyful Laughter',
          description:
            'An evening painted in lush henna hues and pastel blooms as intricate mehendi motifs adorn the bride’s hands amidst folk songs and warm togetherness.',
        },
        sangeet: {
          name: 'Sangeet',
          tagline: 'Rhythm, Melodies & Evening Revelry',
          description:
            'Under shimmering festive lights, both families gather to celebrate with soulful music, joyous dances, and unforgettable memories before the wedding day.',
        },
        haldi: {
          name: 'Haldi',
          tagline: 'Sacred Turmeric Glow & Marigold Showers',
          description:
            'Bathed in auspicious golden turmeric paste, fresh marigold petals, and loving blessings for radiance, purity, and prosperity.',
        },
        vivah: {
          name: 'Shubh Vivah',
          tagline: 'The Sacred Wedding Ceremony & Saptapadi',
          description:
            'Beneath the ornate floral mandap, amidst sacred Vedic chants and the ringing of temple bells, Nirmal and Dhariya take seven vows for eternity.',
        },
      },
    },
    gallery: {
      sectionTitle: 'Photo Gallery',
      sectionSubtitle: 'Our Moments — cherished glimpses of Nirmal & Dhariya together',
      managePhotos: 'Manage Photos & Music',
      emptyText: 'No gallery photographs added yet. Use Manage Photos & Music to upload.',
      clickToEnlarge: 'View full photo',
      closeLightbox: 'Close viewer',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photoCounter: 'of',
    },
    venue: {
      sectionLabel: 'Wedding Venue',
      heading: 'Join Us for the Celebration',
      dateLabel: 'Wedding Date',
      addressLabel: 'Venue Address',
      getDirections: 'Get Directions',
      illustrationCaption: 'Royal celebration pavilion awaiting your arrival',
    },
    music: {
      play: 'Play Music',
      pause: 'Pause Music',
      playing: 'Playing',
      paused: 'Paused',
      noTrack: 'No song uploaded',
      uploadSong: 'Upload MP3',
      volume: 'Volume',
      clickToPlayHint: 'Click Play to listen',
    },
    studio: {
      title: 'Wedding Media Studio',
      subtitle: 'Upload, replace, or remove photographs and wedding background music.',
      storageNotice: 'Uploads are saved directly on the server so every wedding guest sees the same photos and hears the same song.',
      openStudio: 'Manage Photos & Music',
      close: 'Done',
      coverPhotoLabel: 'Opening Welcome Photo',
      coupleHeroLabel: 'Main Couple Showcase Photo',
      bridePortraitLabel: 'Bride Portrait (Nirmal)',
      groomPortraitLabel: 'Groom Portrait (Dhariya)',
      gallerySectionLabel: 'Our Moments Gallery',
      musicSectionLabel: 'Background Wedding Music (MP3)',
      uploadButton: 'Upload Photo',
      replaceButton: 'Replace',
      removeButton: 'Remove',
      addGalleryButton: 'Add Gallery Photos',
      uploadSongButton: 'Upload / Replace MP3',
      previewSong: 'Preview Song',
      stopPreview: 'Stop Preview',
      resetDefaults: 'Restore Original Media',
      uploading: 'Uploading...',
      uploadSuccess: 'Saved for all guests',
      noPhotoYet: 'Using elegant placeholder',
      captionPlaceholder: 'Photo caption (optional)',
      coverFrameLabel: 'Cover Photo Framing',
      frameBalanced: 'Balanced Arch',
      frameTop: 'Top Focus',
      frameFull: 'Full Photo',
    },
    footer: {
      withLoveBestWishes: 'With Love & Best Wishes',
      presenceComplete: 'Your presence will make our celebration complete.',
      togetherForever: 'Together Forever',
      withLove: 'With Love',
      manageMediaLink: 'Owner Media Studio',
    },
  },
  hi: {
    meta: {
      languageName: 'हिन्दी',
      shortLabel: 'हिं',
    },
    nav: {
      home: 'मुख्य पृष्ठ',
      invitation: 'निमंत्रण',
      couple: 'वर-वधू',
      story: 'हमारी कहानी',
      countdown: 'काउंटडाउन',
      events: 'समारोह',
      gallery: 'तस्वीरें',
      venue: 'विवाह स्थल',
      musicAccess: 'विवाह संगीत',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    welcome: {
      invitationLabel: 'विवाह निमंत्रण',
      togetherWithFamilies: 'दोनों परिवारों के स्नेह के साथ',
      requestPleasure: 'आपको अपने शुभ विवाह समारोह में पधारने के लिए सादर आमंत्रित करते हैं।',
      openButton: 'विवाह निमंत्रण खोलें',
      viewCoverAgain: 'निमंत्रण पत्र देखें',
    },
    hero: {
      eyebrow: 'विवाह निमंत्रण',
      subtitle: 'स्नेह, संस्कार और आजीवन साथ के पावन बंधन का उत्सव।',
      exploreEvents: 'समारोह देखें',
      uploadHint: 'युगल तस्वीर बदलें',
    },
    invitation: {
      heading: 'प्रेम और मिलन का पावन उत्सव',
      p1: 'दो हृदय, दो परिवार और एक सुंदर नई शुरुआत।',
      p2: 'हमारे बड़ों के आशीर्वाद तथा परिवार और मित्रों के अपार स्नेह के साथ, हम आपको Nirmal और Dhariya के शुभ विवाह में सम्मिलित होने के लिए सहर्ष आमंत्रित करते हैं।',
      p3: 'आपकी स्नेहपूर्ण उपस्थिति और आशीर्वाद हमारे इन विशेष क्षणों को और भी अविस्मरणीय बना देंगे।',
      p4: 'हम आपके साथ इस पावन मिलन का उत्सव मनाने की प्रतीक्षा कर रहे हैं!',
    },
    couple: {
      sectionTitle: 'दुल्हन और दूल्हा',
      sectionSubtitle: 'दोनों परिवारों के संस्कारों और स्नेह से सुशोभित',
      theBride: 'दुल्हन',
      theGroom: 'दूल्हा',
      daughterOf: 'सुपुत्री',
      sonOf: 'सुपुत्र',
      uploadBride: 'दुल्हन की तस्वीर अपलोड करें',
      uploadGroom: 'दूल्हे की तस्वीर अपलोड करें',
      replacePhoto: 'तस्वीर बदलें',
      placeholderNote: 'सुंदर पोर्ट्रेट के लिए स्थान तैयार है',
    },
    story: {
      sectionTitle: 'हमारी कहानी',
      sectionSubtitle: 'अमरावती से मेहसाणा तक जुड़ा स्नेह का पावन बंधन',
      chapter1Title: 'दो परिवारों का मिलन',
      chapter1Text:
        'आत्मीयता, सम्मान और पारंपरिक मूल्यों की नींव पर जवारे और पटेल परिवारों ने इस शुभ बंधन को हृदय से आशीर्वाद दिया।',
      chapter2Title: 'तारों भरी शाम के वादे',
      chapter2Text:
        'सौम्य मुस्कान और मधुर संवाद से शुरू हुआ यह परिचय धीरे-धीरे विश्वास, सम्मान और आजीवन साथ के सुंदर वचन में बदल गया।',
      chapter3Title: 'मंगलमय शुभारंभ',
      chapter3Text:
        'अमरावती में गणेश गौरी पूजन से आरंभ होकर खांडोसन के भव्य विवाह मंडप तक हर अनुष्ठान आपके आशीर्वाद की प्रतीक्षा में है।',
    },
    countdown: {
      sectionLabel: 'विवाह की उलटी गिनती',
      heading: 'शुभ घड़ी की उलटी गिनती शुरू!',
      subtitle: 'हर बीतता क्षण हमें प्रेम और मिलन के इस उत्सव के और करीब ला रहा है।',
      istNote: '17 January 2027 · 10:00 PM IST',
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      celebrationMessage: 'शुभ विवाह का पावन समय आ गया है!',
      celebrationSubtext: 'Nirmal और Dhariya का जीवन सदैव सुख, शांति और प्रेम से आलोकित रहे।',
    },
    events: {
      sectionTitle: 'विवाह समारोह',
      sectionSubtitle: 'दो परिवारों को एक सूत्र में पिरोने वाले पाँच मांगलिक उत्सव',
      timeLabel: 'समय',
      venueLabel: 'स्थान',
      featuredLabel: 'पावन परिणय',
      items: {
        ganesh: {
          name: 'गणेश गौरी पूजन',
          tagline: 'मांगलिक शुभारंभ और देव आशीर्वाद',
          description:
            'गेंदे के पुष्पों और मंगल मंत्रों के बीच भगवान गणेश और माता गौरी की आराधना के साथ विवाह उत्सव का पावन शुभारंभ।',
        },
        mehendi: {
          name: 'मेहंदी',
          tagline: 'सुहाग के रंग, लोकगीत और उल्लास',
          description:
            'मेहंदी की हरी भरी छटा, पारंपरिक गीतों और अपनों की मुस्कान के बीच दुल्हन के हाथों पर रचते प्रेम के सुंदर रूप।',
        },
        sangeet: {
          name: 'संगीत समारोह',
          tagline: 'मधुर स्वर, नृत्य और सजीली शाम',
          description:
            'झिलमिलाती रोशनी के बीच दोनों परिवारों के स्नेह, नृत्य और मधुर संगीत से सजी एक अविस्मरणीय संध्या।',
        },
        haldi: {
          name: 'हल्दी',
          tagline: 'शुभ हल्दी का उजाला और पुष्प वर्षा',
          description:
            'पावन हल्दी के स्वर्णिम रंग, गेंदे की पंखुड़ियों और अपनों के आशीर्वाद से दमकता मंगलमय प्रातःकाल।',
        },
        vivah: {
          name: 'शुभ विवाह',
          tagline: 'पावन परिणय सूत्र और सप्तपदी',
          description:
            'पुष्पों से सजे भव्य मंडप में वैदिक मंत्रोच्चार और मंगल ध्वनि के बीच Nirmal और Dhariya सात जन्मों के पवित्र बंधन में बंधेंगे।',
        },
      },
    },
    gallery: {
      sectionTitle: 'तस्वीरों की झलक',
      sectionSubtitle: 'हमारे अनमोल पल — Nirmal और Dhariya की स्नेहभरी यादें',
      managePhotos: 'तस्वीरें और संगीत संभालें',
      emptyText: 'अभी कोई तस्वीर नहीं जोड़ी गई है। अपलोड करने के लिए प्रबंधक खोलें।',
      clickToEnlarge: 'बड़ी तस्वीर देखें',
      closeLightbox: 'बंद करें',
      previousPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
      photoCounter: 'में से',
    },
    venue: {
      sectionLabel: 'विवाह स्थल',
      heading: 'इस पावन उत्सव में अवश्य पधारें',
      dateLabel: 'विवाह दिनांक',
      addressLabel: 'समारोह स्थल',
      getDirections: 'रास्ता देखें',
      illustrationCaption: 'आपके स्वागत के लिए सुसज्जित भव्य विवाह मंडप',
    },
    music: {
      play: 'संगीत चलाएं',
      pause: 'संगीत रोकें',
      playing: 'चल रहा है',
      paused: 'रुका हुआ',
      noTrack: 'कोई गीत अपलोड नहीं है',
      uploadSong: 'MP3 अपलोड करें',
      volume: 'आवाज़',
      clickToPlayHint: 'सुनने के लिए Play दबाएं',
    },
    studio: {
      title: 'विवाह मीडिया स्टूडियो',
      subtitle: 'तस्वीरें और विवाह संगीत (MP3) अपलोड करें, बदलें या हटाएं।',
      storageNotice: 'अपलोड की गई तस्वीरें और गीत सर्वर पर सुरक्षित रहते हैं ताकि सभी अतिथि इन्हें देख और सुन सकें।',
      openStudio: 'तस्वीरें और संगीत संभालें',
      close: 'पूर्ण',
      coverPhotoLabel: 'मुख्य स्वागत तस्वीर',
      coupleHeroLabel: 'मुख्य युगल तस्वीर',
      bridePortraitLabel: 'दुल्हन की तस्वीर (Nirmal)',
      groomPortraitLabel: 'दूल्हे की तस्वीर (Dhariya)',
      gallerySectionLabel: 'हमारी यादों की गैलरी',
      musicSectionLabel: 'पृष्ठभूमि विवाह संगीत (MP3)',
      uploadButton: 'तस्वीर अपलोड करें',
      replaceButton: 'बदलें',
      removeButton: 'हटाएं',
      addGalleryButton: 'गैलरी में तस्वीरें जोड़ें',
      uploadSongButton: 'MP3 अपलोड / बदलें',
      previewSong: 'गीत सुनें',
      stopPreview: 'रोकें',
      resetDefaults: 'मूल मीडिया वापस लाएं',
      uploading: 'अपलोड हो रहा है...',
      uploadSuccess: 'सभी अतिथियों के लिए सहेजा गया',
      noPhotoYet: 'सुंदर पारंपरिक फ़्रेम सक्रिय है',
      captionPlaceholder: 'तस्वीर का शीर्षक (वैकल्पिक)',
      coverFrameLabel: 'कवर फ़ोटो फ़्रेमिंग',
      frameBalanced: 'संतुलित फ़्रेम',
      frameTop: 'ऊपरी फ़ोकस',
      frameFull: 'पूरी तस्वीर',
    },
    footer: {
      withLoveBestWishes: 'स्नेह सहित और शुभकामनाएँ',
      presenceComplete: 'आपकी उपस्थिति हमारे इस उत्सव को पूर्ण करेगी।',
      togetherForever: 'सदैव साथ',
      withLove: 'स्नेह सहित',
      manageMediaLink: 'मीडिया स्टूडियो',
    },
  },
  mr: {
    meta: {
      languageName: 'मराठी',
      shortLabel: 'मर',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      invitation: 'निमंत्रण',
      couple: 'वधू-वर',
      story: 'आमची गोष्ट',
      countdown: 'काउंटडाउन',
      events: 'सोहळे',
      gallery: 'छायाचित्रे',
      venue: 'विवाह स्थळ',
      musicAccess: 'मंगलाष्टक संगीत',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
    },
    welcome: {
      invitationLabel: 'विवाह निमंत्रण',
      togetherWithFamilies: 'दोन्ही कुटुंबांच्या स्नेहपूर्वक संमतीने',
      requestPleasure: 'आपल्या स्नेहपूर्ण उपस्थितीची व आशीर्वादाची सादर विनंती करतात.',
      openButton: 'विवाह निमंत्रण उघडा',
      viewCoverAgain: 'मुख्य निमंत्रण पत्रिका',
    },
    hero: {
      eyebrow: 'विवाह निमंत्रण',
      subtitle: 'प्रेम, परंपरा आणि आजीवन सहजीवनाचा मंगलमय सोहळा.',
      exploreEvents: 'सोहळ्यांचे वेळापत्रक',
      uploadHint: 'जोडीचे छायाचित्र बदला',
    },
    invitation: {
      heading: 'प्रेम आणि स्नेहमीलनाचा मंगल सोहळा',
      p1: 'दोन हृदये, दोन कुटुंबे आणि एका सुंदर सहजीवनाची मंगल सुरुवात.',
      p2: 'वडिलधाऱ्यांच्या आशीर्वादाने आणि आप्तस्वकीय व स्नेह्यांच्या प्रेमाने, आम्ही आपणास Nirmal आणि Dhariya यांच्या शुभविवाह सोहळ्यास सस्नेह निमंत्रित करीत आहोत.',
      p3: 'आपली मंगलमय उपस्थिती आणि शुभाशीर्वाद आमच्या या आनंदाच्या क्षणांना अधिकच अविस्मरणीय करतील.',
      p4: 'या सुंदर मंगल परिणय सोहळ्याचा आनंद आपल्या सोबत साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
    },
    couple: {
      sectionTitle: 'वधू आणि वर',
      sectionSubtitle: 'दोन्ही कुटुंबांच्या संस्कारांचा व प्रेमाचा सुंदर संगम',
      theBride: 'वधू',
      theGroom: 'वर',
      daughterOf: 'सुपुत्री',
      sonOf: 'सुपुत्र',
      uploadBride: 'वधूचे छायाचित्र अपलोड करा',
      uploadGroom: 'वराचे छायाचित्र अपलोड करा',
      replacePhoto: 'छायाचित्र बदला',
      placeholderNote: 'सुंदर छायाचित्रासाठी राजेशाही चौकट सज्ज आहे',
    },
    story: {
      sectionTitle: 'आमची गोष्ट',
      sectionSubtitle: 'अमरावतीपासून मेहसाणापर्यंत जुळलेले प्रेमाचे अतुट बंध',
      chapter1Title: 'दोन कुटुंबांची भेट',
      chapter1Text:
        'आपुलकी, आदर आणि समृद्ध कौटुंबिक परंपरांच्या पायावर जवारे आणि पटेल कुटुंबांनी या मंगल नात्यास मनःपूर्वक आशीर्वाद दिले.',
      chapter2Title: 'चांदण्या रात्रीची गोड वचने',
      chapter2Text:
        'निखळ हास्य आणि मनमोकळ्या संवादातून सुरू झालेला प्रवास पाहता पाहता विश्वास, समजूतदारपणा आणि प्रेमाच्या सुंदर नात्यात बहरला.',
      chapter3Title: 'नव्या प्रवासाची मंगल सुरुवात',
      chapter3Text:
        'अमरावती येथील गणेश गौरी पूजनापासून खांडोसन येथील भव्य विवाह मंडपापर्यंतचा प्रत्येक क्षण आपल्या शुभाशीर्वादाची प्रतीक्षा करत आहे.',
    },
    countdown: {
      sectionLabel: 'विवाहाची उलटी गणना',
      heading: 'मंगल घटिका जवळ येत आहे!',
      subtitle: 'प्रत्येक क्षण आम्हाला प्रेम आणि सहजीवनाच्या या आनंदसोहळ्याच्या अधिक जवळ आणत आहे.',
      istNote: '17 January 2027 · 10:00 PM IST',
      days: 'दिवस',
      hours: 'तास',
      minutes: 'मिनिटे',
      seconds: 'सेकंद',
      celebrationMessage: 'शुभविवाहाची मंगल घटिका समीप आली आहे!',
      celebrationSubtext: 'Nirmal आणि Dhariya यांना सुख, समृद्धी आणि चिरंतन प्रेमाचे शुभाशीर्वाद!',
    },
    events: {
      sectionTitle: 'विवाह सोहळे',
      sectionSubtitle: 'दोन मने आणि दोन कुटुंबांना जोडणारे पाच मंगल सोहळे',
      timeLabel: 'वेळ',
      venueLabel: 'ठिकाण',
      featuredLabel: 'मंगल परिणय',
      items: {
        ganesh: {
          name: 'गणेश गौरी पूजन',
          tagline: 'मंगलमय प्रारंभ आणि दैवी आशीर्वाद',
          description:
            'झेंडूच्या फुलांची आरास आणि मंगल मंत्रोच्चारात श्री गणेश व माता गौरीच्या पूजनाने विवाह सोहळ्याची पवित्र सुरुवात.',
        },
        mehendi: {
          name: 'मेहंदी',
          tagline: 'सुंदर मेंदी, लोकगीते आणि आनंदाची बहार',
          description:
            'हिरव्यागार मेंदीचे नाजूक नक्षीकाम, पारंपरिक गाणी आणि आप्तांच्या स्नेहपूर्ण सहवासाने सजलेली संध्याकाळ.',
        },
        sangeet: {
          name: 'संगीत सोहळा',
          tagline: 'मधुर सूर, नृत्य आणि प्रकाशमय संध्याकाळ',
          description:
            'लखलखत्या दिव्यांच्या प्रकाशात दोन्ही कुटुंबांच्या आनंदी नृत्याने आणि सुमधुर संगीताने रंगणारा अविस्मरणीय सोहळा.',
        },
        haldi: {
          name: 'हळदी',
          tagline: 'सौभाग्याची हळद आणि झेंडूच्या फुलांची उधळण',
          description:
            'मंगल हळदीचा सुवर्ण रंग, ताज्या फुलांचा सुगंध आणि वडीलधाऱ्यांच्या शुभाशीर्वादांनी भारलेली प्रसन्न सकाळ.',
        },
        vivah: {
          name: 'शुभविवाह',
          tagline: 'मंगलाष्टके, सप्तपदी आणि अतुट सहजीवन',
          description:
            'फुलांनी सजलेल्या भव्य विवाह मंडपात मंगलाष्टकांच्या स्वरात आणि सप्तपदीच्या सात पावलांसह Nirmal आणि Dhariya नवजीवनात पदार्पण करतील.',
        },
      },
    },
    gallery: {
      sectionTitle: 'छायाचित्रांची झलक',
      sectionSubtitle: 'आमचे आठवणींचे क्षण — Nirmal आणि Dhariya यांचे स्नेहबंध',
      managePhotos: 'छायाचित्रे व संगीत व्यवस्थापित करा',
      emptyText: 'अद्याप कोणतेही छायाचित्र जोडलेले नाही. अपलोड करण्यासाठी मीडिया स्टुडिओ उघडा.',
      clickToEnlarge: 'मोठे छायाचित्र पहा',
      closeLightbox: 'बंद करा',
      previousPhoto: 'मागील छायाचित्र',
      nextPhoto: 'पुढील छायाचित्र',
      photoCounter: 'पैकी',
    },
    venue: {
      sectionLabel: 'विवाह स्थळ',
      heading: 'या आनंदसोहळ्यास अवश्य उपस्थित राहा',
      dateLabel: 'विवाह दिनांक',
      addressLabel: 'विवाह स्थळ',
      getDirections: 'मार्ग पहा',
      illustrationCaption: 'आपल्या स्वागतासाठी सज्ज भव्य विवाह मंडप',
    },
    music: {
      play: 'संगीत सुरू करा',
      pause: 'संगीत थांबवा',
      playing: 'सुरू आहे',
      paused: 'थांबले आहे',
      noTrack: 'संगीत उपलब्ध नाही',
      uploadSong: 'MP3 अपलोड करा',
      volume: 'आवाज',
      clickToPlayHint: 'ऐकण्यासाठी Play वर क्लिक करा',
    },
    studio: {
      title: 'विवाह मीडिया स्टुडिओ',
      subtitle: 'वधू-वर छायाचित्रे आणि पार्श्वसंगीत (MP3) अपलोड करा, बदला किंवा काढून टाका.',
      storageNotice: 'अपलोड केलेली छायाचित्रे व संगीत सर्व्हरवर जतन केले जातात, जेणेकरून सर्व पाहुण्यांना ते पाहता आणि ऐकता येतील.',
      openStudio: 'छायाचित्रे व संगीत बदला',
      close: 'पूर्ण झाले',
      coverPhotoLabel: 'स्वागत पत्रिका छायाचित्र',
      coupleHeroLabel: 'मुख्य जोडी छायाचित्र',
      bridePortraitLabel: 'वधूचे छायाचित्र (Nirmal)',
      groomPortraitLabel: 'वराचे छायाचित्र (Dhariya)',
      gallerySectionLabel: 'आठवणींचे छायाचित्र दालन',
      musicSectionLabel: 'पार्श्वसंगीत (MP3)',
      uploadButton: 'छायाचित्र अपलोड करा',
      replaceButton: 'बदला',
      removeButton: 'काढून टाका',
      addGalleryButton: 'दालनात छायाचित्रे जोडा',
      uploadSongButton: 'MP3 अपलोड / बदला',
      previewSong: 'संगीत ऐका',
      stopPreview: 'थांबवा',
      resetDefaults: 'मूळ छायाचित्रे व संगीत पुनर्स्थापित करा',
      uploading: 'अपलोड होत आहे...',
      uploadSuccess: 'सर्व पाहुण्यांसाठी जतन केले',
      noPhotoYet: 'सुंदर पारंपरिक चौकट सक्रिय आहे',
      captionPlaceholder: 'छायाचित्राचे शीर्षक (ऐच्छिक)',
      coverFrameLabel: 'कव्हर फोटो फ्रेमिंग',
      frameBalanced: 'संतुलित फ्रेम',
      frameTop: 'वरचा फोकस',
      frameFull: 'पूर्ण छायाचित्र',
    },
    footer: {
      withLoveBestWishes: 'सस्नेह व शुभेच्छांसह',
      presenceComplete: 'आपली मंगलमय उपस्थिती आमच्या या सोहळ्यास परिपूर्ण करेल.',
      togetherForever: 'सदैव एकत्र',
      withLove: 'सस्नेह',
      manageMediaLink: 'मीडिया स्टुडिओ',
    },
  },
};
