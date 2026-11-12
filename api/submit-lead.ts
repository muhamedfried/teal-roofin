import type { IncomingMessage, ServerResponse } from 'node:http';

type LeadRequest = IncomingMessage & { body?: unknown };
type LeadResponse = ServerResponse & {
  status: (code: number) => LeadResponse;
  json: (body: { error?: string; success?: boolean }) => void;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getApiErrorMessage(value: unknown): string | undefined {
  if (!isRecord(value)) return undefined;
  for (const key of ['message', 'error', 'detail']) {
    if (typeof value[key] === 'string') return value[key];
  }
  if (Array.isArray(value.errors)) {
    const messages = value.errors.filter((error): error is string => typeof error === 'string');
    if (messages.length > 0) return messages.join('; ');
  }
  return undefined;
}

export default async function handler(req: LeadRequest, res: LeadResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!isRecord(req.body)) {
    return res.status(400).json({ error: 'A name, email address, and phone number are required.' });
  }

  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
  const phoneDigits = phone.replace(/\D/g, '');
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !name ||
    name.length > 120 ||
    !isValidEmail ||
    !phone ||
    phoneDigits.length !== 11 ||
    phoneDigits[0] !== '1' ||
    !/^\+1 \([2-9]\d{2}\) [2-9]\d{2}-\d{4}$/.test(phone)
  ) {
    return res.status(400).json({ error: 'Enter a valid email and 11-digit U.S. phone number starting with 1.' });
  }

  const token = process.env.MONDAY_API_TOKEN;
  const boardId = process.env.MONDAY_BOARD_ID;
  const ghlToken = process.env.GHL_API_TOKEN;
  const ghlLocationId = process.env.GHL_LOCATION_ID;
  const ghlTag = process.env.GHL_CONTACT_TAG;

  if (!token || !boardId || !/^\d+$/.test(boardId)) {
    console.error('Monday integration is missing valid server-side configuration.');
    return res.status(500).json({ error: 'The form is temporarily unavailable.' });
  }

  if (!ghlToken || !ghlLocationId || !ghlTag) {
    console.error('GoHighLevel integration is missing server-side configuration.');
    return res.status(500).json({ error: 'The form is temporarily unavailable.' });
  }

  const columnValues = {
    date_mm8k64nk: { date: new Date().toISOString().slice(0, 10) },
    text_mm8kwpjq: name,
    email_mm90dj28: { email, text: email },
    text_mm8k4z1v: phone,
    color_mm8kepnm: { label: 'New Leads' },
  };

  try {
    const mondayResponse = await fetch('https://api.monday.com/v2', {
      method: 'POST',
      headers: {
        Authorization: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          mutation ($boardId: ID!, $itemName: String!, $columnValues: JSON!) {
            create_item(
              board_id: $boardId,
              item_name: $itemName,
              column_values: $columnValues
            ) {
              id
            }
          }
        `,
        variables: {
          boardId,
          itemName: name,
          columnValues: JSON.stringify(columnValues),
        },
      }),
    });

    const result: unknown = await mondayResponse.json();
    const graphQLErrors = isRecord(result) ? result.errors : undefined;
    const data = isRecord(result) ? result.data : undefined;
    const createdItem = isRecord(data) ? data.create_item : undefined;
    const graphQLErrorMessages = Array.isArray(graphQLErrors)
      ? graphQLErrors.map((error) =>
          isRecord(error) && typeof error.message === 'string' ? error.message : 'Unknown GraphQL error',
        )
      : [];

    if (
      !mondayResponse.ok ||
      graphQLErrorMessages.length > 0 ||
      !isRecord(createdItem) ||
      typeof createdItem.id !== 'string'
    ) {
      console.error('Monday rejected the lead submission.', {
        status: mondayResponse.status,
        graphQLErrorMessages,
      });
      return res.status(502).json({ error: 'Unable to submit the request to Monday.' });
    }

    let ghlResponse: Response;
    try {
      ghlResponse = await fetch('https://services.leadconnectorhq.com/contacts', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ghlToken}`,
          'Content-Type': 'application/json',
          Version: 'v3',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          locationId: ghlLocationId,
          tags: [ghlTag],
        }),
      });
    } catch (error) {
      console.error('GoHighLevel contact creation request failed.', error);
      return res.status(502).json({ error: 'Unable to reach GoHighLevel to create the contact.' });
    }

    if (!ghlResponse.ok) {
      const ghlResult: unknown = await ghlResponse.json().catch(() => null);
      const ghlErrorMessage = getApiErrorMessage(ghlResult);
      console.error('GoHighLevel rejected the lead submission.', {
        status: ghlResponse.status,
        message: ghlErrorMessage,
      });
      return res.status(502).json({
        error: ghlErrorMessage
          ? `GoHighLevel rejected the contact: ${ghlErrorMessage}`
          : `Unable to submit the request to GoHighLevel (HTTP ${ghlResponse.status}).`,
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Lead submission request failed.', error);
    return res.status(502).json({ error: 'Unable to submit the request to Monday or GoHighLevel.' });
  }
}
