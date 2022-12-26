import { Box, Button, Typography } from '@mui/material';
import { TypographyProps, styled } from '@mui/system';
import { useStoreState } from 'easy-peasy';
import Image from 'next/image';
import React from 'react';
import EditUser from './components/EditModal';
import ChangePassword from './components/ChangePasswordModal';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '24px',
  lineHeight: '29px',
  fontWeight: '600'
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19px',
  fontWeight: '400'
}));
function UserSetting() {
  const { userProfile } = useStoreState((actions: any) => actions.auth);

  return (
    <Box display={'flex'} gap={'50px'} alignItems={'center'} mb={'60px'}>
      <Box>
        <Image
          width={'253px'}
          height={'245px'}
          src={'/images/user.png'}
          alt={'user'}
          objectFit={'contain'}
        />
      </Box>
      <Box display={'flex'} gap={'15px'} flexDirection={'column'}>
        <Box>
          <StyledTypo>{userProfile?.name ?? ''}</StyledTypo>
          <StyledTypo1>{userProfile?.email ?? ''}</StyledTypo1>
        </Box>
        <Box display={'flex'} alignItems={'center'} gap={'26px'}>
          <EditUser userProfile={userProfile} />
          <ChangePassword />
        </Box>
      </Box>
    </Box>
  );
}

export default UserSetting;
