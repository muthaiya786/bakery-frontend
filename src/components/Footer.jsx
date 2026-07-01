const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xl font-bold text-primary">
            BakeryShop
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} BakeryShop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
