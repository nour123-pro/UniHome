import type { StepIconProps } from '@mui/material/StepIcon';
import { CheckCircle, RadioButtonUnchecked } from '@mui/icons-material';

export default function CustomStepIcon(props: StepIconProps) {
  const { active, completed } = props;

  const iconColor = completed ? '#800020' : active ? '#6A0DAD' : '#000000'; // burgundy, purple, black

  return (
    <div style={{ color: iconColor }}>
      {completed ? <CheckCircle /> : <RadioButtonUnchecked />}
    </div>
  );
}
