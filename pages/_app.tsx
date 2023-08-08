import { ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AuthWrapper from 'components/AuthWrapper';
import { StoreProvider, useStoreActions } from 'easy-peasy';
import Head from 'next/head';
import PropTypes from 'prop-types';
import React from 'react';
import { useStore } from 'react-redux';
import { wrapper } from 'store';
import '../styles/globals.css';
import theme from '../styles/theme';
import '@react-pdf-viewer/core/lib/styles/index.css';

function MyApp(props: any) {
  const { Component, pageProps } = props;
  const store: any = useStore();

  React.useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles && jssStyles.parentElement) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: false,
        staleTime: Infinity
      }
    }
  });

  return (
    <React.Fragment>
      <Head>
        <title>online_course</title>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
      </Head>
      <ThemeProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          <StoreProvider store={store}>
            <AuthWrapper>
              <Component {...pageProps} />
            </AuthWrapper>
          </StoreProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </React.Fragment>
  );
}

export default wrapper.withRedux(MyApp);
MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired
};
