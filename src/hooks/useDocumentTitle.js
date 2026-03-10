/**
 * @file         useDocumentTitle.js
 * @description  Hook to update document title per page.
 */

import { useEffect } from 'react';
import { APP_NAME } from '../constants/app';

export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} — ${APP_NAME}` : APP_NAME;
  }, [title]);
};
