import { spaceChildren } from "antd/es/button";
import type { Course } from "../AdvisorPage";

export default function OverViewCard({course}:{course:Course}) {
const skilss = [
    'Setting up the environment',
    'Advanced HTML Practices',
    'Build a portfolio website',
    'Responsive Designs',
    'Understand HTML Programming',
    '1 Code HTML',
    'Start building beautiful websites'
];
   return(
     <div className="card-white normalfont flex-col margin transform">
        <span className="blackcolor darker">
            About The Course
        </span>
        <span className="graytext " style={{flexWrap:'wrap'}}>
            {course?.description}
        Unlock the power of Figma, the leading collaborative design tool, with our comprehensive online <br />
Whether you're a novice or looking to enhance your skills, 
<br />
this course will guide you through Figma's robust features and workflows. <br />
Perfect for UI/UX designers, product managers, and anyone interested in modern design tools.
<br />
 Join us to elevate your design skills and boost your productivity with Figma!
        </span>

        <span className="marginTop darker margin" >What Your Will Learn</span>
         <span className="flex-row gap wrap" style={{flexWrap:'wrap'}}>
            {skilss.map((skill)=>(
              <span className="graytext normalfont gap purple-text">
                <i className="fi fi-bs-check purple-text"></i>
               <span> {skill}</span>
              </span>
            ))};
         </span>
     </div>
   )   
}