import {
  Button,
  Divider,
  Grid,
  List,
  ListItemText,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box } from '@mui/system';
import Image from 'next/image';
import React from 'react';
import Popover from '@mui/material/Popover';
import Link from 'next/link';
import { isEmpty } from 'lodash';
interface IProps {
  card?: any;
  list?: any[];
}

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '13px',
  lineHeight: '15.73px',
  fontWeight: '600'
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '13px',
  lineHeight: '15.73px',
  fontWeight: '400'
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.36px',
  fontWeight: '600',
  [theme.breakpoints.down('sm')]: {
    fontSize: '11px'
  }
}));
function CardList({ card, list }: IProps) {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: ' wrap'
      }}
    >
      {/* <PopCard list={list} anchorEl={anchorEl} handleClose={handleClose} /> */}
      {list &&
        list.map((item, index) => (
          <Box
            key={index}
            sx={{
              width: '100%',
              '@media(min-width: 20rem) ': {
                width: '50%'
              },
              '@media(min-width: 56rem)': {
                width: '33.3333%'
              },
              cursor: 'pointer'
            }}
            padding={{ xs: '9px', sm: '9px', md: '1em' }}
          >
            <Link
              href={`/${!item?.sessionTime ? 'courses' : 'recorded-session'}/${
                !item?.sessionTime ? item?.slug ?? item?.id : item?.id
              }`}
              passHref
            >
              <Box
                width={'100%'}
                position={'relative'}
                onClick={(e) => handleClick(e)}
              >
                <Box
                  position={'relative'}
                  height={{ xs: '104px', sm: '181px' }}
                  width={'100%'}
                  sx={{
                    border: '1px solid #BADBFF',
                    borderRadius: ' 12px 12px 0 0',

                    borderBottom: 'none'
                  }}
                >
                  <Image
                    src={
                      item?.image && !isEmpty(item?.image?.url)
                        ? item.image?.url
                        : '/images/placeholder.png'
                    }
                    alt={'main'}
                    objectFit={'cover'}
                    layout={'fill'}
                    style={{
                      borderRadius: '12px 12px 0px 0px'
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    borderRadius: '0 0 6px 6px',
                    border: '1px solid #BADBFF'
                  }}
                  p={'16px'}
                >
                  <Box
                    display={'flex'}
                    mb={{ xs: '0', sm: 0, md: '17px' }}
                    justifyContent={'space-between'}
                  >
                    <StyledTypo color={'primary'}>
                      {item?.session ?? 'Session -01'}
                    </StyledTypo>
                    <StyledTypo1 color={'primary'}>
                      {item?.lectureCount} Lectures
                    </StyledTypo1>
                  </Box>
                  <Box
                    mt={{ xs: '5px', sm: '5px', md: '34px' }}
                    display={'flex'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                  >
                    <StyledTypo2
                      color={'grey.100'}
                      width={{ xs: '100%', sm: '100%' }}
                      sx={{ width: '50%' }}
                    >
                      {item?.title ?? ''} |
                    </StyledTypo2>

                    <StyledTypo1
                      sx={{
                        textDecoration: 'underline',
                        textUnderlineOffset: '4px',
                        cursor: 'pointer'
                      }}
                      display={{ xs: 'none', sm: 'none' }}
                      color={'primary'}
                    >
                      See More Details
                    </StyledTypo1>
                  </Box>

                  {/* <Box mt={'34px'} display={'flex'} gap={'5px'}>
                  <StyledTypo1 color={'grey.300'}>
                    {item?.author ?? ''} |
                  </StyledTypo1>
                  <StyledTypo1 color={'primary'}>
                    {item?.runtime ?? ''}{' '}
                  </StyledTypo1>
                </Box> */}
                  {/* <Box mt={'20px'}>
                  <Link href={`/courses/${item?.id}`} passHref>
                    <StyledTypo1
                      sx={{
                        textDecoration: 'underline',
                        textUnderlineOffset: '4px',
                        cursor: 'pointer'
                      }}
                      color={'primary'}
                    >
                      See More Details
                    </StyledTypo1>
                  </Link>
                </Box> */}
                </Box>
              </Box>
            </Link>
          </Box>
        ))}

      <Grid item></Grid>
    </Box>
  );
}
const PopCard = ({ list, anchorEl, handleClose }: any) => {
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  return (
    list.length && (
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
      >
        <Box
          sx={{
            boxShadow: ' 0px 54px 82px 8px rgba(0, 0, 0, 0.1)',
            borderRadius: '12px'
          }}
          width={'380px'}
          height={'100%'}
          display={'flex'}
          flexDirection={'column'}
        >
          <Box
            padding={'13px 19px'}
            display={'flex'}
            justifyContent={'space-between'}
          >
            <StyledTypo1 color={'primary'}>{list[0].session}</StyledTypo1>
            <StyledTypo1 color={'primary'}>
              Lectures {list[0].lectureCount}
            </StyledTypo1>
          </Box>
          <Box
            sx={{
              background:
                ' linear-gradient(0deg, rgba(28, 137, 255, 0.3), rgba(28, 137, 255, 0.3)),url(/images/test.png)',
              backgroundSize: 'cover'
            }}
            width={'380px'}
            height={'106px'}
          ></Box>
          <Box
            p={'16px'}
            display={'flex'}
            flexDirection={'column'}
            gap={'13px'}
          >
            <StyledTypo2 color={'primary'}>{list[0].name}</StyledTypo2>
            <StyledTypo1 color={'grey.300'}>
              Time: {list[0].runtime}
            </StyledTypo1>
          </Box>
          <Divider />
          <Box p={'21px'}>
            <Box>
              <StyledTypo color={'grey.100'}>For whom</StyledTypo>
              <List>
                {list &&
                  list[0].for.map((item: any) => (
                    <ListItemText key={item}>
                      <StyledTypo1 color={'grey.300'}>-{item}</StyledTypo1>
                    </ListItemText>
                  ))}
              </List>
            </Box>
            <Box pt={'30px'}>
              <StyledTypo color={'grey.100'}>What will you learn</StyledTypo>
              <List>
                {list[0].objective.map((item: any) => (
                  <ListItemText key={item}>
                    <StyledTypo1 color={'grey.300'}>-{item}</StyledTypo1>
                  </ListItemText>
                ))}
              </List>
            </Box>
            <Box pt={'30px'} display={'flex'} gap={'6px'}>
              <StyledTypo1
                sx={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
                color={'primary'}
              >
                See More Details
              </StyledTypo1>
              <Box>
                <Image
                  src={'/images/topbar/circleArrow.svg'}
                  width={'16px'}
                  height={'16px'}
                  style={{ transform: 'rotateX(190px)' }}
                />
              </Box>
            </Box>
            <Box pt={'31px'}>
              <Link href={'/courses/123'} passHref>
                <Button fullWidth variant={'contained'} color={'primary'}>
                  Enroll Now
                </Button>
              </Link>
            </Box>
          </Box>
        </Box>
      </Popover>
    )
  );
};
export default CardList;
