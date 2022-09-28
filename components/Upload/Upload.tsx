import { Box, Button, styled, Typography } from '@mui/material';
import { TypographyProps } from '@mui/system';
import React from 'react';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '14.52px',
  fontWeight: '500',
  fontFamily: 'Inter'
}));
interface IProps {
  title?: string;
  type?: string;
  buttonText?: string;
  infoText?: string;
  quickInfo?: string;
  fileType?: string;
  id?: string;
}
function Upload({
  title,
  type,
  buttonText,
  infoText,
  quickInfo,
  fileType,
  id
}: IProps) {
  const inputRef: any = React.useRef();
  return (
    <Box>
      <label htmlFor={id ?? '123'} style={{ cursor: 'pointer' }}>
        <input
          ref={inputRef}
          id={id ?? '123'}
          style={{ display: 'none' }}
          type={'file'}
          accept={fileType ?? 'video/*,image/*'}
        />
        <StyledTypo1>{title ?? 'Upload a file'}</StyledTypo1>
        <Box
          borderRadius={'5px'}
          display={'flex'}
          justifyContent={'center'}
          flexDirection={'column'}
          textAlign={'center'}
          pt={'33px'}
          border={'0.5px dashed #006453'}
          mt={'12px'}
        >
          <StyledTypo1>
            Drag & drop {type ?? ''} file here
            <br />
            or <br />
          </StyledTypo1>
          <Box mt={'17px'}>
            <Button
              onClick={() => inputRef?.current.click()}
              variant={'contained'}
              color={'primary'}
            >
              {buttonText ?? 'SELECT FILE'}
            </Button>
          </Box>
          <Box
            sx={{
              background: 'rgba(0, 100, 83, 0.4)',
              borderRadius: '0px 0px 5px 5px',
              textAlign: 'center'
            }}
            mt={'30px'}
            p={'18px'}
          >
            <StyledTypo2 color={'primary'}>
              {infoText ??
                `You can upload files with the extensions: 3g2, 3gp, 3gpp, 3gpp2,
            asf, asx, avi, dv, f4p, f4v, flv, mjpeg, mjpg, mkv, mov, movie, mp2,
            mp3g, mp4, mpe, mpeg, mpg, mpg4, ogg, ogv, ogx, qt, rm, viv, vivo,
            webm, wm, wmv, wmx, wvx, m4v`}
            </StyledTypo2>
          </Box>
        </Box>
        <Box mt={'12px'}>
          <StyledTypo1>
            {quickInfo ?? 'Max size 2GB. We suggest compress your video.'}
          </StyledTypo1>
        </Box>
      </label>
    </Box>
  );
}

export default Upload;
