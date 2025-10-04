import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

export default function CalendarHeaderComponentProps() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <style>
        {`
          :root {
            --purple-lightest: #E6DDFF;
            --purple-lighter: #B69BFF;
            --purple-light: #8B66FF;
            --purple-dark: #5A22D9;
            --purple-darker: #4317A5;
            --purple-darkest: #2D0D6D;
          }
        `}
      </style>

      <DemoContainer components={['DateCalendar']} sx={{
        
        alignSelf:'center',
justifySelf:'flex-end',
width:'20vw',
marginLeft:'2vw',

      }}>
        <DateCalendar className='flex-row margin'
        sx={{
            width:'100%',       // adjust as needed
height: '100%',      // adjust as needed
// You can also control font size etc to scale the calendar
fontSize: '2rem',
border:'1px solid gray',
borderColor:'var(--purple-dark)',
borderRadius:'25px',
alignSelf:'center',
justifySelf:'center',
margin:'2rem'

        }}
          slotProps={
            
            {
            calendarHeader: {
              sx: {
                
               
                color: 'var(--purple-lighter)',
                fontWeight: 600,
                borderRadius: '8px',
                padding: '8px',
              },
            },
            day: {
              sx: {
                //color: 'var(--purple-darkest)',
                color: 'var(--purple-lighter)',
                '&:hover': {
                  backgroundColor: 'var(--purple-lightest)',
                },
                '&.Mui-selected': {
                  backgroundColor: 'var(--purple-dark)',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'var(--purple-darker)',
                  },
                },
              },
            },
            // Removed actionBar styling here
          }}
        />
      </DemoContainer>
    </LocalizationProvider>
  );
}
