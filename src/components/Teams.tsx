const images = [
  { src: "/src/assets/acme1.png" },
  { src: "/src/assets/acme2.png" },
  { src: "/src/assets/acme3.png" },
  { src: "/src/assets/acme4.png" },
  { src: "/src/assets/acme5.png" },
  { src: "/src/assets/acme6.png" },
  { src: "/src/assets/acme7.png" },
  { src: "/src/assets/acme8.png" },
];
const Teams = () => {
  return (
    <div className="md:py-30 py-20">
      <p className="text-gray-300 text-center py-10">
        Trusted by the world&apos;s most innovative teams
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 2xl:max-w-7xl lg:max-w-5xl md:max-w-3xl max-w-sm mx-auto">
        {images.map((item, index) => (
          <div key={index} className="border rounded-lg p-5">
            <img src={item.src} alt="" className="w-40 mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teams;
