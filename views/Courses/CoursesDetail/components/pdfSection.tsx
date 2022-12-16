import { Box, Button, Grid } from '@mui/material';
import { isArray } from 'lodash';
import Link from 'next/link';
import React from 'react';

function PdfSection({ selectedLessons, setSelectedLessons }: any) {
  return (
    <Box height={'90vh'}>
      {selectedLessons?.pdf?.attachment && (
        <div style={{ width: '100%', height: '100%' }}>
          <Grid
            container
            direction="row"
            alignItems="flex-start"
            style={{ marginBottom: '10px' }}
          ></Grid>
          <p
            id="transition-modal-description"
            style={{ width: '100%', height: '100%' }}
          >
            <embed
              style={{
                width: '100%',
                height: '100%'
              }}
              type="application/pdf"
              src={
                isArray(selectedLessons?.pdf?.attachment)
                  ? selectedLessons?.pdf?.attachment[0]
                  : selectedLessons?.pdf?.attachment.includes('https')
                  ? selectedLessons?.pdf?.attachment
                  : process.env.IMAGE_URL + selectedLessons?.pdf?.attachment
              }
            />
          </p>
        </div>
      )}
    </Box>
  );
}

export default PdfSection;
