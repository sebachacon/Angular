interface Audioplayer {
  audioVolume: number;
  songDuration: number;
  song: string;
  details: Details;
}

interface Details {
  author: string;
  year: number;
}

const audioPLayer: Audioplayer = {
  audioVolume: 90,
  songDuration: 36,
  song: "Mess",
  details: {
    author: "Ed Sheeran",
    year: 2015,
  },
};

const song = "New Song";

const { song: anothersong, songDuration: duration, details } = audioPLayer;
const { author } = details;

// console.log("Song: ", anothersong);
// console.log("Duration: ", duration);
// console.log("Author: ", author);

const [p1, p2, trunks = "Not found"] = ["Goku", "Vegeta", "Trunks"];

console.log("Personaje 3: ", p1);

export {};
