# AWS Cost Optimizer Dashboard

A comprehensive Next.js dashboard for monitoring and analyzing AWS cloud costs with real-time alerts and optimization recommendations.

## Features

- **Real-time Cost Monitoring** - Track total monthly AWS spending with percentage changes
- **Interactive Charts** - Visual representation of cost trends, service distribution, and daily spending
- **Service Breakdown** - Detailed analysis of individual AWS services (EC2, S3, RDS, Lambda, CloudFront)
- **Smart Alerts** - Configurable cost spike and budget threshold notifications
- **Usage Analytics** - Monitor resource utilization and identify optimization opportunities
- **Alert Management** - Centralized alert dashboard with severity levels and resolution tracking

## Screenshots

The dashboard includes:
- 6-month cost trend analysis
- Service cost distribution pie chart
- Daily spending pattern analysis
- Real-time alert notifications
- Detailed service metrics and recommendations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Components**: shadcn/ui with Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Language**: TypeScript
- **Styling**: Tailwind CSS

## Prerequisites

Before running this project, make sure you have:
- Node.js 18.17 or later
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/aws-cost-optimizer.git
cd aws-cost-optimizer
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (if needed):
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── page.tsx          # Main dashboard component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   └── ui/              # shadcn/ui components
├── public/              # Static assets
├── package.json
└── README.md
```

## Configuration

### Alert Settings
The dashboard allows you to configure:
- Email notification preferences
- Budget threshold percentages
- Cost spike detection sensitivity
- Notification frequency

### Chart Customization
Charts can be customized by modifying the chart options in `app/page.tsx`:
- Colors via `CHART_COLORS` array
- Chart types and styling
- Tooltip formatting
- Animation settings

## Data Source

Currently, the dashboard uses mock data for demonstration purposes. To connect to real AWS Cost Explorer API:

1. Install AWS SDK:
```bash
npm install @aws-sdk/client-cost-explorer
```

2. Configure AWS credentials
3. Replace mock data with actual API calls
4. Set up proper error handling and loading states

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Docker containers

## Customization

### Adding New Services
To add support for additional AWS services:

1. Update the `mockCostData.services` array
2. Add corresponding icons in `getServiceIcon()` function
3. Update chart colors if needed

### Modifying Alert Types
Alert types can be customized in the `mockCostData.alerts` structure:
- Add new severity levels
- Create custom alert types
- Modify notification logic

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests and lint: `npm run lint`
5. Commit changes: `git commit -m 'Add feature'`
6. Push to branch: `git push origin feature-name`
7. Submit a pull request

## Known Issues

- Currently uses mock data (AWS API integration needed for production)
- Chart responsiveness may need adjustment on very small screens
- Alert persistence requires backend implementation

## Future Enhancements

- [ ] AWS Cost Explorer API integration
- [ ] User authentication and multi-account support
- [ ] Export functionality for reports
- [ ] Mobile app companion
- [ ] Automated cost optimization recommendations
- [ ] Integration with AWS Budgets API
- [ ] Historical data comparison tools


## Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/yourusername/aws-cost-optimizer/issues) page
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Charts powered by [Chart.js](https://www.chartjs.org/)
- Icons and styling with [Tailwind CSS](https://tailwindcss.com/)