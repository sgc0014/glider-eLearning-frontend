import { Alert, Snackbar } from '@mui/material';
import { useStoreActions, useStoreState } from 'easy-peasy';

const CustomAlert = () => {
  const { isOpen, severity, message } = useStoreState(
    (actions: any) => actions.alert
  );
  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { closeAlert } = useStoreActions((actions: any) => actions.alert);

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      open={isOpen}
      autoHideDuration={5000}
      onClose={closeAlert}
      style={{ zIndex: 99999 }}
    >
      <Alert onClose={closeAlert} severity={severity}>
        {message}
      </Alert>
    </Snackbar>
  );
};

export default CustomAlert;
