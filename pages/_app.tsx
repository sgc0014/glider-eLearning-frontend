import { ApolloProvider } from '@apollo/client';
import { ThemeProvider } from '@mui/material';
import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query';
import client from 'apollo/apollo-client';
import { StoreProvider } from 'easy-peasy';
import Head from 'next/head';
import PropTypes from 'prop-types';
import React from 'react';
import store from 'store';
import '../styles/globals.css';
import theme from '../styles/theme';

export default function MyApp(props: any) {
  const { Component, pageProps } = props;

  React.useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles && jssStyles.parentElement) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);


  const queryClient = new QueryClient()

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
        <ApolloProvider client={client}>
        <QueryClientProvider client={queryClient}>
        <StoreProvider store={store}>
          <Component {...pageProps} />
          </StoreProvider>
          </QueryClientProvider>
        </ApolloProvider>
      </ThemeProvider>
    </React.Fragment>
  );
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired
};
