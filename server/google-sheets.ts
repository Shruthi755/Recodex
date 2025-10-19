import { google } from 'googleapis';
import { QuizResult } from '@shared/schema';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings?.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  try {
    const response = await fetch(
      'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-sheet',
      {
        headers: {
          'Accept': 'application/json',
          'X_REPLIT_TOKEN': xReplitToken
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch connection settings: ${response.statusText}`);
    }

    const data = await response.json();
    connectionSettings = data.items?.[0];

    if (!connectionSettings) {
      throw new Error('Google Sheet connection not found. Please ensure the Google Sheets integration is properly configured.');
    }

    const accessToken = connectionSettings?.settings?.access_token ?? connectionSettings?.settings?.oauth?.credentials?.access_token;

    if (!accessToken) {
      throw new Error('Access token not found in connection settings');
    }

    return accessToken;
  } catch (error) {
    console.error('Error getting access token:', error);
    throw error;
  }
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
// Always call this function again to get a fresh client.
export async function getUncachableGoogleSheetClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.sheets({ version: 'v4', auth: oauth2Client });
}

export async function saveQuizResultToSheet(result: QuizResult, spreadsheetId: string) {
  const sheets = await getUncachableGoogleSheetClient();
  
  // Prepare the row data
  const values = [[
    result.name,
    result.phoneNumber,
    result.email,
    result.collegeName,
    result.yearOfStudy,
    result.score.toString(),
    result.correctAnswers.toString(),
    result.totalQuestions.toString(),
    result.hintUsed ? 'Yes' : 'No',
    result.swapUsed ? 'Yes' : 'No',
    result.doubleUsed ? 'Yes' : 'No',
    Math.floor(result.timeSpent / 60) + ':' + (result.timeSpent % 60).toString().padStart(2, '0'),
    new Date().toISOString(),
  ]];

  // Append the data to the sheet
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'Sheet1!A:M',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values,
    },
  });
}

export async function initializeSheetHeaders(spreadsheetId: string) {
  const sheets = await getUncachableGoogleSheetClient();
  
  try {
    // Check if headers already exist
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'Sheet1!A1:M1',
    });

    // If no data or headers don't match, set them
    if (!response.data.values || response.data.values.length === 0) {
      const headers = [[
        'Name',
        'Phone Number',
        'Email',
        'College Name',
        'Year of Study',
        'Score',
        'Correct Answers',
        'Total Questions',
        'Hint Used',
        'Swap Used',
        'Double Used',
        'Time Spent',
        'Timestamp',
      ]];

      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: 'Sheet1!A1:M1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: headers,
        },
      });
    }
  } catch (error) {
    console.error('Error initializing sheet headers:', error);
    throw error;
  }
}
