import {
  Box,
  BoxProps,
  Button,
  IconButton,
  LinearProgress,
  styled,
  Typography
} from '@mui/material';
import { TypographyProps } from '@mui/system';
import instance from 'api/api';
import axios from 'axios';
import { useStoreActions } from 'easy-peasy';
import { isEmpty } from 'lodash';
import Image from 'next/image';
import React, { Fragment, useEffect, useState } from 'react';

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
const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main
}));
const StyledTypo3 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '500',
  fontFamily: 'Inter',
  color: theme.palette.common.white,
  textTransform: 'capitalize'
}));
interface IProps {
  title?: string;
  type?: string;
  buttonText?: string;
  infoText?: string;
  quickInfo?: string;
  fileType?: string;
  id?: string;
  onComplete?: any;
  imageView?: any;
  url?: any;
  multiple?: any;
  imageViewWithFile?: any;
  minHeight?: any;
  getLoadingState?: any;
}
function Upload({
  title,
  type,
  buttonText,
  infoText,
  quickInfo,
  fileType,
  id,
  onComplete,
  imageView = false,
  url,
  multiple = false,
  imageViewWithFile = false,
  minHeight,
  getLoadingState = null
}: IProps) {
  const inputRef: any = React.useRef();

  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const sizeLimit = 50000000;
  useEffect(() => {
    if (!isEmpty(url) && url.includes('https')) {
      setPreview(url);
    }
  }, [url]);

  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const handleChange = async (e: any) => {
    const file = e.target.files[0];
    setLoading(true);

    if (multiple) {
      const multipleFiles = e.target.files;
      let multipleUrl = [];
      setProgress(0);
      let sizeLimitCrossed = false;
      for (let index = 0; index < multipleFiles.length; index++) {
        const element = multipleFiles[index];
        if (element.size > sizeLimit) {
          sizeLimitCrossed = true;
          break;
        }
      }
      if (!sizeLimitCrossed) {
        for (let index = 0; index < multipleFiles.length; index++) {
          const element = multipleFiles[index];
          let part = 100 / multipleFiles.length;
          setProgress((prev) => prev + part);

          const { preview, key, fileName } = await uploadFile(
            element,
            () => {},
            true
          );
          multipleUrl.push({ preview, key, fileName });
        }
        openAlert({
          severity: 'success',
          message: 'File uploaded.'
        });
        setLoading(false);

        onComplete(multipleUrl);
      } else {
        openAlert({
          severity: 'error',
          message: 'File cannot be larger than 50mb.'
        });
        setLoading(false);
      }
    } else {
      if (file) {
        if (file.size <= sizeLimit) {
          if (imageView || imageViewWithFile) {
            const imgUrl = URL.createObjectURL(file);
            console.log(imgUrl);
            setPreview(imgUrl);
          }
          const { preview, key, fileName } = await uploadFile(
            file,
            setProgress
          );
          setLoading(false);

          onComplete({ preview, key, fileName });
        } else {
          openAlert({
            severity: 'error',
            message: 'File cannot be larger than 50mb.'
          });
          setLoading(false);
        }
      }
    }
  };

  async function uploadFile(
    file: File,
    onProgress: (percentage: number) => void,
    noAlert?: any
  ) {
    try {
      let key = null;
      onProgress(5);
      const { data }: any = await instance.post(`course/signedUrl`, {
        filePath: file.name,
        contentType: file.type,
        fileSize: file.size
      });
      console.log(data);
      let newFile = new File([file], data.fileName, { type: file.type });
      const url = data.s3Url?.split('?')[0];
      console.log('download', url);

      onProgress(30);
      await axios.put(data.s3Url, file, {
        headers: {
          'Content-Type': file.type
        }
      });

      onProgress(100);
      if (!noAlert) {
        openAlert({
          severity: 'success',
          message: imageView ? 'Image uploaded.' : 'File uploaded.'
        });
      }

      return { preview: url, key: data.fileName, fileName: file.name };
    } catch (err) {
      console.error('error received>>>', err);
      return {
        error: err
      };
    }
  }
  const handleDelete = () => {
    setPreview('');
  };

  useEffect(() => {
    if (getLoadingState) {
      getLoadingState(loading);
    }
  }, [loading]);

  return (
    <Box>
      <label htmlFor={id ?? '123'} style={{ cursor: 'pointer' }}>
        <input
          ref={inputRef}
          id={id ?? '123'}
          style={{ display: 'none' }}
          type={'file'}
          accept={fileType ?? 'video/*,image/*'}
          onChange={handleChange}
          multiple={multiple}
        />
        <div>
          {imageView ? (
            <Box
              width={'100%'}
              height={minHeight ?? '109px'}
              borderRadius={'5px'}
              sx={{ background: '#00645366' }}
              display={'flex'}
              justifyContent={'center'}
              alignItems={'center'}
              position={'relative'}
            >
              {!preview ? (
                <Image
                  src={preview ? preview : '/images/img.svg'}
                  width={'71px'}
                  height={'60px'}
                  alt={'logo'}
                />
              ) : (
                <Image
                  src={preview}
                  layout="fill"
                  objectFit="cover"
                  alt={'logo'}
                />
              )}
              <StyledBox
                display={'flex'}
                alignItems={'center'}
                justifyContent={'space-between'}
                height={'28px'}
                position={'absolute'}
                bottom={'0'}
                left={0}
                right={0}
              >
                <Button onClick={() => inputRef?.current.click()}>
                  <StyledTypo3>UPLOAD</StyledTypo3>
                </Button>
                <IconButton onClick={handleDelete}>
                  <Image
                    src={'/images/del.svg'}
                    width={'12.67px'}
                    height={'13.3px'}
                    alt={'del'}
                  />
                </IconButton>
              </StyledBox>
            </Box>
          ) : (
            <Box>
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
                {imageViewWithFile && preview ? (
                  <Box
                    minWidth={'392px'}
                    height={'156px'}
                    position={'relative'}
                  >
                    <Image
                      src={preview ? preview : '/images/img.svg'}
                      layout={'fill'}
                      objectFit={'contain'}
                      alt={'logo'}
                    />
                  </Box>
                ) : (
                  <Fragment>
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
                  </Fragment>
                )}
              </Box>
              <Box mt={'12px'}>
                <StyledTypo1>
                  {quickInfo ?? 'Max size 2GB. We suggest compress your video.'}
                </StyledTypo1>
              </Box>
            </Box>
          )}
        </div>
      </label>
      {progress !== 0 && (
        <Box pt={'5px'}>
          <LinearProgress variant="determinate" value={progress} />
        </Box>
      )}
    </Box>
  );
}

export default Upload;
