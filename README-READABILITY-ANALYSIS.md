# Readability Analysis Feature Setup

This document explains how to set up the Readability Analysis feature in TextDetective, which uses the TextGears API to analyze text readability.

## Setting up the TextGears API Key

To use the readability analysis feature with real API calls (instead of mock data), follow these steps:

1. Sign up for an account at [TextGears](https://textgears.com/)
2. Once registered, navigate to your dashboard and obtain your API key
3. Create a file named `.env.local` in the root of the project (or modify it if it already exists)
4. Add the following line to the file:
   ```
   TEXTGEARS_API_KEY=your_actual_api_key_here
   ```
5. Replace `your_actual_api_key_here` with your actual TextGears API key
6. Restart the development server if it's already running

## API Usage

The readability analysis feature uses the TextGears API to analyze text and calculate various readability metrics including:

- Flesch-Kincaid Reading Ease score
- Coleman-Liau Index
- SMOG Grade
- Automated Readability Index
- Average sentence and word length

These metrics help determine how difficult a piece of text is to understand and what education level it is appropriate for.

## Demo Mode

If the TextGears API key is not properly configured, the application will automatically use mock data for demonstration purposes. This allows you to see how the feature works without having to sign up for an API key.

In demo mode, the application will generate realistic readability metrics based on basic text analysis (word count, sentence length, etc.) and provide simulated improvement suggestions. This is useful for development and testing, but for accurate results, you should set up a real API key as described above.

## Rate Limits and Pricing

TextGears has various pricing tiers that affect how many API calls you can make per month. Check their [pricing page](https://textgears.com/pricing) for more information.

For development and testing, they typically offer a free tier with a limited number of API calls.

## Understanding Readability Scores

The readability score ranges from 0-100, with higher scores indicating easier readability:

- 90-100: Very Easy - 5th grade level
- 80-89: Easy - 6th-7th grade level
- 70-79: Fairly Easy - 8th-9th grade level
- 60-69: Standard - 10th-12th grade level
- 50-59: Fairly Difficult - College level
- 30-49: Difficult - College graduate level
- 0-29: Very Difficult - Professional level

## Troubleshooting

If you encounter issues with the readability analysis feature:

1. Make sure your API key is correctly set in the `.env.local` file
2. Check that the server is restarted after adding the API key
3. Check the browser console and server logs for error messages
4. Ensure you have sufficient API calls remaining in your TextGears account

For further assistance, contact TextGears support or refer to their [documentation](https://docs.textgears.com/). 