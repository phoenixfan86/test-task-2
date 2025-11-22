interface Props {
  label: string;
  heading: string;
  className?: string;
}

export const Container = (props: Props) => {
  const { label, heading, className } = props;

  const containerWidth = 320;
  const paddingX = 30;
  const borderX = 4;

  const availableWidth = containerWidth - paddingX - borderX;

  const maxFontSize = 42;
  const fontFamily = "Arial, sans-serif";

  const calculateFontSize = (text: string): string => {
    if (typeof window === "undefined") return `${maxFontSize}px`;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) return `${maxFontSize}px`;

    context.font = `${maxFontSize}px ${fontFamily}`;
    const textWidth = context.measureText(text).width;

    if (textWidth <= availableWidth) {
      return `${maxFontSize}px`;
    }

    const ratio = availableWidth / textWidth;
    const newSize = Math.floor(maxFontSize * ratio);

    return `${newSize}px`;
  };

  const dynamicFontSize = calculateFontSize(heading);

  console.log("heading", heading);

  return (
    <>
      <div className="label">{label}</div>
      <div className="container">
        <h1 className={className} style={{
          fontSize: dynamicFontSize,
          fontFamily: fontFamily,
          whiteSpace: "nowrap",
          width: "100%"
        }}>{heading}</h1>
      </div>
    </>
  );
};
