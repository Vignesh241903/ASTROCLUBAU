export const metadata = {
  title: "NASA Eyes 3D | Astroclub AU",
};

export default function EyesPage() {
  return (
    <div className="pt-20 w-full h-screen bg-[#05060f]">
      <iframe
        src="https://eyes.nasa.gov/apps/solar-system/#/home"
        title="NASA Eyes on the Solar System"
        allowFullScreen
        className="w-full h-full border-0"
      />
    </div>
  );
}
