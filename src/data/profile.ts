export type GalleryPhoto = {
  id: string;
  /** Path in /public (leave empty string for an upcoming placeholder frame) */
  src: string;
  alt: string;
  caption: string;
};

export const profile = {
  name: "Rovin Niño Montaño",
  tagline: "Still learning what it means to build well, both for systems and for myself.",
  bio: "I’m a fourth-year Software Technology student with a minor in Data Science at De La Salle University, drawn to human-centered computing and building systems that feel thoughtful and accessible. I learn best by looking inward as much as outward—asking what a system asks of the people who use it, and what my own principles ask of the work I put into it. Away from code, that same instinct carries into prose writing and choral music, singing with both the De La Salle University Chorale and the Philippine Vocal Ensemble.",
  location: "General Trias, Cavite",
  email: "rovinmontano@hotmail.com",
  phone: "(+63) 991-539-6288",
  githubUrl: "https://github.com/rovmont",
  linkedinUrl: "https://www.linkedin.com/in/rovin-monta%C3%B1o-07960032b",
  youtubeUrl: "https://www.youtube.com/@justrovs7307",
  resumePdfPath: "/Montano-Rovin-Resume.pdf",
  /**
   * Stacked hero photo gallery.
   * Drop additional photos in /public/ and set `src` (e.g. "/gallery-chorale.jpg").
   */
  galleryPhotos: [
    {
      id: "portrait-main",
      src: "/rovin-portrait.png",
      alt: "Portrait of Rovin Niño Montaño",
      caption: "General Trias, Cavite",
    },
    {
      id: "portrait-slot-2",
      src: "",
      alt: "Upcoming photo frame 2",
      caption: "Frame 02 · Photo coming soon",
    },
    {
      id: "portrait-slot-3",
      src: "",
      alt: "Upcoming photo frame 3",
      caption: "Frame 03 · Photo coming soon",
    },
  ] satisfies GalleryPhoto[],
  /**
   * Placeholder config for the floating dock choral music player.
   * When ready, drop an .mp3 / .ogg / .wav file into /public/audio/
   * and set `audioSrc` (e.g. "/audio/rehearsal-piece.mp3") along with title & ensemble.
   */
  choralTrack: {
    title: "Choral Repertoire",
    ensemble: "DLSU Chorale · Philippine Vocal Ensemble",
    audioSrc: "" as string,
    placeholderNote: "Audio recording coming soon — ready to play once uploaded.",
  },
} as const;
