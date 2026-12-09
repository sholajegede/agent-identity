'use client';

import { useEffect } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';

const namespace = 'agent-identity-research';

export function CalEmbed({ calLink }: { calLink: string }) {
  useEffect(() => {
    void getCalApi({ namespace }).then((cal) => {
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    });
  }, []);

  return (
    <Cal
      namespace={namespace}
      calLink={calLink}
      config={{ layout: 'month_view' }}
      className="h-[640px] w-full overflow-auto"
    />
  );
}
