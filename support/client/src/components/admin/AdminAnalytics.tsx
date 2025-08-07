
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const ticketData = [
  { month: 'Jan', tickets: 45, resolved: 42 },
  { month: 'Feb', tickets: 52, resolved: 48 },
  { month: 'Mar', tickets: 38, resolved: 35 },
  { month: 'Apr', tickets: 61, resolved: 58 },
  { month: 'May', tickets: 55, resolved: 52 },
  { month: 'Jun', tickets: 67, resolved: 63 },
];

const responseTimeData = [
  { day: 'Mon', time: 2.1 },
  { day: 'Tue', time: 1.8 },
  { day: 'Wed', time: 2.3 },
  { day: 'Thu', time: 1.9 },
  { day: 'Fri', time: 2.7 },
  { day: 'Sat', time: 1.5 },
  { day: 'Sun', time: 1.2 },
];

const categoryData = [
  { name: 'Technical', value: 35, color: '#0088FE' },
  { name: 'Billing', value: 25, color: '#00C49F' },
  { name: 'Feature Request', value: 20, color: '#FFBB28' },
  { name: 'Account', value: 15, color: '#FF8042' },
  { name: 'Other', value: 5, color: '#8884D8' },
];

export function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics & Reports</h1>
        <p className="text-muted-foreground">Track support performance and customer satisfaction</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <p className="text-xs text-muted-foreground">Based on 156 reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">First Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.8h</div>
            <p className="text-xs text-muted-foreground">-0.3h improvement</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">Currently ongoing</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Ticket Volume</CardTitle>
            <CardDescription>Tickets received vs resolved over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ticketData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tickets" fill="#3b82f6" name="Received" />
                <Bar dataKey="resolved" fill="#10b981" name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Response Time Trends</CardTitle>
            <CardDescription>Average first response time by day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="time" stroke="#f59e0b" strokeWidth={2} name="Hours" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ticket Categories</CardTitle>
            <CardDescription>Distribution of support requests by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Agent Performance</CardTitle>
            <CardDescription>Top performing support agents this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-medium">Sarah Johnson</div>
                <div className="text-sm text-muted-foreground">45 tickets resolved</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="font-medium">Mike Chen</div>
                <div className="text-sm text-muted-foreground">42 tickets resolved</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="font-medium">Emma Wilson</div>
                <div className="text-sm text-muted-foreground">38 tickets resolved</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="font-medium">David Rodriguez</div>
                <div className="text-sm text-muted-foreground">35 tickets resolved</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
