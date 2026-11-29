export type BlogspotPost = {
  id: string;
  missionLabel: string;
  title: string;
  dateLabel: string;
  publishedIso: string;
  archiveKey: "2015-05" | "2014-11" | "2014-10";
  archiveLabel: string;
  category: string;
  url: string;
  summary: string;
  fullText: string;
  coverImage: string;
  images: string[];
  isPopular?: boolean;
};

export const BLOGSPOT_SITE_INFO = {
  title: "ក្រុមបេះដូងយុវជន (YHT)",
  englishName: "Youth Heart Team (ITC)",
  taglineKh: "ការបរិច្ចាគរបស់អ្នកផ្តល់ស្នាមញញឹមដល់យើងទាំងអស់គ្នា",
  taglineEn: "Your donations give them billions smile.",
  description:
    "Youth Heart Team is a non-profit team that accepts all donations (clothes, shoes, bags, books, pens, medicines, and funds) and delivers them to children and families in need.",
  blogUrl: "https://youthheartteam.blogspot.com/",
  aboutUrl: "https://youthheartteam.blogspot.com/p/about-us.html",
  contactUrl: "https://youthheartteam.blogspot.com/p/contact.html",
  rssUrl: "http://feeds.feedburner.com/blogspot/QGEsc",
  facebookUrl: "https://www.facebook.com/YouthHeartTeam",
  logoUrl:
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgtONs7HI8g2sQ8s6hVyQTi4UW0idq4SWYtnj4_F9g2_Xbfs-WbIuTUvGc1yDrGPMzwkOK-GnX4m9HrZNQN6IHmkF3Ftd4CQulBmWkxu83Ki56GHFlbdUPdzl8Dba3j8rJquopGCMhzWXc/s1600/Youth+Heart+Team+Logo_03.png",
  phone: "010814529 / 011216191",
  phoneDisplay: "010814529 / 011216191",
  emails: ["soungvichka58@gmail.com", "mengsotheaareak168@gmail.com"],
  aboutSections: [
    {
      heading: "Mission",
      body: "Our mission is to share basic needs from those who have more than enough to the people and children who need them the most.",
    },
    {
      heading: "Overview",
      body: "Youth Heart Team is a non-profit volunteer group founded at the Institute of Technology of Cambodia (ITC), especially students from the Department of Industrial and Mechanical Engineering. We collect clothes, shoes, bags, school supplies, medicines, and financial donations to deliver directly to rural communities.",
    },
    {
      heading: "Khmer Heart Community",
      body: "The old items you no longer need carry meaningful hope for someone else. No matter where we come from, we stand together with one Khmer Heart to support our community.",
    },
  ],
  teamVideos: [
    {
      title: "ចំរៀងប្រចាំក្រុមបេះដូងយុវជន (Our team song)",
      date: "May 6, 2012",
      url: "https://www.facebook.com/YouthHeartTeam/videos/418646311492431/",
    },
    {
      title: "សកម្មភាពក្រុមបេះដូងយុវជន (Team Activities)",
      date: "February 13, 2015",
      url: "https://www.facebook.com/YouthHeartTeam/videos/932972430059814/",
    },
  ],
};

export const BLOGSPOT_ARCHIVE_MONTHS = [
  { key: "all" as const, label: "ទាំងអស់ (All)", count: 11 },
  { key: "2015-05" as const, label: "May 2015", count: 1 },
  { key: "2014-11" as const, label: "November 2014", count: 1 },
  { key: "2014-10" as const, label: "October 2014", count: 9 },
];

