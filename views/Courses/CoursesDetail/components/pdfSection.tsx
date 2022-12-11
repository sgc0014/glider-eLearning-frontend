import { Box, Button } from '@mui/material';
import Link from 'next/link';
import React from 'react';

function PdfSection({ selectedLessons, setSelectedLessons }: any) {
  return (
    <Box>
      {console.log('selectedLessons?.pdf', selectedLessons)}
      {selectedLessons?.pdf?.pdfUrl && (
        <Link
          href={process.env.IMAGE_URL + selectedLessons?.pdf?.pdfUrl}
          passHref
        >
          <a target="_blank" rel="noopener noreferrer">
            <Button>
              {selectedLessons?.pdf?.fileName ??
                selectedLessons?.pdf?.pdfUrl ??
                'test'}
            </Button>
          </a>
        </Link>
      )}
    </Box>
  );
}

export default PdfSection;
