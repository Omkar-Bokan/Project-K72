import React from "react";
import homepagevideo from "../../assets/homepagevideo.mp4";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        controls
        src={homepagevideo}
      >
      </video>
    </div>
  );
};

export default Video;
