"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Pie, Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const mockCostData = {
  totalCost: 236325.56,
  monthlyChange: 12.5,
  lastUpdated: new Date().toLocaleString(),
  services: [
    {
      name: "EC2",
      cost: 103390.61,
      percentage: 43.7,
      trend: "up",
      instances: 24,
      usage: "87%",
      region: "us-east-1",
      changeAmount: 20361.56,
      recommendations: 2,
    },
    {
      name: "S3",
      cost: 37867.09,
      percentage: 16.0,
      trend: "down",
      storage: "2.4 TB",
      usage: "65%",
      region: "us-west-2",
      changeAmount: -2831.96,
      recommendations: 1,
    },
    {
      name: "RDS",
      cost: 56348.7,
      percentage: 23.8,
      trend: "up",
      instances: 8,
      usage: "92%",
      region: "us-east-1",
      changeAmount: 10246.35,
      recommendations: 3,
    },
    {
      name: "Lambda",
      cost: 19468.48,
      percentage: 8.2,
      trend: "stable",
      executions: "1.2M",
      usage: "45%",
      region: "global",
      changeAmount: 194.22,
      recommendations: 0,
    },
    {
      name: "CloudFront",
      cost: 19252.68,
      percentage: 8.1,
      trend: "down",
      requests: "45M",
      usage: "78%",
      region: "global",
      changeAmount: -1033.35,
      recommendations: 1,
    },
  ],
  alerts: [
    {
      id: 1,
      service: "EC2",
      message: "Cost increased by 25% this month",
      severity: "high",
      type: "cost_spike",
      threshold: "₹83,000",
      current: "₹1,03,390.61",
      timestamp: "2 hours ago",
      status: "active",
    },
    {
      id: 2,
      service: "RDS",
      message: "Approaching budget threshold",
      severity: "medium",
      type: "budget_threshold",
      threshold: "₹58,100",
      current: "₹56,348.70",
      timestamp: "4 hours ago",
      status: "active",
    },
    {
      id: 3,
      service: "S3",
      message: "Unusual storage growth detected",
      severity: "low",
      type: "usage_anomaly",
      threshold: "2TB",
      current: "2.4TB",
      timestamp: "1 day ago",
      status: "resolved",
    },
  ],
  alertSettings: {
    emailNotifications: true,
    slackNotifications: false,
    budgetThreshold: 80,
    costSpikeThreshold: 20,
    emailAddress: "admin@company.com",
    notificationFrequency: "immediate",
  },
  trendData: [
    { month: "Jan", cost: 178948 },
    { month: "Feb", cost: 185422 },
    { month: "Mar", cost: 202935 },
    { month: "Apr", cost: 213061 },
    { month: "May", cost: 223187 },
    { month: "Jun", cost: 236301 },
  ],
  dailyCosts: [
    { day: "Mon", cost: 7885 },
    { day: "Tue", cost: 7221 },
    { day: "Wed", cost: 8466 },
    { day: "Thu", cost: 7387 },
    { day: "Fri", cost: 7802 },
    { day: "Sat", cost: 6308 },
    { day: "Sun", cost: 6806 },
  ],
}

const CHART_COLORS = [
  "#8b5cf6",
  "#06b6d4", 
  "#10b981",
  "#f59e0b",
  "#ef4444",
]

// Chart data configurations
const lineChartData = {
  labels: mockCostData.trendData.map(item => item.month),
  datasets: [
    {
      label: 'Cost',
      data: mockCostData.trendData.map(item => item.cost),
      borderColor: '#8b5cf6',
      backgroundColor: '#8b5cf6',
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
};

const pieChartData = {
  labels: mockCostData.services.map(service => service.name),
  datasets: [
    {
      data: mockCostData.services.map(service => service.cost),
      backgroundColor: CHART_COLORS,
      borderWidth: 2,
      borderColor: '#ffffff',
    },
  ],
};

const barChartData = {
  labels: mockCostData.dailyCosts.map(item => item.day),
  datasets: [
    {
      label: 'Daily Cost',
      data: mockCostData.dailyCosts.map(item => item.cost),
      backgroundColor: '#06b6d4',
      borderRadius: 4,
    },
  ],
};

// Chart options
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    x: {
      grid: {
        color: 'rgba(255, 255, 255, 0.1)',
      },
    },
    y: {
      grid: {
        color: 'rgba(255, 255, 255, 0.1)',
      },
    },
  },
};

const pieChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        usePointStyle: true,
        padding: 20,
      },
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const value = context.parsed;
          const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
          const percentage = ((value / total) * 100).toFixed(1);
          return `${context.label}: ₹${value.toLocaleString("en-IN")} (${percentage}%)`;
        },
      },
    },
  },
};

const barChartOptions = {
  ...chartOptions,
  plugins: {
    ...chartOptions.plugins,
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return `Daily Cost: ₹${context.parsed.y.toLocaleString("en-IN")}`;
        },
      },
    },
  },
};

const getServiceIcon = (serviceName: string) => {
  switch (serviceName) {
    case "EC2":
      return <span className="text-lg">🖥️</span>
    case "S3":
      return <span className="text-lg">💾</span>
    case "RDS":
      return <span className="text-lg">🗄️</span>
    case "Lambda":
      return <span className="text-lg">⚡</span>
    case "CloudFront":
      return <span className="text-lg">☁️</span>
    default:
      return <span className="text-lg">📊</span>
  }
}

const getAlertIcon = (type: string) => {
  switch (type) {
    case "cost_spike":
      return <span className="text-sm font-bold text-foreground">↗</span>
    case "budget_threshold":
      return <span className="text-sm font-bold text-foreground">$</span>
    case "usage_anomaly":
      return <span className="text-sm font-bold text-foreground">!</span>
    default:
      return <span className="text-sm font-bold text-foreground">!</span>
  }
}

