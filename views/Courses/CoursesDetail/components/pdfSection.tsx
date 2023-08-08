import { Box, Button, Grid } from '@mui/material';
import { isArray } from 'lodash';
import Link from 'next/link';
import React from 'react';
import { Viewer, Worker } from '@react-pdf-viewer/core';

import '@react-pdf-viewer/core/lib/styles/index.css';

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
          {/* <p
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
          </p> */}
          {parsedAttachment && !!parsedAttachment.length && (
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.js">
              <div style={{ height: '750px' }}>
                <Viewer fileUrl={parsedAttachment[0]?.url} />
              </div>
            </Worker>
          )}
        </div>
      )}
    </Box>
  );
}

export default PdfSection;
