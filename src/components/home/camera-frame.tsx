import { CamClock } from "./cam-clock";

// Рамка первого экрана в виде видоискателя камеры (правки Ника 18.11): уголки по краям,
// слева сверху мигает REC, справа — текущее время в 24-часовом формате ЧЧ:ММ.
export function CameraFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="cam">
      <i className="cam-c cam-tl" aria-hidden="true" /><i className="cam-c cam-tr" aria-hidden="true" />
      <i className="cam-c cam-bl" aria-hidden="true" /><i className="cam-c cam-br" aria-hidden="true" />
      <p className="cam-hud cam-rec" aria-hidden="true"><span className="cam-dot" />REC</p>
      <CamClock />
      {children}
    </div>
  );
}
