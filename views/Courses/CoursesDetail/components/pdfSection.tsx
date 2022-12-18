import { Box, Button, Grid } from '@mui/material';
import { isArray } from 'lodash';
import Link from 'next/link';
import React from 'react';

function PdfSection({ selectedLessons, setSelectedLessons }: any) {
  const parsedAttachment =
    selectedLessons?.pdf?.attachment &&
    typeof selectedLessons?.pdf?.attachment === 'string'
      ? JSON.parse(selectedLessons?.pdf?.attachment)
      : selectedLessons?.pdf?.attachment;
  console.log('parsedAttachment', parsedAttachment, parsedAttachment[0]);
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
            {parsedAttachment && !!parsedAttachment.length && (
              <embed
                style={{
                  width: '100%',
                  height: '100%'
                }}
                type="application/pdf"
                src={parsedAttachment[0]?.url}
              />
            )}
          </p>
        </div>
      )}
    </Box>
  );
}

export default PdfSection;
