import { Bell } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border border-outline-variant/20">
            <img 
              alt="Scholar Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7die0ro5C8PpXFTv1fuY49_FJvn4d5Wd519dgtJgo8tinkQy2dY03xDDaoofSMd-7w5Cxl4vixEPUdagsz-VWhwb6XVeqFuUWxE7Jj45yK15tCwWHvXoyUsNI5q_SkjEsnF2pNH2UaPJ1ozi5Mwn8j17Ar6w76yr9QxUxF3C8W66wq0XfG9j7COqeY0itmllx8dFYYFHzZpRgx86QXz_0pQFZiZ39_zRnIr2STINqlDIRFqFoUJUqgxGIPoERRmIyMTVy1n10CPcH"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-xl font-extrabold text-primary tracking-tighter font-manrope">The Academic Editorial</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center text-primary hover:bg-surface-container-low transition-all rounded-full active:scale-95">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
