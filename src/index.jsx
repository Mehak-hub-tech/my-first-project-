
import React from "react";
import {
  registerRoot,
  Composition,
  useCurrentFrame,
  interpolate
} from "remotion";

const HorrorVideo = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 30, 60],
    [0, 1, 1],
    { extrapolateRight: "clamp" }
  );

  const moonY = Math.sin(frame / 15) * 8;

  return (
    <div style={{
      width: "100%",
      height: "100%",
      background: "linear-gradient(#09091f, #25152d, #080808)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      overflow: "hidden"
    }}>
      <div style={{
        fontSize: 90,
        transform: `translateY(${moonY}px)`
      }}>🌕</div>

      <div style={{ fontSize: 110 }}>🏚️</div>

      <div style={{
        fontSize: 55,
        marginTop: 25,
        color: "#ff3333",
        opacity,
        textAlign: "center",
        direction: "rtl"
      }}>
        سنسان حویلی کا راز
      </div>

      <div style={{
        fontSize: 30,
        marginTop: 30,
        opacity,
        direction: "rtl"
      }}>
        رات کے بارہ بج چکے تھے...
      </div>
    </div>
  );
};

const App = () => (
  <Composition
    id="HorrorVideo"
    component={HorrorVideo}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(App);
