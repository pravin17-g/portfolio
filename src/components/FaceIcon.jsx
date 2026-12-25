import faceSvg from '../assets/face-icon.svg?raw';
export default function FaceIcon() {
  return <div className="face-art" role="img" aria-label="Interactive illustrated face" dangerouslySetInnerHTML={{ __html: faceSvg }} />;
}
