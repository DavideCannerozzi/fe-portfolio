import NavLinks from "../NavLinks/NavLinks";

export default function Footer() {
  return (
    <footer className="flex flex-col-reverse lg:flex-row justify-around items-center p-12 bg-gradient text-white [&_ul]:bg-transparent [&_ul]:text-white [&_ul]:mt-4 [&_ul]:lg:mt-0 [&_ul]:gap-6 [&_ul]:lg:gap-12">
      <span className="italic mt-8 lg:mt-0">
        Designed and Developed by Davide Cannerozzi
      </span>
      <NavLinks />
    </footer>
  );
}
