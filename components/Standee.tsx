// The digital standee, drawn in CSS at its true proportion: the display is
// 6 ft tall by 2 ft wide (client-supplied), so the screen is exactly 1 : 3.
// A hard bezel, a solid neck and foot, a very fine lamp grid (P1.8), and the
// two dimensions marked the way they would be on a drawing.
//
// Decorative (aria-hidden): the page states the size in text as well.
// Used by the homepage band and the standee page, so both show one object.
//
// It is a drawing on purpose. There is no photograph of the product yet, and
// CLAUDE.md rules out stock or AI images standing in for real hardware.
// Swap this for a real photo when one exists: the layout around it will hold.
export default function Standee() {
  return (
    <div className="standee" aria-hidden>
      <span className="standee__dim standee__dim--w">2 ft</span>
      <span className="standee__dim standee__dim--h">6 ft</span>
      <div className="standee__screen">
        <p className="standee__tag">
          P1.8
          <small>GOB INDOOR</small>
        </p>
      </div>
      <div className="standee__neck" />
      <div className="standee__foot" />
      <div className="standee__glow" />
    </div>
  );
}
