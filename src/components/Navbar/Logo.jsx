import LogoImg from "/logo.png";

export default function Logo() {
  return (
    <div className="flex shrink-0 items-center justify-center">
      <a href="index.html">
        <img
          src={LogoImg}
          alt="Logo"
          className="h-auto w-20 object-contain sm:w-24 lg:w-28"
        />
      </a>
    </div>
  );
}