export const BLOGSPOT_POSTS: BlogspotPost[] = [
  {
    id: "6179787180925976312",
    missionLabel: "បេសកកម្មទី ១១",
    title: "បេសកម្មលើកទី ១១ កាលពីថ្ងៃទី ១០ ខែ ឧសភា ឆ្នាំ ២០១៥ នៅខេត្តតាកែវ",
    dateLabel: "May 10, 2015",
    publishedIso: "2015-05-10",
    archiveKey: "2015-05",
    archiveLabel: "May 2015",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2015/05/blog-post.html",
    summary:
      "សូមថ្លែងអំណរគុណចំពោះសប្បុរសជនទាំងអស់ ជាពិសេសនិស្សិត និងលោកគ្រូអ្នកគ្រូសាស្ត្រាចារ្យដែលបានចូលរួមបរិច្ចាគក្នុងបេសកកម្មលើកទី ១១ នៅខេត្តតាកែវ។",
    fullText:
      "សូមថ្លែងអំណរគុណចំពោះសប្បុរសជនទាំងអស់ ជាពិសេសនិស្សិត និងលោកគ្រូអ្នកគ្រូសាស្ត្រាចារ្យដែលបានចូលរួមបរិច្ចាគ។ Posted by Youth Heart Team (ក្រុមបេះដូងយុវជន) on Sunday, May 10, 2015.",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgsDX5v_qND30vIzeIfkcyuSE7pdZR2rNieF9U5V4F3XjDXSmdWPtu5TWCd49m3sz3TL8kF9SYSfPPVvWJo__Jf_FgJEA8DIXS4qrG7pk_MrR7pF5yjetNe1zsrve27_LZMfFGlp1UWn0I/s640/11204975_978161155540941_362122361395311063_n+(1).jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgsDX5v_qND30vIzeIfkcyuSE7pdZR2rNieF9U5V4F3XjDXSmdWPtu5TWCd49m3sz3TL8kF9SYSfPPVvWJo__Jf_FgJEA8DIXS4qrG7pk_MrR7pF5yjetNe1zsrve27_LZMfFGlp1UWn0I/s640/11204975_978161155540941_362122361395311063_n+(1).jpg",
    ],
    isPopular: true,
  },
  {
    id: "3785178347695121803",
    missionLabel: "បេសកកម្មទី ១០",
    title:
      "បេសកម្មលើកទី ១០ កាលពីថ្ងៃទី ១៦ ខែ វិច្ឆិកា ឆ្នាំ ២០១៤ នៅខេត្តកំពង់ស្ពឺ",
    dateLabel: "Nov 17, 2014",
    publishedIso: "2014-11-17",
    archiveKey: "2014-11",
    archiveLabel: "November 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/11/mission10.html",
    summary:
      "យើងខ្ញុំសូមថ្លែងអំណរគុណចំពោះអស់លោកអ្នកសបុរសជនទាំងអស់ដែលបរិច្ចាគទាំងសម្ភារៈ និងថវិកា ជាពិសេសក្រុមនិស្សិតតិចណូ និងក្រុមហ៊ុន TEM ដែលតែងតែជួយឧបត្ថម្ភរហូតមក។",
    fullText:
      "យើងខ្ញុំសូមថ្លែងអំណរគុណចំពោះអស់លោកអ្នកសបុរសជនទាំងអស់ដែលបរិច្ចាកទាំងសំភារៈ និងថវិកា ក៏ដូចជាកំលាំងកាយចិត្តក្នុងសកម្មភាពសបុរសធម៌នេះ។ ជាពិសេសក្រុមនិស្សិតតិចណូ និងក្រុមហ៊ុន TEM ដែលតែងតែជួយឧបត្ថមរហូតមក។ សកម្មភាពសបុរសធម៌នេះជាការបង្កើននិងបង្ហាញនូវសាមគ្គីភាពនៃជនជាតិខ្មែរយើងដែលវាជាគន្លឹះក្នុងការចូលរួមចំណែកអភិវឌ្ឍន៍សង្គមដែលជាករនីយកិច្ចរបស់យើងគ្រប់គ្នា។\n\nជាចុងក្រោយ សូមឲ្យលោកអ្នកទទួលបាននូវសេចក្តីសុខចំរើនទាំងផ្លូវកាយនិងផ្លូវចិត្ត ប្រកបកិច្ចការអ្វីសូមឲ្យទទួលបានជោគជ័យ!។\n\nខាងក្រោយនេះជារូបភាពមួយចំនួនបង្ហាញពីសកម្មភាពក្នុងការផ្តល់ជូននូវសំភារៈដែលក្រុមបេះដូងយុវជន ប្រមូលបានជូនដល់ប្រជាពលរដ្ឋ និងសិស្សានុសិស្សក្នុងខេត្តកំពង់ស្ពឺ។ សង្ឃឹមថាអស់លោកអ្នកនឹងចូលរួមជាមួយយើងនូវពេលក្រោយទៀត។",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfySIzlr2yklNbHLf9N7RksFg7e1fPqnUE2qcARvbBKv8hFfbMAHE_1B-eWMr1w3NF0DeOUA7SmCT08KzyrfZM1DcKpTCBqZ4MyqIGlOrPpU1zXdzHJalXRbHd-A-OD39JUigE6gGnP1Y/s640/1.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfySIzlr2yklNbHLf9N7RksFg7e1fPqnUE2qcARvbBKv8hFfbMAHE_1B-eWMr1w3NF0DeOUA7SmCT08KzyrfZM1DcKpTCBqZ4MyqIGlOrPpU1zXdzHJalXRbHd-A-OD39JUigE6gGnP1Y/s640/1.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi08E6veFOkfs18-A9wqO1pj3EmbnHzhi6_uloFFvNw14LQAmYetrYYHvg46RiHPbYVPV1-YiguxpMioP5sY9Wal_MR5gC5ZLLVWDH-OUwCc-81KF3Aomv51tq-ODb1wmT93nBo0UYTkzs/s640/2.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjvwH-ZDxuS5Qo1rvlFbXi0DjXLUnGsIDpuZrZQ3z7OWe-VDKSx3fIMs5IK7_-e8BZkBljBeIWJ8zpbvm9OOEgbeAWHayrqhIQPynHn6xnWRn3CxFIpiYuxeCgOoBhNAxtoLLAFXUoDmLY/s640/3+(2).jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4sjZWmQcmAyTwEds8ZWCtZS4BvMZSncn9SQnbheSwU_iEC-6kZ0SgGBzqAkiHVfuMoQ6zPrzoOdgg0jEVKh9-oIqYdF6nHArjIY_L6RAEfYXYo8moFketbV-mPLCXGgaiYse-LcTiwEA/s640/3.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEib7tGw4IK9_O8BYalVxZB1VLU-qZBmPErz3o3_BMwJEt_A6XspRBDELCNR2FRu5bkODxzV6zrhTWdo8M38GsgPdSD8nNIKL7Udw9JnrPnCnIW3YxYq5gLst-nULGhdXzvMc0l1OIiJYsE/s640/4.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgM2ymBhY_czfzu33o8BJyATHqBSjgP2udAu_10ewUMnRpb1yWPRFZ5rLkDaQt4O-g7D35Im5oMJeEzmbJ2JQ5LUi0vm6kV2ATu5RA8onCnhGxo8576UUye8kBWhJTbsBHc50-_Lz9svK0/s640/5.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjgI2LBjjpRHWCc_3IGfHBr-a2eJS2hEo6fV0HYEjHnKet8EMmouKx972HjgVc4DDLfrfd42RZjw0BbMn5FbbuHkCGQquM7leAx6dk5uJ7vkX-cEakSYp8tRGgYcaM07-CtHwQ8x5nnoQw/s640/6.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNhGLJFkB19dKeGTrWwMWpNpFoRVeT3UqBcxblcvkDRNrCrpxzznsk8_4UdWrdI95haLsIYYniH1pmH4raqNizAWetFX5yn6UK1TmDdVhRWK2dD8F7O7SrPD_cVFIU1iaxIC4z0PXrcp8/s640/7.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjeqPo7XCNiP8J8MvuiQ9qqGXNvCBl9p8AlGQ2eekyT2kal1KKWX-C_L_LWL3D-xGJCTKI4zFCQ5ulxBTr15Tg_fl18tP4F2Um-QZx8n2z0phrc3zhD-kvvpRE9XgeyceNxAM9FDcRVHRs/s640/8.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtKu9leKILRVpsOIOfStE1uBcbQaScewQ8oBziMt7eLl8rzZspw-u7vpE9PJwXrWkmunA15gSYySosOeVQQbl7pj26lKnxIFW2RgmsZ-5X1-DdgjiFnq0aFYZ9KYjGgNh02AUe7Pk6hV8/s640/9.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgEYN5f2IS-Rb0YX0ProMw8ux_INiqB6WiBXIApu79rTU7q-3yJuF2J8pH_rW-jZN3if6NDBvTDPnPkeNqKyuhPjFkVYogkwd0iUk5YzifeZYWisH0IYbK09Zf-5vYT5QP7xOvuX4PMh8U/s640/10.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbkQThTZaUzW1mwqY6khdE_64rzUSPwSuSQPc7ql7VYKjqWw-23gKiQTEBB-XEhT29EeZcr9uSA3EkzciQIEGYSFjFhyElPM6LnPO5tx6E9V_wmsGQlJtfbq-wY6XP3OgJlV5eNfi6rmE/s640/11.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhB4USSvkkSrhBtdE8B3kSjA0t7A0jahTz3lWBlt9RI9mB3z5tP6No51l3O4u7GteCpCK5T1oErRHRxI-1vQTWYPNR7ASNptxjpSX4LDIsG-lBX_wPgvG64eeLMf9who9B-rdyPD_3-mIM/s640/12.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvm1cUzhOvrz6sq2JJF7Z0T8gh-wAi6lFiMVv8yQRwt6KmSQ8ugoMhINV_tWKiHU-JaukxWqYXJFHJRQc5hxjI7tZI-Eeq-1N_bCXm_IZuJ8YCWSQeUy9FutQ7SmQEmiKVaAr5ed04fck/s640/13.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh3PfDfPB7n56-G-ZgHvSl_1NTWAGhYvW0aJQ4BXLrFPqug8QtM4CphEccipCu_70u-RSzWJ4cwYipJuAJpkFki_lFDs25YjN3YQPfC7VSmlZQMrrztiLNsD2QBjV915yhmC8SS2IiDFE8/s640/14.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiGlrSVB46LMB-U-pW6PFLVeXRD3a_GD0Khy1JKBgRGhOYtDXkxDEqYQbsRDmMSQYGV421raZMkDqZ7LkmZAOUDjTUYBuzugPVZmNvAgvj4UigyXkBTvCb09xWTtCUgVQkfnP5Z2QQ5sHk/s640/15.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiZzcXGOPDaol4kCrjWb9QFUzJ4qeQQKEHD2ZjbIctuHVyPg0Pbmf2LlyFEZtpNbrxXfJEsXMYs7ReRvG2pml-T197mJ99xPAXlWVdBDr9Z9jyW2KcxlKqx4_OaBvFxt0iI7G__m6ahuSs/s640/16.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHV9skj5CB3DZO-RAX77eTmdmfWS2FiA3Cci8HepvXzlxeLzGIZK8KbFEseQMYS8oVKZYM89Lkoq5V4s3GF2XmEqkC4Ng1-HxLmzy2YqOLklJJ48-zHw_sdW6drygiusDO60ZPjsr47Zs/s640/17.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijehcwDjYtvgzGJu4zoJsVQlHnJWsmti_s2Bb_6Q6qAA_Oz45e3v6yJZ40HjerlUP-03l6KbBkkOou38RSNXQpmv6Ofm4qmp8W5XPmkbKy7Q2WAV7KRuA7VtgW-jJTpKUDsAt8kZsQwns/s640/18.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFnwwi7qayw9h7f22LXUa_wW1S1lV78xS92Zv0b-_Ymx3MfnCOazuWgbdyTdOb3bEtwTfNmIa-C2QMi0qG3cxDsxXU7Jdqko-PYbwr81L8HatYuaHAoOUk-2DXFiA3xNrEUq_1bb676yk/s640/19.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEguU39v_5hHWRdGfxIsq5AkhfiwtyA7qD_tDFPU7EsRDyeUd1ZUqHWafLwFBQ688RfEyCsERlZ4nNwofM9lDMRZngpOw3YqOfaXe2zC_x2JfvRpRClnk4jFtye07awm5i-RWRA03oyo4dw/s640/20.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgczhXLkDZ3RMlvzy5hnJN3L7xP_T5nkhoFZ8VeaXlngBgFKSid57b2gGbvKXHTzsC9bEmEj5zPcjaL9_CEw4sLx-P-oRiKGsC0vzIinrGs9cy6_vTfsR1YpbHP4ZH5CxRKr_YrI4nXhJ0/s640/21.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgcJb4lkvN8-nRCF549JmWaLBm0XymKrCYSqiX2AobDEMDwxkvPHHnax6_0hc9gEgl7zdq_fcAw7-YfGW36uBxpD9ulDDV-HmfT15dgvMTU11IKfkvlEHvhBVmeMwp8LmsQC-fHVC2RRjo/s640/22.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhpvxVLg01p9eueF8aPk81hFLzKuhhKNqmFjfZ1Go0ouqMFIx5bX0RjhSgPap_ezIZTRRA5tNohmvCJnKFIZG9N32dYdkKaoBY39kWWZdnvku3plQroBiwXdCPodDReVxtAqAKCS72YFVY/s640/23.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgmvbHsl6xhxV-NAR5BRKwjpPc3LIp3Eu1IXpjELX5kynqrB2uwhR65b74YqqkKs3iUNh_LWS67SE_i7SWxdEWXl06HaiO6CXSf-l7WA2aQw_uLm81u5FzlHZcChZc3p70-4RwvEiw8l44/s640/24.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjFZzldR8LvuVvcibrULFQuP00niEw40O34FArqfF5AQqmwaGYJbyPwD5KzDsZVB66YmfYUL45-vUuKEmmTtH6anf2pbRM9-zl_aSCEOvZNyHZIBMyyS6mB_TLusmWg6oeFv8tv12Q-ZT4/s640/25.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhIHuW5xlR4tp8gJ7Q2WP7GwveXUUFvPWANyMx4a5PkGBfFEYkM9LmZeDHYjcwmuJoE33jaLsbFrYFKMZ8913g4NfigmTz5KgB5ASFrhH2Rpiav4tsK6ItJiRncI2oMkf77-Sp3dPYcz48/s640/26.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjGqeJPQOvWb1vjrsOOQv9dJW_-MI0AsQRseLaGkXBcsMaq1k6hGk_cBiPZ3ZsMPAj1CIF744RvytlQ4ilmvmrN_SrpMar2oYI7M7w-Z42cFeulUOvgXpXKPK_YnWc8sfl7nXGIFwoRkA4/s640/27.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJN6NQegUqu_zkqpJYbvbToFoC5YmMhEIcVTTZWUCiZCUBxnvEooZhpsTfe1Ewm6AVaKJZNEL2Nnoa1gJmfDHVRPRdStVI2D4re8mJlHNDyTiTiL31Hdzb1ZqmU0Txb6QiXA5AYWlOFM0/s640/28.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiPJLY3TpWpIZ4kxFhA8M4qGeYMtr1SrR9mKjNTcxFVziKrfiife2ilVYszIkuhtBBIGKLsn2BiF0XGo0KYteCVqmjZ5GmABW60cHZklCxqgjKxS3VoXnI4mnhGAPY-JCQ-6OTeXCDIRp0/s640/29.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjaN8gCI8ywHuU15bpfHu5CfWY4ywQAkzuUQx0F36TYPx96DCtJ6MFIOTjTcxTz3-xcSC466rFbuHkM4yNpXv4ToT6-rZYIoxvCNLVxXpLwhTRgQ5IhQheOZ9MtrOAYnuZcPQcjpyVBR2w/s640/30.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEim6ghSEYXTlJG_OsbsKs2vYj6HzkY76r25n-KC4RvmBRj76YMgkceed_hoMPk8bAtQeigZFLX-CjooZhOFsLoSRzsjTHL_LeQ5w6OlqgGzSZGztG2wMM-C349zL0lPradz8c26ZdqWetc/s640/31.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbF6qmrrjVzmZG7zoZJVjIvmjSyRLF5jJ8GDw-MMJLT05zDCreCbFPsGuH4rHyOvWzrYyyMIMcHQzpI8CRcN4iN9S-rOphGEDRs1rhhaPRMau6gVNcUS_iCTaqH1M0YouQdfGpIrDkkD8/s640/32+(2).jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiM0Y68onUGd9c3SMtP3rhjCQvINf-6RyM4DrfzokO5NQOoAr3-FQnBX3TF6H9sa99ogzTdl61PsGygEwlYjlkmqvlZP6pvjMVhhVtqYYC55Ldjd9hpD4cW_OoIYKPYrau5CcFOME1n8HY/s640/32.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhpWvitIVaRzNMZG_8VMuZrcmGRHF_1gRVCW3UTYe-Gc3xgVMmD7-69EczHS-DFtvzhcD-fpZ-mJBBmoYfGAhHnS2LQDMKxumNGEVdCjtj6ozCYzvxRymb1s5bgkO9y9JGo9cE9DN50ztg/s640/33.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgx88_vGutVpwRuvnKCp-FlcM6s3NgJmrDlvN-B8dmkXPBBqiMH9eyCd2-HQ_e3seCQt6_5U_aVkEKFNqdIOE0_NjDsQ9IqnRDymmnMKYO2pGLWbDkK1PtD9GBJqlvf4GjTOLJjn8HV4Qo/s640/34.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiQURQrtIDtNLwx9YWl5QB56zdCbt6IskKoTEFqyO696hbK6CisugYu-x3I2Fj6mI3VctzhaviSQmqrz-Jle385OEhMrtDTNQcJOqvbzQ4PNeL6jLPRYYdn8X0JFY4t8Dl8dxrAB9a6BzI/s640/35.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgACztPiBgfIKuqGk575KQqeDEIoiPJgdiaKbqCoxo7pzKa82wl12fHaLBqAARo92e5wxpOLulgceLzjfCGZgFoiNiEoHJnmzqwQgyBhVfLnP2b770_fp6JxSO_CrjZoeZnbAPQLzpSpj0/s640/36.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgS1v2r8TMbGD6n2OpY050Dj1tP4GTy_oEpah97J0ct4URN_dpwE5QYVhqnRDIVq-53ZRCMrre7Z_DEZvpNqHnv9Ch8IJ4VzLdDOOdjlgS4H7tgb37OTa9GKR357PdnUPvyat2reAfGUzg/s640/37.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiiPGo-CcYhLoTkwiLXsO4RwN5VkDyFmvrR7ccf8jUyFwxk-36L7y-A872Qq9MaH0K31IK6tN5Ss1j3jialo5fyMRGZD4QLvUGE8W_8kbBC8nZuiTRPfQJZQ4sIAAoyj8Qamubl-ua-sog/s640/38.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTa5eBkxoDFCzXvkT3ayvdCVeIq4BT1CGbBoCt5sppC1gpWp1KuDFw_UYuf6gGwAFzXWiVSUmQ5Z3UeH_vXU63QwsivbRkTCQ-gVcaVLjXoxqF0L7M-HrRg3moLNZWXxayIdMIoen9DEw/s640/39.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjiOWYu9b5yei0i9AiJJ9KBGhxUgPZKwHFZxkvUzZJgA_Qa_Cc3NmPDltu_TEB6cBlU9nVGEQVhENa6-2IkOxmmGEpdKtgGQnFUuvHq4oa6e7WlReDjnW7voF-F3u-hBZdsv9okz6Qt2DE/s640/40.jpg",
    ],
    isPopular: true,
  },
  {
    id: "9195857604029546953",
    missionLabel: "បេសកកម្មទី ៩",
    title: "បេសកកម្ម ទី ៩ កាលពីថ្ងៃអង្គារទី ៧ មករាឆ្នាំ ២០១៤",
    dateLabel: "Oct 10, 2014",
    publishedIso: "2014-10-10",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/blog-post_10.html",
    summary:
      "Dear all, who wishes to join and donate for mission 09 now it is coming on this Tuesday 7th Jan 2014. We will go to place nearby Oudong mountain for donation.",
    fullText:
      "Dear all, who wishes to join and donate for mission 09 now it is coming on this Tuesday 7th Jan 2014. We will go to place nearby Oudong mountain for donation. Please contact me in case you wanna donate or join with us !!!",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgo21kiESheNQLWHXUbGj3w87jjD3_zZI7zM9zgm67ABtC-0LXf2-ENkoqMcoAKKq_GrfZTSsjHk3MS58UCfady3gcCyOUU86KHWpaih1XQE78A8mRPom0aMGO67kecgvw6EtKUwaAPqQQ/s1600/1548075_717149094975483_520235325_o.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgo21kiESheNQLWHXUbGj3w87jjD3_zZI7zM9zgm67ABtC-0LXf2-ENkoqMcoAKKq_GrfZTSsjHk3MS58UCfady3gcCyOUU86KHWpaih1XQE78A8mRPom0aMGO67kecgvw6EtKUwaAPqQQ/s1600/1548075_717149094975483_520235325_o.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7HVPhYI2k_PoqjJMC7cLVBKXHvyc1xX17B3wt9avyalkLkPJmXfq4Xh_P0wIxX7wTTBhoZO6XQCAUEtcYgvj8zxZbnnZGubfUdMT1ug158J6I6DIpleDtLdIoxV8cSxgt2NA9piTWgsQ/s1600/774183_717149774975415_1278918581_o.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUcWE53X6Psbp0_fc6GmfoZ2rmniL3ZOIYPh5Y4OpsA24BqwndNKeoVtMhNYsocq0O-tdZWq1pdUTOIsHmpvvvfeeD2P7Wy75OROjVx435Si_LhZV0kj5_xGfyJxQiiZjs0EBm1mhnfC0/s1600/902983_717150964975296_793248835_o.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjb-u0JqitCul1NX9TxlperVooexrgGTD5Ck2puQRz9JbyNJfDacD2Zndr8Mq-8tc6_CSS9W2cEPgNKe8V498dfKjwJCbOR0nkju_1d7iU-VaX-V8t96MTwBNaDL1l_bgTZgygo2Aae9Fw/s1600/1493332_717150698308656_311614668_o.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidZGow4WSTNRbqonMcrcHZyrs0SduC4XXcu8U748ah_1jtB62wtLHE1n3d4GYJ2DVdzsk0d3L41ixQvulL4SSACaSr1Nn5nQhleKaanHWe1piSOuJogCqb5BYpR_85M8uS_UdE6C2tuOc/s1600/1498066_717149921642067_1211567583_o.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhc5rNmCRzD07Jw-bljiYvTvjWKLB8GSeUv_REF_CQ9Xc_SnlXFYE5D_7uNuD8Qp7kgo9zqGttTjkiW2DGyPKL9mCrOEDHPjfCr7tH8bOw0-w04PMRTnovVaEKAzqZufNZ4lJr2Kidd2cQ/s1600/1523867_717149721642087_1116723031_o.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTWj59CB9h2pgSZntMxG6h300mej0NBfQJGQaPGrqBDeoSbFELARdi9L06xnmZkNvUZUNIHOMY66k3oCeVO2hoQK0XztmPQ1MEF0gF6WZcWM-LrN_CH7byS0J97EuAjMSbtYMYt0FIOp0/s1600/1601972_717150048308721_1962558781_o.jpg",
    ],
    isPopular: true,
  },
  {
    id: "2077376365052250806",
    missionLabel: "បេសកកម្មទី ៨",
    title: "បេសកកម្មទី ៨ ខែ ឧសភា ២០១៣",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/blog-post_73.html",
    summary:
      "Thanks to all who support us—without you we wouldn't have completed Mission 8. Now we did it, bravo!",
    fullText:
      "Thanks to all who are support us without u guys we wont complete it. But now we did it, bravo !!!\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEicsYtF2VeHFYRimpPuNNUK_p1ibAxsGVRY1lXdA_s5naQfgqL0AdUMGgdht9KdZch2RNxCJT3Kl3VHTf0E9JiluC5OT0mH6Nlxlaa5a5ITx-NBXGi3_6d8oG-4BOyPOJ4BBY5o3jlN19E/s1600/946175_591293730894354_1447827601_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEicsYtF2VeHFYRimpPuNNUK_p1ibAxsGVRY1lXdA_s5naQfgqL0AdUMGgdht9KdZch2RNxCJT3Kl3VHTf0E9JiluC5OT0mH6Nlxlaa5a5ITx-NBXGi3_6d8oG-4BOyPOJ4BBY5o3jlN19E/s1600/946175_591293730894354_1447827601_n.jpg",
    ],
  },
  {
    id: "8448127339531246551",
    missionLabel: "បេសកកម្មទី ៧",
    title: "បេសកកម្មទី ៧ ខែ មករា ២០១៣",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/blog-post_35.html",
    summary:
      "រូបភាពអនុស្សាវរីយ៍នៃបេសកកម្មសប្បុរសធម៌លើកទី ៧ របស់ក្រុមបេះដូងយុវជន ក្នុងខែមករា ឆ្នាំ ២០១៣។",
    fullText:
      "Mission 7 (January 2013) — Post by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglQw2EgThve2FoDy5dOmEZJ_24sZVCIYqLfm_hEn4K9zU2ca0v_BpygLGGNuHyIZy7OUKo-qJ5tqsL3n-Ew6dvaNxSMPnbjZd06xycpk05NrHPV-f2HL5uae-HxXNRIboFAkyBrUh4qOw/s1600/582372_532174026806325_134998143_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglQw2EgThve2FoDy5dOmEZJ_24sZVCIYqLfm_hEn4K9zU2ca0v_BpygLGGNuHyIZy7OUKo-qJ5tqsL3n-Ew6dvaNxSMPnbjZd06xycpk05NrHPV-f2HL5uae-HxXNRIboFAkyBrUh4qOw/s1600/582372_532174026806325_134998143_n.jpg",
    ],
  },
  {
    id: "3636683442425395073",
    missionLabel: "បេសកកម្មទី ៦",
    title: "បេសកកម្មទី ៦ ២០១៣ នៅ ភូមិ វៀសផួស ស្រុក ខ្វាវ ខេត្ត តាកែវ",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/blog-post_9.html",
    summary:
      "We went to Veas Pos village, Khvav commune, Takeo province for our 6th charity mission in 2013.",
    fullText:
      "We went to Veas pos village, Khvav commune, Takeo province.\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjW1zM2yamkQaDuHdyoZnxDn3k1r9Jk1EyOeVUaMOp-s_OhBzO13sXXLz0ApKC6Bm41e3gln4Km2S9vZ037OO42ZJ4KUumEBYtrzwjLl6ZN9MD9YTMS-AtL8kJwpQ6Li5qFH4tcI4bFm44/s1600/303639_474642625892799_500532766_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjW1zM2yamkQaDuHdyoZnxDn3k1r9Jk1EyOeVUaMOp-s_OhBzO13sXXLz0ApKC6Bm41e3gln4Km2S9vZ037OO42ZJ4KUumEBYtrzwjLl6ZN9MD9YTMS-AtL8kJwpQ6Li5qFH4tcI4bFm44/s1600/303639_474642625892799_500532766_n.jpg",
    ],
  },
  {
    id: "7684658527761781883",
    missionLabel: "បេសកកម្មទី ៥",
    title: "បេសកកម្មទី ៥ ខែ ឧសភា ២០១២",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/blog-post.html",
    summary:
      "Thank you so much for all kind people who donated their items for our 5th mission in May 2012. Please keep helping our community!",
    fullText:
      "Thank you so much for all kindness people who donated their old stuffs for this fifth mission. We wish you all happiness and healthy. Anyways, please keep help us for our community. We hope one day you join us :).\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgR7V6cgDFdHsCp62mQDHPxknzcve5CMtfq7CxNSkX3tm57VDmOZDoknv-rML6UP14xhA7l3Y02Eqd2dyUjrTZCO_GJ8dMM2GsrXJv1wV-Ju7uw4nlREmPOT0IStw811VAlHXHc4_drRHg/s1600/545729_418627441494318_775367481_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgR7V6cgDFdHsCp62mQDHPxknzcve5CMtfq7CxNSkX3tm57VDmOZDoknv-rML6UP14xhA7l3Y02Eqd2dyUjrTZCO_GJ8dMM2GsrXJv1wV-Ju7uw4nlREmPOT0IStw811VAlHXHc4_drRHg/s1600/545729_418627441494318_775367481_n.jpg",
    ],
  },
  {
    id: "2782849245785917625",
    missionLabel: "បេសកកម្មទី ៤",
    title: "បេសកកម្មទី ៤ ខែ មិនា ២០១២ - ភូមិ អង្រង ស្រុកឧត្តដុង ខេត្តកំពង់ស្ពឺ",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/fourth-mission-25-march-2012-our-team.html",
    summary:
      "To be a good person doesn't need much money—just sharing your unused items with your community is enough. No matter how different we look, we share one Khmer Heart!",
    fullText:
      "To be a good person doesn't need to have much money to do donation. Just your old stuffs to share with your community for your beloved county, that's enough to be one :). No matter we look different we still know each other because we have Khmer Heart! We hope you will join us! :)\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgmeZuWmHb3sj_eN8BJdQjpz5j1LZrBRhYXuOijnbMVQbl8el6wVIy4z46n-sdjxLcYj__AjdXrcixRnjwJgVCk8aqcZaz3xWppUF4_yv6Stcxow4fFE7fVNYZBA3GPBjCMo0t_E533Av4/s1600/546305_385380134819049_2076998059_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgmeZuWmHb3sj_eN8BJdQjpz5j1LZrBRhYXuOijnbMVQbl8el6wVIy4z46n-sdjxLcYj__AjdXrcixRnjwJgVCk8aqcZaz3xWppUF4_yv6Stcxow4fFE7fVNYZBA3GPBjCMo0t_E533Av4/s1600/546305_385380134819049_2076998059_n.jpg",
    ],
  },
  {
    id: "5263509689296753431",
    missionLabel: "បេសកកម្មទី ៣",
    title: "បេសកកម្មទី ៣ ខែ ធ្នូ ២០១១ - Our Third Mission!",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/third-mission-december-19-2011-our.html",
    summary:
      "Our Third Mission (December 19, 2011)! Go go go Youth Heart Team.",
    fullText:
      "Our Third Mission ! go go go Youth Heart Team\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2MLsAKr8ZQjSXLFrfdkeaz-xMmyIFhhp5KyU-Vt8Q5Xr7r9g6WWpkwKr3O8JzFzaryOW9HKRG2LxRl-pxmcY0ZGfosC4_MqOk0AqvpSwTJ9daYKcVtOMeM60nu3L224ScN0XUJ5oF_kE/s1600/395950_321068797916850_1373369608_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2MLsAKr8ZQjSXLFrfdkeaz-xMmyIFhhp5KyU-Vt8Q5Xr7r9g6WWpkwKr3O8JzFzaryOW9HKRG2LxRl-pxmcY0ZGfosC4_MqOk0AqvpSwTJ9daYKcVtOMeM60nu3L224ScN0XUJ5oF_kE/s1600/395950_321068797916850_1373369608_n.jpg",
    ],
  },
  {
    id: "6196344426128814578",
    missionLabel: "បេសកកម្មទី ២",
    title: "បេសកកម្មទី ២ ថ្ងៃទី ១៨ ខែ មិថុនា ២០១១ - ស្រុកក្រាំងលាវ ខេត្តតាកែវ",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/second-mission-on-june-18-2011-at-krang.html",
    summary:
      "Our team went to Krang Leav district, Takeo province on June 18, 2011 for our second humanitarian mission.",
    fullText:
      "Our team went to Krang leav district, TAKEO province.\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMFG0h8aFq91xaiDYUxBuVT0vBz7BbT-2plVlpovivlF3wFmzhJJgxBqBtEpbGW20cMOldNxmpEJFE9mT4BY5ClZkKFEO-eBm9vdp51zynQkaeEwo4Sxio6qWuPxrtJucLnstRL-mlIIg/s1600/253429_223465264343871_2019145_n.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMFG0h8aFq91xaiDYUxBuVT0vBz7BbT-2plVlpovivlF3wFmzhJJgxBqBtEpbGW20cMOldNxmpEJFE9mT4BY5ClZkKFEO-eBm9vdp51zynQkaeEwo4Sxio6qWuPxrtJucLnstRL-mlIIg/s1600/253429_223465264343871_2019145_n.jpg",
    ],
  },
  {
    id: "5906085032147061498",
    missionLabel: "បេសកកម្មទី ១",
    title:
      "បេសកកម្មទី ១ ថ្ងៃទី ២៧ ខែ មិនា ២០១១ - ភូមិ អង្រង ឃុំ ព្រះស្រែ ស្រុក ឧត្តដុង ខេត្តកំពង់ស្ពឺ",
    dateLabel: "Oct 9, 2014",
    publishedIso: "2014-10-09",
    archiveKey: "2014-10",
    archiveLabel: "October 2014",
    category: "បេសកកម្ម",
    url: "https://youthheartteam.blogspot.com/2014/10/first-mission-march-27-2011-ang-kroung.html",
    summary:
      "Our very first mission on March 27, 2011 to Ang Kroung village, Oudong district, Kampong Speu with T2-GIM-2011 students—where 'Your donations give them billions smile' began.",
    fullText:
      "Our team went to ANG KROUNG village OUDONG district KAMPONG SPER province (ភូមិ អង្រង ឃុំ ព្រះស្រែ ស្រុក ឧត្តដុង ខេត្តកំពង់ស្ពឺ) for delivering all the donations that we got from all kindness people to the people in that village. Our team has got great successful in this activity. All the people there are very happy for those donation. At the same time, we also got other ideas for kind donation in the next activity. We are now open for the donation in term of health care like medicine and so on.\n\nBy the way, our team has a great honor to THANK YOU to the kindness people for their donations. Their donations are really mean and we hope that all of you will continue donate to our team. We also spread our thankful to the governor in that village for his helpfulness and also to T2-GIM-2011 for spending their own weekend in this activity. In the end, wish all of you healthy, successful in life, and happiness. Your donations give them billions smile :) !\n\nPost by Youth Heart Team (ក្រុមបេះដូងយុវជន).",
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidyRNM1dgz6u4jUTbKAWgdF9z4TIf6bn8yvzBMcFiQv06XyD_W6kbPtC1MoPkpFaCC4SamtPO_KdYh_iNwRPTVw9vVHjq7XZBueBbFaFrfvl7hI99HYSgFpO388_cC343WvQfdckNn2tQ/s1600/193650_202836476406750_3139555_o.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidyRNM1dgz6u4jUTbKAWgdF9z4TIf6bn8yvzBMcFiQv06XyD_W6kbPtC1MoPkpFaCC4SamtPO_KdYh_iNwRPTVw9vVHjq7XZBueBbFaFrfvl7hI99HYSgFpO388_cC343WvQfdckNn2tQ/s1600/193650_202836476406750_3139555_o.jpg",
    ],
    isPopular: true,
  },
];
