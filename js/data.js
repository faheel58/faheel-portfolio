/**
 * Portfolio Data Configuration for Faheel Butt (Photographer, Videographer & Drone Pilot)
 * Customize your images, videos, and bio details easily in this file.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "FAHEEL BUTT",
    role: "PHOTOGRAPHER • VIDEOGRAPHER • DRONE",
    tagline: "COLLECTOR OF MOMENTS, TURNING VISION INTO REALITY",
    avatar: "assets/images/profile.jpeg",
    about: "I am an experienced Photographer, Videographer, and Drone Operator based in Lahore, Pakistan, with a BS in Computer Science (NUML). Having worked extensively at Creative Junction Pvt Ltd from August 2021 to June 2025, I specialize in capturing compelling commercial visuals, aerial drone cinematography, wildlife, and lifestyle storytelling—combining technical precision with creative framing to bring every vision to life.",
    
    contact: {
      phone: "+92 320 8519058",
      email: "faheelbutt5858@gmail.com",
      location: "Lahore, Punjab, Pakistan",
      instagram: "https://instagram.com",
      whatsapp: "https://wa.me/923208519058"
    },

    education: [
      {
        institution: "NUML University",
        degree: "BSCS (Bachelor of Science in Computer Science)",
        period: "2021 – 2025"
      },
      {
        institution: "Punjab Group of Colleges",
        degree: "Intermediate",
        period: "2019 – 2021"
      },
      {
        institution: "Adabistan-e-Soophia School",
        degree: "Matriculation",
        period: "2017 – 2019"
      }
    ],

    experience: [
      {
        company: "Creative Junction Pvt Ltd",
        role: "Photographer, Videographer & Drone Operator",
        period: "Aug 2021 – Jun 2025",
        description: "Led photography, videography, and aerial drone production across commercial campaigns, corporate shoots, events, and visual storytelling assignments."
      }
    ],

    skills: [
      "Aerial Drone Cinematography",
      "Commercial & Product Photography",
      "Gimbal & Rig Stabilizer Operator",
      "Cinematic Color Grading & Look Design",
      "Studio Lighting & Camera Direction",
      "Set Lighting & Optics Management",
      "Production & Crew Management",
      "Visual Storytelling & Framing"
    ],

    expertise: [
      "Cinematography",
      "Drone Aerials",
      "Commercial Ads",
      "Documentary & Travel",
      "Event Coverage",
      "Fashion & Studio Portraits"
    ]
  },

  // 📸 PHOTOGRAPHY SHOWCASE
  photography: {
    landscapeAndDrone: {
      title: "Landscape & Drone Cinematography",
      description: "I find joy in capturing the beauty of nature through landscape & aerial drone photography. Whether it's the stillness of the quiet lake or the challenge of framing a scene that may happen only once, photography allows me to connect with the world within me.",
      featured: [
        {
          id: "land-1",
          title: "Tam Chuc Pagoda, Sacred Lake",
          location: "Tam Chuc Pagoda, Ha Nam",
          year: "2024",
          image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85",
          caption: "Majestic historic lakeside pagoda reflecting in tranquil morning waters."
        },
        {
          id: "land-2",
          title: "Hai Van Station & Mountain Pass",
          location: "Hai Van Station, Da Nang",
          year: "2024",
          image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=85",
          caption: "Historic stone viaduct nestled amidst lush mountain wilderness."
        }
      ],
      gallery: [
        {
          id: "land-g1",
          title: "Golden Hour Ridge & Valley",
          location: "Northern Highlands",
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g2",
          title: "Ancient Sanctuary Gateway",
          location: "Historic Forest",
          image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g3",
          title: "Rugged Ocean Cliffs & Waves",
          location: "Coastal Shoreline",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g4",
          title: "White Beacon Lighthouse",
          location: "East Promontory",
          image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g5",
          title: "Emerald River Canyon Mist",
          location: "Limestone Valley",
          image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g6",
          title: "Historic Red Citadel Courtyard",
          location: "Imperial Palace",
          image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g7",
          title: "Candy Striped Lighthouse at Dusk",
          location: "Rocky Headland",
          image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "land-g8",
          title: "Aerial Limestone Isles",
          location: "Emerald Bay",
          image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },

    eventPhotography: {
      title: "Event & Commercial Photography",
      description: "From the composition and lighting to the electric atmosphere, there's something satisfying about giving each space and moment its unique characteristics and vibe.",
      featured: [
        {
          id: "event-1",
          title: "MIMI LOUNGE – Ambient Nightlife",
          location: "MIMI LOUNGE, HCMC",
          year: "2025",
          image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=85",
          caption: "Warm amber neon glow casting cinematic silhouettes."
        },
        {
          id: "event-2",
          title: "Craft Mixology & Master Bartender",
          location: "MIMI LOUNGE, HCMC",
          year: "2025",
          image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=85",
          caption: "Behind the bar precision and luxury cocktail culture."
        }
      ],
      gallery: [
        {
          id: "event-g1",
          title: "Amber Lounge Seating Area",
          image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "event-g2",
          title: "Electric Bar Neon Centerpiece",
          image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "event-g3",
          title: "Intimate Dinner Table & Wine",
          image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "event-g4",
          title: "Nightlife Mood & Portraiture",
          image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },

    portraitPhotography: {
      title: "Portrait Photography",
      description: "Portrait photography to me is more than just capturing a pretty face—it's about expressing the emotion, the unique essence of an individual, and pushing their confidence to the limit.",
      portraits: [
        {
          id: "port-1",
          title: "Editorial Fashion – Emerald Blazer",
          image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
          category: "Studio Editorial"
        },
        {
          id: "port-2",
          title: "Vintage Tailored Portrait",
          image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85",
          category: "Fashion Editorial"
        },
        {
          id: "port-3",
          title: "Natural Light Cinematic Portrait",
          image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85",
          category: "Lifestyle / Character"
        }
      ]
    }
  },

  // 🎬 VIDEOGRAPHY & SHOWREEL SHOWCASE
  videography: {
    heroVideo: {
      title: "OFFICIAL CINEMATOGRAPHY SHOWREEL",
      subtitle: "DIRECTOR OF PHOTOGRAPHY (DOP) / 4K AERIAL & COMMERCIALS",
      thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=85",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },

    colorGradingAndEdits: [
      {
        id: "vid-1",
        title: "Tam Coc River – Aerial Documentary",
        location: "Tam Coc, Ninh Binh",
        year: "2024",
        category: "Color Grading / Drone Pilot",
        thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        description: "I see the world through my own vision, and bring it to life through color grading and video editing. Every frame holds a feeling through careful adjustments of color, tone, and sound. I shape the mood and atmosphere to match the story I want to tell, creating a visual experience that feels true to my perspective."
      },
      {
        id: "vid-2",
        title: "Golden Lotus Valley – 4K Aerial Reel",
        location: "Tam Coc, Ninh Binh",
        year: "2024",
        category: "Drone Cinematography",
        thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=85",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        description: "Dynamic low-altitude drone cinematography following tranquil river tours and towering limestone peaks."
      }
    ],

    widescreenVideos: [
      {
        id: "wide-1",
        title: "Promo / Documentary Video",
        category: "Commercial Production",
        thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
      },
      {
        id: "wide-2",
        title: "Travel & Lifestyle Video",
        category: "Travel Cinematography",
        thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
      }
    ],

    // 📱 9:16 VERTICAL REELS / TIKTOK / SHORTS
    socialMediaReels: [
      {
        id: "reel-1",
        title: "Studio Desk Setup Aesthetic",
        format: "9:16 Vertical Reel",
        views: "145K+",
        thumbnail: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
      },
      {
        id: "reel-2",
        title: "Minimalist Wood Craft & Architecture",
        format: "9:16 Vertical Reel",
        views: "98K+",
        thumbnail: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
      },
      {
        id: "reel-3",
        title: "Interior Moody Living Room Showcase",
        format: "9:16 Vertical Reel",
        views: "230K+",
        thumbnail: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      }
    ]
  }
};
