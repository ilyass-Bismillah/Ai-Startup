const images = [
  { src: "/acme1.png" },
  { src: "/acme2.png" },
  { src: "/acme3.png" },
  { src: "/acme4.png" },
  { src: "/acme5.png" },
  { src: "/acme6.png" },
  { src: "/acme7.png" },
  { src: "/acme8.png" },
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
