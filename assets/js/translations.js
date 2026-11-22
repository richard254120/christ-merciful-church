/**
 * Christ Merciful Church (CMC) - English & Kiswahili Translation Dictionary
 */

const translations = {
  en: {
    // Top Bar & Nav
    mainChurchLocation: "Main Church: Migori County, Muhuru Bay – Kastam",
    subBranchesLabel: "Sub-Branches: Winjo & Kikongo",
    centralPhone: "Central Line: +254 700 000 000",
    navHome: "Home",
    navAbout: "About Us",
    navBranches: "Our Branches",
    navSermons: "Sermons & Media",
    navGiving: "Giving (M-Pesa)",
    navContact: "Contact",
    navGallery: "Gallery",
    navAnnouncements: "Announcements",
    planVisitBtn: "Plan Your Visit",
    prayerRequestBtn: "Prayer Request",

    // Hero
    heroBadge: "Sanctuary of Divine Mercy & Unconditional Grace",
    heroTitle: "CHRIST MERCIFUL CHURCH",
    heroDesc: "A Bible-believing, Spirit-led family of believers rooted in God’s unfailing compassion. Presided by Bishop Ken Oguda Rugara at Muhuru Bay – Kastam (HQ), with vibrant branches in Winjo (Pastor Daniel Ochiel) and Kikongo (Pastor David Odoyo).",
    heroBtnExplore: "Explore Our Sanctuaries",
    heroNextService: "Next Worship Service",
    heroSundaySchool: "Sunday Intercession & School:",
    heroMainCelebration: "Main Celebration Worship:",
    heroGiveBtn: "Give Tithe & Offering (M-Pesa)",

    // Announcements
    announcementsBadge: "Church Bulletin & Notice Board",
    announcementsTitle: "Latest Church Announcements",
    announcementsDesc: "Stay updated on upcoming conferences, leader love offerings, and weekly fellowships.",
    confBadge: "Upcoming Conference",
    confTitle: "Annual December Revival Conference (8th – 13th Dec)",
    confDesc: "Held twice a year (August & December). Our grand December Conference will be hosted at Headquarters (Muhuru Bay – Kastam) from Tuesday 8th December to Sunday 13th December.",
    loveOfferingBadge: "Monthly Pastoral Honorarium",
    loveOfferingTitle: "Monthly Love Offering for Church Top Leaders",
    loveOfferingDesc: "In accordance with 1 Timothy 5:17, every month the church honors our spiritual shepherd Bishop Ken Oguda Rugara and pastoral leaders with a sacrificial love offering.",
    homePrayerBadge: "Weekly Fellowship",
    homePrayerTitle: "Weekday Home Fellowship Prayers (1:00 PM – 5:00 PM)",
    homePrayerDesc: "Held once a week in a church member's home from 1:00 PM to 5:00 PM. Fervent prayer for families, businesses, and personal breakthroughs.",

    // Leaders
    leadershipBadge: "Spiritual Shepherds & Church Council",
    leadershipTitle: "Our Church Leadership",
    leadershipDesc: "Meet our presiding Bishop, resident branch pastors, and the dedicated church council serving God's flock.",
    bishopTitle: "Presiding Bishop & Apostolic Overseer",
    pastorWinjoTitle: "Resident Pastor – Winjo Branch",
    pastorKikongoTitle: "Resident Pastor – Kikongo Branch",

    // Branch Hub
    branchHubBadge: "Interactive Sanctuary Explorer",
    branchHubTitle: "Our Three Church Sanctuaries",
    branchHubDesc: "Select a branch below to view resident pastors, schedules, directions, and direct contacts.",

    // Gallery
    galleryBadge: "Visual Testimony",
    galleryTitle: "Church Photo Gallery",
    galleryDesc: "Moments of worship, baptisms, conferences, and community mercy across Muhuru Bay Kastam, Winjo, and Kikongo.",
    galleryFilterAll: "All Photos",
    galleryFilterHQ: "Muhuru Bay (HQ)",
    galleryFilterWinjo: "Winjo Branch",
    galleryFilterKikongo: "Kikongo Branch",
    galleryFilterYouth: "Youth & Choir",
    galleryFilterConf: "Conferences",

    // Youth
    youthBadge: "Generation for Christ",
    youthTitle: "Youth Services & Ministries",
    youthDesc: "Vibrant Saturday & Sunday youth gatherings empowering young people through worship, leadership, and talent development.",

    // Giving
    givingBadge: "Biblical Stewardship & Giving",
    givingTitle: "Digital Giving & Tithes (M-Pesa)",
    givingDesc: "Give conveniently via Safaricom M-Pesa. Support church operations, building projects, and leadership love offerings.",

    // Prayer Wall
    prayerWallBadge: "The Power of Intercession",
    prayerWallTitle: "Community Prayer Wall",
    prayerWallDesc: "Join hands in prayer with brethren across all branches. Submit your requests confidentially."
  },

  sw: {
    // Top Bar & Nav
    mainChurchLocation: "Kanisa Kuu: Kaunti ya Migori, Muhuru Bay – Kastam",
    subBranchesLabel: "Matawi: Winjo na Kikongo",
    centralPhone: "Simu ya Ofisi Kuu: +254 700 000 000",
    navHome: "Mwanzo",
    navAbout: "Kuhusu Sisi",
    navBranches: "Matawi Yetu",
    navSermons: "Mahubiri & Vyombo",
    navGiving: "Kutoa (M-Pesa)",
    navContact: "Mawasiliano",
    navGallery: "Picha & Matukio",
    navAnnouncements: "Matangazo",
    planVisitBtn: "Panga Ziara Yako",
    prayerRequestBtn: "Ombi la Maombi",

    // Hero
    heroBadge: "Madhabahu ya Rehema za Mungu na Neema Isiyo na Mwisho",
    heroTitle: "CHRIST MERCIFUL CHURCH",
    heroDesc: "Familia ya waumini inayoongozwa na Neno la Mungu na Roho Mtakatifu. Inaongozwa na Askofu Mkuu Ken Oguda Rugara huko Muhuru Bay – Kastam (Kuu), pamoja na matawi ya Winjo (Mchungaji Daniel Ochiel) na Kikongo (Mchungaji David Odoyo).",
    heroBtnExplore: "Gundua Madhabahu Yetu",
    heroNextService: "Ibada Inayofuata ya Jumapili",
    heroSundaySchool: "Maombi & Shule ya Jumapili:",
    heroMainCelebration: "Ibada Kuu ya Kusifu & Kuabudu:",
    heroGiveBtn: "Toa Fungu la Kumi & Sadaka (M-Pesa)",

    // Announcements
    announcementsBadge: "Ubao wa Matangazo ya Kanisa",
    announcementsTitle: "Matangazo ya Hivi Karibuni",
    announcementsDesc: "Pata taarifa za makongamano yajayo, sadaka ya upendo kwa viongozi, na ibada za nyumba kwa nyumba.",
    confBadge: "Kongamano Lijalo",
    confTitle: "Kongamano Kubwa la Mwaka la Desemba (Tarehe 8 – 13 Desemba)",
    confDesc: "Hufanyika mara mbili kwa mwaka (Agosti na Desemba). Kongamano letu kuu la Desemba litafanyika Makao Makuu (Muhuru Bay – Kastam) kuanzia Jumanne tarehe 8 Desemba hadi Jumapili tarehe 13 Desemba.",
    loveOfferingBadge: "Sadaka ya Heshima kwa Viongozi",
    loveOfferingTitle: "Sadaka ya Upendo ya Kila Mwezi kwa Viongozi Wakuu",
    loveOfferingDesc: "Kwa mujibu wa 1 Timotheo 5:17, kila mwezi kanisa linamheshimu mchungaji wetu mkuu Askofu Ken Oguda Rugara na wachungaji wetu kwa sadaka maalum ya upendo.",
    homePrayerBadge: "Ushirika wa Nyumbani",
    homePrayerTitle: "Maombi ya Nyumba kwa Nyumba (Saa 7:00 Mchana – Saa 11:00 Jioni)",
    homePrayerDesc: "Hufanyika mara moja kwa wiki katika nyumba ya mshirika kuanzia saa 7:00 mchana hadi saa 11:00 jioni. Maombi ya nguvu kwa ajili ya familia na biashara.",

    // Leaders
    leadershipBadge: "Wachungaji & Baraza la Kanisa",
    leadershipTitle: "Uongozi wa Kanisa Letu",
    leadershipDesc: "Fahamu Askofu wetu Mkuu, wachungaji wa matawi, na baraza linalosimamia kazi ya Mungu.",
    bishopTitle: "Askofu Mkuu na Kiongozi wa Kanisa",
    pastorWinjoTitle: "Mchungaji wa Tawi – Winjo",
    pastorKikongoTitle: "Mchungaji wa Tawi – Kikongo",

    // Branch Hub
    branchHubBadge: "Matawi ya Kanisa",
    branchHubTitle: "Madhabahu Yetu Matatu",
    branchHubDesc: "Bofya tawi hapa chini kuona wachungaji, ratiba za ibada, maelekezo ya kufika, na namba za simu.",

    // Gallery
    galleryBadge: "Ushuhuda wa Picha",
    galleryTitle: "Matukio na Picha za Kanisa",
    galleryDesc: "Ibada za kusifu, ubatizo, makongamano, na huduma za kusaidia jamii Muhuru Bay, Winjo, na Kikongo.",
    galleryFilterAll: "Picha Zote",
    galleryFilterHQ: "Muhuru Bay (Kuu)",
    galleryFilterWinjo: "Tawi la Winjo",
    galleryFilterKikongo: "Tawi la Kikongo",
    galleryFilterYouth: "Vijana & Kwaya",
    galleryFilterConf: "Makongamano",

    // Youth
    youthBadge: "Kizazi cha Kristo",
    youthTitle: "Ibada na Huduma za Vijana",
    youthDesc: "Mikutano motomoto ya vijana kila Jumamosi na Jumapili kuwawezesha kiroho, kiuongozi na kukuza vipaji.",

    // Giving
    givingBadge: "Uwakili wa Kibiblia",
    givingTitle: "Kutoa Kidijitali kwa M-Pesa",
    givingDesc: "Toa fungu la kumi, sadaka, na sadaka ya upendo kwa viongozi wakuu kupitia Safaricom M-Pesa kwa urahisi.",

    // Prayer Wall
    prayerWallBadge: "Nguvu ya Maombi",
    prayerWallTitle: "Ubao wa Maombi ya Jamii",
    prayerWallDesc: "Ungana na waumini wengine katika maombi. Tuma ombi lako la siri nasi tutaliombea."
  }
};

