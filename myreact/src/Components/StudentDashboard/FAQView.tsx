import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { Typography } from "antd";
import type { Course } from "../AdvisorPage";


import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
export default function FAQView({course}:{course:Course}){
    const defaultFAQs = [
        {
          question: "What subjects do your tutors cover?",
          answer:
            "Our tutors cover a wide range of subjects including Math, Science, English, History, Programming, and more. You can filter tutors by subject when browsing.",
        },
        {
          question: "How do I book a tutoring session?",
          answer:
            "Simply go to the tutor's profile and click on the 'Book Session' button. You can choose the time slot and confirm your booking instantly.",
        },
        {
          question: "Are the tutoring sessions online or in-person?",
          answer:
            "All our sessions are conducted online through our integrated video platform. This allows flexible scheduling and easy access from anywhere.",
        },
        {
          question: "Can I reschedule or cancel a session?",
          answer:
            "Yes, you can reschedule or cancel up to 24 hours before the session. Just go to 'My Sessions' and manage your booking.",
        },
        {
          question: "Is there a free trial available?",
          answer:
            "Yes! Most of our tutors offer a free 15-minute trial session so you can see if they’re a good match for your learning needs.",
        },
        {
          question: "How are tutors rated?",
          answer:
            "Tutors are rated by students after each session based on clarity, friendliness, and effectiveness. Ratings help you choose the best fit for you.",
        },
        {
          question: "What if I’m not satisfied with a session?",
          answer:
            "If you're not happy with a session, you can report it within 48 hours and we’ll investigate. We offer refunds or credit in such cases.",
        },
      ];


      return(
          <div className="fullwidth flex-col gap">
            {defaultFAQs.map((item)=>(
                 <div >
                 <Accordion style={{borderRadius:'25px',boxShadow:'none'}} >
                   <AccordionSummary
                     expandIcon={<ArrowDownwardIcon sx={{ color: "var(--purple-lightest)" }} className="icon-black" />}
                     
                     aria-controls="panel1-content"
                     id="panel1-header"
                     
                     style={{background:'var(--purple-lightest-2)',borderRadius:'25px',boxShadow:'none'}}
                   >
                     <Typography component="span">{item.question}</Typography>
                   </AccordionSummary>
                   <AccordionDetails>
                     <Typography className="graytext">
                       {item.answer}
                     </Typography>
                   </AccordionDetails>
                 </Accordion>
                 
               </div>
            ))}
          </div>
      )
      
}