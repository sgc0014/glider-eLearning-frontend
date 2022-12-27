import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { TypographyProps, styled } from '@mui/system';
import { useStoreState } from 'easy-peasy';
import * as React from 'react';
import GeneralProfile from './components/GeneralProfile';
import CompanyProfile from './components/CompanyProfile';
import SocialProfile from './components/SocialProfile';
import Security from './components/Security';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  };
}

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '36px',
  lineHeight: '43px',
  fontWeight: '400',
  color: theme.palette.common.black
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.36px',
  fontWeight: '400',
  color: theme.palette.common.black
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '14.52px',
  fontWeight: '500',
  color: theme.palette.common.black,
  opacity: 0.6
}));
function Settings() {
  const { userProfile } = useStoreState((actions: any) => actions.auth);
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box>
      <StyledTypo>Userlist</StyledTypo>
      <Box
        mt={'25px'}
        p={'24px'}
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          {/* <Tab label="General" {...a11yProps(0)} /> */}
          <Tab label="Security" {...a11yProps(0)} />
          <Tab label="Company Profile" {...a11yProps(1)} />
          <Tab label="Social Profiles" {...a11yProps(2)} />
        </Tabs>
      </Box>
      {/* <TabPanel value={value} index={0}>
        <GeneralProfile userProfile={userProfile} />
      </TabPanel> */}
      <TabPanel value={value} index={0}>
        <Security />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <CompanyProfile userProfile={userProfile} />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <SocialProfile userProfile={userProfile} />
      </TabPanel>
    </Box>
  );
}

export default Settings;
