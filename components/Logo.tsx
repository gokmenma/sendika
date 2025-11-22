
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-16 h-16" }) => {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Ring - White Background, Black Text Area */}
      <circle cx="250" cy="250" r="245" fill="white" stroke="black" strokeWidth="5" />
      
      {/* Inner Red Circle */}
      <circle cx="250" cy="250" r="180" fill="#D60000" />
      
      {/* Top Circular Text Path */}
      <path id="topCurve" d="M 70,250 A 180,180 0 0,1 430,250" fill="none" />
      <text fontSize="42" fontWeight="bold" fill="black" textAnchor="middle" letterSpacing="2">
        <textPath href="#topCurve" startOffset="50%">
          CAN SAĞLIK SENDİKASI
        </textPath>
      </text>

      {/* Bottom Circular Text Path */}
      <path id="bottomCurve" d="M 80,250 A 170,170 0 0,0 420,250" fill="none" />
      <text fontSize="20" fontWeight="bold" fill="black" textAnchor="middle" letterSpacing="1">
        <textPath href="#bottomCurve" startOffset="50%">
          SAĞLIK VE SOSYAL HİZMET ÇALIŞANLARI SENDİKASI
        </textPath>
      </text>

      {/* Decorative Dots */}
      <circle cx="65" cy="250" r="8" fill="black" />
      <circle cx="435" cy="250" r="8" fill="black" />

      {/* Crescent and Star (Turkish Flag Style) */}
      <g transform="translate(250, 120) scale(0.6)">
         <path d="M -30,0 A 40,40 0 1,0 20,30 A 50,50 0 1,1 -30,0" fill="white" />
         <polygon points="45,15 50,30 65,30 52,40 58,55 45,45 32,55 38,40 25,30 40,30" fill="white" transform="rotate(-25 45 35)"/>
      </g>

      {/* Motto Text */}
      <text x="250" y="175" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
        Önce <tspan fontWeight="900">CAN</tspan> Önce <tspan fontWeight="900">SAĞLIK</tspan>
      </text>

      {/* Turkey Map Silhouette (Simplified Abstract) */}
      <g transform="translate(250, 260) scale(2.5)">
        <path 
          d="M -40,-10 C -45,-5 -50,5 -40,10 C -30,15 -10,12 0,15 C 10,18 30,15 40,10 C 45,5 40,-5 30,-10 C 20,-12 0,-15 -20,-12 Z" 
          fill="white" 
          opacity="0.2"
          stroke="white"
          strokeWidth="1"
        />
      </g>

      {/* EKG Line (Pulse) */}
      <path 
        d="M 150,260 L 190,260 L 210,230 L 230,290 L 250,240 L 270,270 L 300,220 L 350,260" 
        stroke="white" 
        strokeWidth="6" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Heart Shape integrated with EKG end */}
       <path 
        d="M 300,220 C 320,200 350,200 360,230 C 370,260 300,290 300,290" 
        stroke="white" 
        strokeWidth="4" 
        fill="none"
       />

      {/* Bottom Center Text */}
      <text x="250" y="340" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="2">
        CANSEN
      </text>
      <text x="250" y="365" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">
        2025
      </text>
    </svg>
  );
};

export default Logo;
