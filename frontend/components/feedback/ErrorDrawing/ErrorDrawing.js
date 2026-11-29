// File: frontend/components/feedback/ErrorDrawing/ErrorDrawing.js
// Purpose: The wiggling hand-drawn pictures above the error messages: a folded map, a padlock,
//          a plug and socket, a wrench, a cable with a ball, a magnifier, a cross, a melting
//          clock and a loose plug. The page picks one by name. The monitor lives in Doodles.
// Source: docs/design/screens/ERR-01.html to ERR-30.html
// Screens: ERR-01 to ERR-10, ERR-16 to ERR-18, ERR-21, ERR-23 to ERR-25, ERR-29 to ERR-37

import styles from "./ErrorDrawing.module.css";

// Each drawing: a coloured shape (shifted a little, like a shadow) and the pencil lines
function drawingParts(name) {
  const line = styles.line;
  if (name === "map") {
    const outline = "M30 50 L70 38 L100 50 L140 38 V120 L100 132 L70 120 L30 132 Z";
    return [
      <path key="f" className={styles.peach} d={outline} transform="translate(5 4)" />,
      <path key="o" className={line} d={outline + " M70 38 V120 M100 50 V132"} />,
      <path key="x" className={line + " " + styles.thick} d="M112 70 L124 82 M124 70 L112 82" />,
      <path key="r" className={line + " " + styles.dashed} d="M44 96 C56 80 76 104 92 84" />,
    ];
  }
  if (name === "padlock") {
    return [
      <rect key="f" className={styles.lemon} x="42" y="74" width="86" height="70" rx="4" transform="translate(5 4)" />,
      <rect key="b" className={line} x="42" y="74" width="86" height="70" rx="4" />,
      <path key="s" className={line} d="M58 74 V54 C58 36 72 28 85 28 C98 28 112 36 112 54 V74" />,
      <circle key="k" className={line} cx="85" cy="104" r="7" />,
      <path key="t" className={line} d="M85 111 V124" />,
    ];
  }
  if (name === "plug") {
    return [
      <rect key="f" className={styles.lemon} x="30" y="64" width="46" height="40" rx="4" transform="translate(4 4)" />,
      <rect key="p" className={line} x="30" y="64" width="46" height="40" rx="4" />,
      <path key="c" className={line} d="M76 74 H88 M76 94 H88 M30 84 C14 84 12 110 26 124 C40 138 70 130 70 150" />,
      <rect key="s" className={line} x="104" y="60" width="40" height="48" rx="4" />,
      <path key="h" className={line + " " + styles.thick} d="M116 76 V92 M132 76 V92" />,
      <path key="z" className={line + " " + styles.thin} d="M94 52 L98 40 M90 60 L80 54" />,
    ];
  }
  if (name === "wrench") {
    const outline = "M50 128 L104 74 C100 58 110 42 128 42 L118 58 L126 68 L140 60 C142 78 126 90 110 86 L58 138 Z";
    return [
      <path key="f" className={styles.lime} d={outline} transform="translate(4 4)" />,
      <path key="o" className={line} d={outline} />,
      <path key="z" className={line + " " + styles.thin} d="M30 40 L40 50 M24 64 H38 M48 22 V36" />,
    ];
  }
  if (name === "cable") {
    return [
      <path key="w" className={line + " " + styles.heavy} d="M20 100 C40 60 60 140 85 100 S130 60 150 100" />,
      <circle key="f" className={styles.mint} cx="85" cy="60" r="22" transform="translate(3 3)" />,
      <circle key="o" className={line} cx="85" cy="60" r="22" />,
    ];
  }
  if (name === "magnifier") {
    return [
      <circle key="f" className={styles.cream} cx="74" cy="74" r="38" transform="translate(4 4)" />,
      <circle key="o" className={line} cx="74" cy="74" r="38" />,
      <path key="h" className={line + " " + styles.handle} d="M102 102 L136 136" />,
      <path key="b" className={line + " " + styles.thin} d="M60 66 Q74 54 88 66" />,
    ];
  }
  if (name === "cross") {
    return [
      <circle key="f" className={styles.peach} cx="85" cy="85" r="56" transform="translate(5 4)" />,
      <circle key="o" className={line} cx="85" cy="85" r="56" />,
      <path key="x" className={line + " " + styles.cross} d="M64 64 L106 106 M106 64 L64 106" />,
    ];
  }
  if (name === "clock") {
    const outline =
      "M40 60 C40 34 60 22 85 22 C110 22 130 34 130 60 C130 84 126 96 118 104 C114 120 108 122 106 108 " +
      "C102 120 92 140 88 116 C82 128 74 126 72 112 C66 118 56 116 54 104 C44 96 40 84 40 60 Z";
    return [
      <path key="f" className={styles.lemon} d={outline} transform="translate(4 4)" />,
      <path key="o" className={line} d={outline} />,
      <path key="h" className={line} d="M85 40 V64 L102 74" />,
    ];
  }
  // "unplugged": a loose plug at the end of its cable
  return [
    <path key="c" className={line} d="M14 120 C40 120 50 90 74 90 H92" />,
    <rect key="f" className={styles.mint} x="92" y="76" width="30" height="28" rx="3" transform="translate(4 3)" />,
    <rect key="p" className={line} x="92" y="76" width="30" height="28" rx="3" />,
    <path key="h" className={line} d="M122 84 H134 M122 96 H134" />,
    <path key="z" className={line + " " + styles.thin} d="M146 66 L156 56 M150 90 H164 M146 112 L156 122" />,
  ];
}

// name: map | padlock | plug | wrench | cable | magnifier | cross | clock | unplugged
// Needs the RoughFilter (Doodles) somewhere on the page for the pencil edge.
export default function ErrorDrawing({ name, size = 190 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" className={styles.drawing} aria-hidden="true">
      {drawingParts(name)}
    </svg>
  );
}
