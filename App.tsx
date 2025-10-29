import React from 'react';

const App: React.FC = () => {

  return (
    <>
      <main className="bg-neutral-900 min-h-screen w-full flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden antialiased">
        {/* Flyer container with a 9:16 aspect ratio */}
        <div className="w-full max-w-md aspect-[9/16] bg-black relative shadow-2xl overflow-hidden">
          
          {/* Main container with relative positioning for its absolutely positioned children */}
          <div className="relative w-full h-full flex items-center justify-center">

            {/* Date in the top-left corner */}
            <div className="absolute top-4 left-4 text-white z-20 font-handwritten">
              <p className="text-4xl sm:text-5xl font-bold">08</p>
              <p className="text-xl sm:text-2xl -mt-1 ml-1">NOV</p>
            </div>
            
            {/* White outline box in the center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 aspect-[3/4] border-4 border-white z-20"></div>


            {/* Background Text: "SABADO" with a wave effect */}
            <div className="absolute inset-0 flex items-center justify-center z-10 select-none">
              <svg width="100%" height="100%" viewBox="0 0 500 888" preserveAspectRatio="xMidYMid slice">
                  <defs>
                  <path id="curve1" d="M-50,320 C 150,420 350,220 550,320" />
                  <path id="curve2" d="M-50,410 C 150,510 350,310 550,410" />
                  <path id="curve3" d="M-50,500 C 150,600 350,400 550,500" />
                  <path id="curve4" d="M-50,590 C 150,690 350,490 550,590" />
                </defs>
                
                <text style={{ fontSize: '100px', fontWeight: 800, letterSpacing: '0.1em', fontFamily: 'sans-serif' }} fill="white">
                  <textPath href="#curve1">SABAD<tspan dx="-0.1em">O</tspan></textPath>
                </text>
                <text style={{ fontSize: '100px', fontWeight: 800, letterSpacing: '0.1em', fontFamily: 'sans-serif' }} fill="transparent" stroke="white" strokeWidth="2">
                    <textPath href="#curve2">SABAD<tspan dx="-0.1em">O</tspan></textPath>
                </text>
                <text style={{ fontSize: '100px', fontWeight: 800, letterSpacing: '0.1em', fontFamily: 'sans-serif' }} fill="transparent" stroke="white" strokeWidth="2">
                  <textPath href="#curve3">SABAD<tspan dx="-0.1em">O</tspan></textPath>
                </text>
                <text style={{ fontSize: '100px', fontWeight: 800, letterSpacing: '0.1em', fontFamily: 'sans-serif' }} fill="transparent" stroke="white" strokeWidth="2">
                    <textPath href="#curve4">SABAD<tspan dx="-0.1em">O</tspan></textPath>
                </text>
              </svg>
            </div>

          </div>
        </div>
      </main>
    </>
  );
};

export default App;
