const SRC = "/assets/Komico_Logos/Komico_Icon_Halftone.webp";

/*
The mascot is one flat image, so it is cut into layers: each ear can twitch
on its own, and black eyelids slide over the eyes to blink.
All coordinates are pixels of the 1661x1590 source image.
*/
function Bunny({ className }: { className?: string }) {
  const art = (clip: string) => (
    <image
      href={SRC}
      width="1661"
      height="1590"
      clipPath={`url(#bunny-${clip})`}
    />
  );

  return (
    <svg
      viewBox="0 0 1661 1590"
      role="img"
      aria-label="Komico Studio mascot"
      className={className}
    >
      <defs>
        <clipPath id="bunny-head">
          <polygon points="0,1050 190,1050 420,862 648,762 830,740 1004,762 1230,862 1457,1033 1661,1033 1661,1590 0,1590" />
        </clipPath>
        <clipPath id="bunny-ear-left">
          <polygon points="0,0 800,0 650,764 620,950 420,1040 190,1052 0,1052" />
        </clipPath>
        <clipPath id="bunny-ear-right">
          <polygon points="850,0 1661,0 1661,1035 1457,1035 1230,1040 1030,950 1002,764" />
        </clipPath>
        <clipPath id="bunny-eyes">
          <ellipse cx="447" cy="1207" rx="150" ry="178" />
          <ellipse cx="1274" cy="1207" rx="150" ry="178" />
        </clipPath>
      </defs>

      {art("head")}
      <g className="bunny-ear-left">{art("ear-left")}</g>
      <g className="bunny-ear-right">{art("ear-right")}</g>
      <g clipPath="url(#bunny-eyes)">
        <rect
          className="bunny-lid"
          x="290"
          y="1025"
          width="1150"
          height="365"
          fill="#020202"
        />
      </g>
    </svg>
  );
}

export default Bunny;
