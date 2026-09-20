import { useMemo, type IframeHTMLAttributes } from "react";

interface StreamableEmbedProps extends IframeHTMLAttributes<HTMLIFrameElement> {
  /** The unique Streamable video ID (e.g., '1a2b3c') */
  videoId: string;
  /** Aspect ratio of the video. Defaults to standard widescreen '16 / 9' */
  aspectRatio?: string | number;
  /** Automatically start playing the video on load */
  autoplay?: boolean;
  /** Loop the video continuously */
  loop?: boolean;
  /** Start the video with audio muted */
  muted?: boolean;
  /** Show player controls. Defaults to true */
  controls?: boolean;

  containerClassName?: string;

  bgColor?: string;
}

export default function StreamableEmbed({
  videoId,
  aspectRatio = "16 / 9",
  autoplay = false,
  loop = false,
  muted = false,
  controls = true,
  style,
  allow,
  containerClassName,
  bgColor = "#0000000",
  ...props
}: StreamableEmbedProps) {
  // Dynamically build the source URL with query parameters
  const src = useMemo(() => {
    const params = new URLSearchParams();

    // Only append parameters if they are active
    if (autoplay) params.append("autoplay", "1");
    if (loop) params.append("loop", "1");
    if (muted) params.append("muted", "1");

    // CRUCIAL FIX: Only append nocontrols if controls is false.
    // If it's true, we leave it out of the URL entirely.
    if (!controls) {
      params.append("nocontrols", "1");
    }

    const queryString = params.toString();
    return `https://streamable.com/e/${videoId}${queryString ? `?${queryString}` : ""}`;
  }, [videoId, autoplay, loop, muted, controls]);

  const allowString = [autoplay ? "autoplay" : "", "fullscreen"]
    .filter(Boolean)
    .join(";");

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: `${aspectRatio}`,
        position: "relative",
        overflow: "hidden",
        backgroundColor: `${bgColor}`,
      }}
      className={containerClassName}
    >
      <iframe
        src={src}
        allow={allow || allowString}
        title={`Streamable video ${videoId}`}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: "none",
          ...style,
        }}
        {...props}
      />
    </div>
  );
}
