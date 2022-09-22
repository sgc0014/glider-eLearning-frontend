import {
  BoxProps,
  Checkbox,
  Collapse,
  Divider,
  MenuItem,
  Select,
  SelectProps,
  Typography,
  TypographyProps
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/system';
import CardList from 'components/CardList';
import Image from 'next/image';
import ReactPlayer from 'react-player';
import CollapseCard from './components/collapseCard';
const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '700',
  color: theme.palette.common.white
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '18px',
  lineHeight: '27px',
  fontWeight: '600',
  color: theme.palette.common.white
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '15px',
  lineHeight: '18.15px',
  fontWeight: '400',
  color: theme.palette.common.white
}));
const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main,
  padding: '17px 20px'
}));

export default function Courses() {
  return (
    <Box>
      <Box>
        {/* <ReactPlayer
          ref={this.ref}
          className="react-player"
          width="100%"
          height="100%"
          controls={true}
          onReady={() => console.log('onReady')}
          onStart={() => console.log('onStart')}
          onBuffer={() => console.log('onBuffer')}
          onSeek={(e) => console.log('onSeek', e)}
          onError={(e) => console.log('onError', e)}
        /> */}
        <Box width={'100%'} height={'458px'} position={'relative'}>
          <Image
            layout="fill"
            src={'/images/test.png'}
            alt={'thumbnail'}
            objectFit={'cover'}
          />
        </Box>
        <StyledBox width={'100%'} height={'111px'}>
          <Box
            display={'flex'}
            justifyContent={'space-between'}
            alignItems={'center'}
          >
            <StyledTypo>Fighting Corona Virus with Water</StyledTypo>
            <Box display={'flex'} alignItems={'center'} gap={'20px'}>
              <Image
                src={'/images/clock.svg'}
                width={'22px'}
                height={'22px'}
                alt={'icon'}
              />
              <StyledTypo1>15 days remaining</StyledTypo1>
            </Box>
          </Box>
          <Box display={'flex'} mt={'22px'} gap={'22px'} alignItems={'center'}>
            <StyledTypo2>Dr. Neil Nedley</StyledTypo2>
            <Divider
              sx={{ width: '1px', height: '22px', background: '#fff' }}
            />
            <StyledTypo2>Session - 02</StyledTypo2>
            <Divider
              sx={{ width: '1px', height: '22px', background: '#fff' }}
            />
            <StyledTypo2>Lecture - 02</StyledTypo2>
            <Divider
              sx={{ width: '1px', height: '22px', background: '#fff' }}
            />
          </Box>
        </StyledBox>
      </Box>
      <CollapseCard />
      <CollapseCard />
      <CollapseCard />
    </Box>
  );
}
