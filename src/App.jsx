import {
  forwardRef,
  useRef,
  useImperativeHandle,
  useState,
} from "react";

/*
  Parent Component
*/
export default function App() {
  const playerRef = useRef();

  return (
    <div style={styles.container}>
      <h1>Custom Video Player</h1>

      <VideoPlayer
        ref={playerRef}
        src="https://www.w3schools.com/html/mov_bbb.mp4"
      />

      <div style={styles.parentControls}>
        <h3>Parent Controls (using useImperativeHandle)</h3>

        <button onClick={() => playerRef.current.play()}>
          Play From Parent
        </button>

        <button onClick={() => playerRef.current.pause()}>
          Pause From Parent
        </button>

        <button onClick={() => playerRef.current.seekBackward()}>
          -10s
        </button>

        <button onClick={() => playerRef.current.seekForward()}>
          +10s
        </button>
      </div>
    </div>
  );
}

/*
  Video Player Component
*/
const VideoPlayer = forwardRef(({ src }, ref) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Expose only required methods
  useImperativeHandle(ref, () => ({
    play,
    pause,
    seekForward,
    seekBackward,
  }));

  const play = () => {
    videoRef.current.play();
    setIsPlaying(true);
  };

  const pause = () => {
    videoRef.current.pause();
    setIsPlaying(false);
  };

  const seekForward = () => {
    videoRef.current.currentTime += 10;
  };

  const seekBackward = () => {
    videoRef.current.currentTime -= 10;
  };

  return (
    <div style={styles.playerWrapper}>
      <video
        ref={videoRef}
        width="700"
        style={styles.video}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support video playback.
      </video>

      <div style={styles.controls}>
        <button onClick={play}>
          {isPlaying ? "Playing..." : "Play"}
        </button>

        <button onClick={pause}>Pause</button>

        <button onClick={seekBackward}>Seek -10s</button>

        <button onClick={seekForward}>Seek +10s</button>
      </div>
    </div>
  );
});

/*
  Styles
*/
const styles = {
  container: {
    fontFamily: "Arial",
    padding: "20px",
    textAlign: "center",
  },

  playerWrapper: {
    marginTop: "20px",
  },

  video: {
    borderRadius: "10px",
    backgroundColor: "#000",
  },

  controls: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },

  parentControls: {
    marginTop: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "center",
  },
};