export default function CostOptimizerDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">AWS Cost Optimizer</h1>
              <p className="text-muted-foreground">Last updated: {mockCostData.lastUpdated}</p>
            </div>
            <Badge variant="outline" className="text-sm">
              Real-time Monitoring
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Cost Overview Section */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Monthly Cost</CardTitle>
              <span className="text-lg">💰</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ₹{mockCostData.totalCost.toLocaleString("en-IN")}
              </div>
              <div className="flex items-center text-xs text-muted-foreground">
                {mockCostData.monthlyChange > 0 ? (
                  <span className="text-destructive mr-1 font-bold">↗</span>
                ) : (
                  <span className="text-chart-5 mr-1 font-bold">↘</span>
                )}
                {Math.abs(mockCostData.monthlyChange)}% from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Services</CardTitle>
              <span className="text-lg">☁️</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{mockCostData.services.length}</div>
              <p className="text-xs text-muted-foreground">AWS services monitored</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cost Alerts</CardTitle>
              <span className="text-lg text-accent">⚠️</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                {mockCostData.alerts.filter((alert) => alert.status === "active").length}
              </div>
              <p className="text-xs text-muted-foreground">Active cost alerts</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Cost Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>6-Month Cost Trend</CardTitle>
              <CardDescription>Monthly AWS spending over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ height: '300px' }}>
                <Line data={lineChartData} options={chartOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Service Cost Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Service Cost Distribution</CardTitle>
              <CardDescription>Breakdown by AWS service</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ height: '300px' }}>
                <Pie data={pieChartData} options={pieChartOptions} />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Daily Cost Analysis</CardTitle>
            <CardDescription>This week's daily spending pattern</CardDescription>
          </CardHeader>
          <CardContent>
            <div style={{ height: '200px' }}>
              <Bar data={barChartData} options={barChartOptions} />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          {/* Active Alerts */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-lg text-accent">🔔</span>
                  Alert Management
                </CardTitle>
                <CardDescription>Monitor and manage all cost alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCostData.alerts.map((alert) => (
                    <div key={alert.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg ${
                              alert.severity === "high"
                                ? "bg-destructive/10 text-destructive"
                                : alert.severity === "medium"
                                  ? "bg-accent/10 text-accent"
                                  : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {getAlertIcon(alert.type)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge
                                variant={
                                  alert.severity === "high"
                                    ? "destructive"
                                    : alert.severity === "medium"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {alert.service}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {alert.type.replace("_", " ")}
                              </Badge>
                              {alert.status === "resolved" ? (
                                <span className="text-chart-5">✅</span>
                              ) : (
                                <span className="text-destructive">❌</span>
                              )}
                            </div>
                            <p className="text-sm text-foreground font-medium">{alert.message}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                              <span className="flex items-center gap-1">
                                <span>🕐</span>
                                {alert.timestamp}
                              </span>
                              <span>Threshold: {alert.threshold}</span>
                              <span>Current: {alert.current}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {alert.status === "active" && (
                            <>
                              <Button variant="outline" size="sm">
                                Snooze
                              </Button>
                              <Button size="sm">Resolve</Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alert Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-lg">⚙️</span>
                Alert Settings
              </CardTitle>
              <CardDescription>Configure notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">📧</span>
                    <Label htmlFor="email-notifications" className="text-sm">
                      Email Notifications
                    </Label>
                  </div>
                  <Switch id="email-notifications" defaultChecked={mockCostData.alertSettings.emailNotifications} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-address" className="text-sm">
                    Email Address
                  </Label>
                  <Input
                    id="email-address"
                    type="email"
                    defaultValue={mockCostData.alertSettings.emailAddress}
                    className="text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget-threshold" className="text-sm">
                    Budget Alert Threshold (%)
                  </Label>
                  <Input
                    id="budget-threshold"
                    type="number"
                    defaultValue={mockCostData.alertSettings.budgetThreshold}
                    className="text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cost-spike-threshold" className="text-sm">
                    Cost Spike Threshold (%)
                  </Label>
                  <Input
                    id="cost-spike-threshold"
                    type="number"
                    defaultValue={mockCostData.alertSettings.costSpikeThreshold}
                    className="text-sm"
                  />
                </div>

                <Button className="w-full" size="sm">
                  Save Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Service Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Service Breakdown</CardTitle>
            <CardDescription>Comprehensive view of AWS service costs and usage metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {mockCostData.services.map((service, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-muted" style={{ color: CHART_COLORS[index] }}>
                        {getServiceIcon(service.name)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">{service.name}</h3>
                        <p className="text-sm text-muted-foreground">Region: {service.region}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">₹{service.cost.toLocaleString("en-IN")}</div>
                      <div className="flex items-center gap-1 text-sm">
                        {service.trend === "up" && <span className="text-destructive font-bold">↗</span>}
                        {service.trend === "down" && <span className="text-chart-5 font-bold">↘</span>}
                        {service.trend === "stable" && <span className="text-muted-foreground font-bold">→</span>}
                        <span className={service.changeAmount > 0 ? "text-destructive" : "text-chart-5"}>
                          {service.changeAmount > 0 ? "+" : ""}₹{Math.abs(service.changeAmount).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Usage</div>
                      <div className="flex items-center gap-2">
                        <Progress value={Number.parseInt(service.usage)} className="flex-1" />
                        <span className="text-sm font-medium">{service.usage}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Cost Share</div>
                      <div className="flex items-center gap-2">
                        <Progress value={service.percentage} className="flex-1" />
                        <span className="text-sm font-medium">{service.percentage}%</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">
                        {service.name === "EC2" || service.name === "RDS"
                          ? "Instances"
                          : service.name === "S3"
                            ? "Storage"
                            : service.name === "Lambda"
                              ? "Executions"
                              : "Requests"}
                      </div>
                      <div className="text-sm font-medium">
                        {service.name === "EC2" || service.name === "RDS"
                          ? service.instances
                          : service.name === "S3"
                            ? service.storage
                            : service.name === "Lambda"
                              ? service.executions
                              : service.requests}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {service.recommendations > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {service.recommendations} optimization{service.recommendations > 1 ? "s" : ""} available
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {service.recommendations > 0 && (
                        <Button size="sm" className="bg-primary text-primary-foreground">
                          Optimize
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}